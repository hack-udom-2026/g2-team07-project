import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "same-origin");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Cache-Control", "no-store");
  next();
});

let tablesReady = null;

function ensureTables() {
  if (!tablesReady) {
    tablesReady = env.DB.batch([
      env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS homeworks (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT NOT NULL,
          due TEXT NOT NULL DEFAULT '',
          exam TEXT NOT NULL DEFAULT '',
          user_id INTEGER NOT NULL DEFAULT 0
        )
      `),
      env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS study_logs (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          seconds INTEGER NOT NULL,
          at TEXT NOT NULL,
          user_id INTEGER NOT NULL DEFAULT 0
        )
      `),
      env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS notes (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          text TEXT NOT NULL,
          at TEXT NOT NULL,
          user_id INTEGER NOT NULL DEFAULT 0
        )
      `),
      env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS group_tasks (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT NOT NULL,
          subject TEXT NOT NULL DEFAULT '',
          detail TEXT NOT NULL DEFAULT '',
          owner TEXT NOT NULL DEFAULT '',
          due TEXT NOT NULL DEFAULT '',
          steps TEXT NOT NULL DEFAULT '[]',
          user_id INTEGER NOT NULL DEFAULT 0
        )
      `),
      env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS schedule (
          id TEXT PRIMARY KEY,
          day TEXT NOT NULL,
          period INTEGER NOT NULL,
          subject TEXT NOT NULL DEFAULT '',
          user_id INTEGER NOT NULL DEFAULT 0
        )
      `),
      env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS puzzle_results (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          picture TEXT NOT NULL,
          category TEXT NOT NULL DEFAULT '',
          cols INTEGER NOT NULL,
          rows INTEGER NOT NULL,
          seconds INTEGER NOT NULL,
          moves INTEGER NOT NULL,
          hints INTEGER NOT NULL,
          score INTEGER NOT NULL,
          stars TEXT NOT NULL DEFAULT '',
          at TEXT NOT NULL,
          user_id INTEGER NOT NULL DEFAULT 0
        )
      `),
      env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          email TEXT NOT NULL UNIQUE,
          password_hash TEXT NOT NULL,
          password_salt TEXT NOT NULL,
          display_name TEXT NOT NULL DEFAULT '',
          bio TEXT NOT NULL DEFAULT '',
          school TEXT NOT NULL DEFAULT '',
          grade TEXT NOT NULL DEFAULT '',
          avatar TEXT NOT NULL DEFAULT '🌸',
          gender TEXT NOT NULL DEFAULT '',
          created_at TEXT NOT NULL,
          updated_at TEXT NOT NULL
        )
      `),
      env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS sessions (
          token_hash TEXT PRIMARY KEY,
          user_id INTEGER NOT NULL,
          expires_at TEXT NOT NULL,
          created_at TEXT NOT NULL
        )
      `),
      env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS password_resets (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER NOT NULL,
          code_hash TEXT NOT NULL,
          expires_at TEXT NOT NULL,
          used INTEGER NOT NULL DEFAULT 0,
          created_at TEXT NOT NULL
        )
      `),
      env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS cafe_states (
          user_id INTEGER PRIMARY KEY,
          state TEXT NOT NULL,
          updated_at TEXT NOT NULL
        )
      `),
      env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS garden_states (
          user_id INTEGER PRIMARY KEY,
          state TEXT NOT NULL,
          updated_at TEXT NOT NULL
        )
      `),
      env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS block_puzzle_scores (
          user_id INTEGER PRIMARY KEY,
          high_score INTEGER NOT NULL DEFAULT 0,
          updated_at TEXT NOT NULL
        )
      `),
      env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS cafe_friends (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          requester_id INTEGER NOT NULL,
          addressee_id INTEGER NOT NULL,
          status TEXT NOT NULL DEFAULT 'pending',
          created_at TEXT NOT NULL,
          UNIQUE(requester_id, addressee_id)
        )
      `),
      env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS cafe_guestbook (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          cafe_user_id INTEGER NOT NULL,
          author_id INTEGER NOT NULL,
          message TEXT NOT NULL DEFAULT '',
          hearts INTEGER NOT NULL DEFAULT 0,
          created_at TEXT NOT NULL
        )
      `),
      env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS cafe_visits (
          visitor_id INTEGER NOT NULL,
          cafe_user_id INTEGER NOT NULL,
          visited_at TEXT NOT NULL,
          PRIMARY KEY (visitor_id, cafe_user_id)
        )
      `),
      env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS garden_hearts (
          owner_id INTEGER NOT NULL,
          visitor_id INTEGER NOT NULL,
          created_at TEXT NOT NULL,
          PRIMARY KEY (owner_id, visitor_id)
        )
      `),
    ])
      .then(async (result) => {
        const columns = [
          ["users", "gender", "TEXT NOT NULL DEFAULT ''"],
          ["homeworks", "user_id", "INTEGER NOT NULL DEFAULT 0"],
          ["study_logs", "user_id", "INTEGER NOT NULL DEFAULT 0"],
          ["notes", "user_id", "INTEGER NOT NULL DEFAULT 0"],
          ["group_tasks", "user_id", "INTEGER NOT NULL DEFAULT 0"],
          ["schedule", "user_id", "INTEGER NOT NULL DEFAULT 0"],
          ["puzzle_results", "user_id", "INTEGER NOT NULL DEFAULT 0"],
        ];
        for (const [table, column, definition] of columns) {
          try {
            await env.DB.prepare(
              `ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`
            ).run();
          } catch {
            continue;
          }
        }
        try {
          const owner = await env.DB.prepare("SELECT MIN(id) AS id FROM users").first();
          const ownerId = Number(owner?.id);
          if (Number.isFinite(ownerId) && ownerId > 0) {
            await env.DB.batch([
              env.DB.prepare("UPDATE homeworks SET user_id = ? WHERE user_id = 0").bind(ownerId),
              env.DB.prepare("UPDATE study_logs SET user_id = ? WHERE user_id = 0").bind(ownerId),
              env.DB.prepare("UPDATE notes SET user_id = ? WHERE user_id = 0").bind(ownerId),
              env.DB.prepare("UPDATE group_tasks SET user_id = ? WHERE user_id = 0").bind(ownerId),
              env.DB.prepare("UPDATE schedule SET user_id = ? WHERE user_id = 0").bind(ownerId),
              env.DB.prepare("UPDATE puzzle_results SET user_id = ? WHERE user_id = 0").bind(ownerId),
            ]);
            await env.DB.prepare(
              "UPDATE schedule SET id = user_id || ':' || id WHERE id NOT LIKE '%:%'"
            ).run();
          }
        } catch {
          return result;
        }
        return result;
      })
      .catch((error) => {
        tablesReady = null;
        throw error;
      });
  }
  return tablesReady;
}

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

function normalizeGender(value) {
  const gender = clean(value);
  return gender === "male" || gender === "female" ? gender : "";
}

function isAdmin(user) {
  const adminEmail = typeof env?.ADMIN_EMAIL === "string" ? clean(env.ADMIN_EMAIL).toLowerCase() : "";
  if (adminEmail) return String(user?.email || "").toLowerCase() === adminEmail;
  return Number(user?.id) === 1;
}

async function findAccessibleRow(table, id, auth) {
  const row = await env.DB.prepare(`SELECT * FROM ${table} WHERE id = ?`).bind(id).first();
  if (!row) return null;
  if (!isAdmin(auth.user) && Number(row.user_id) !== Number(auth.user.id)) return null;
  return row;
}

function parseTask(row) {
  let steps = [];
  try {
    steps = JSON.parse(row.steps || "[]");
  } catch {
    steps = [];
  }
  return { ...row, steps: Array.isArray(steps) ? steps : [] };
}

// ---------- auth helpers ----------

const encoder = new TextEncoder();
const SESSION_COOKIE = "studymate_session";
const SESSION_DAYS = 7;
const PBKDF2_ITERATIONS = 100000;

function bytesToB64(bytes) {
  let binary = "";
  for (const byte of new Uint8Array(bytes)) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function b64ToBytes(text) {
  const normalized = String(text ?? "").trim().replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function normalizePassword(password) {
  const raw = typeof password === "string" ? password : "";
  try {
    return raw.normalize("NFC");
  } catch {
    return raw;
  }
}

async function derivePasswordHash(password, salt) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations: PBKDF2_ITERATIONS, hash: "SHA-256" },
    key,
    256
  );
  return bytesToB64(bits);
}

async function sha256(text) {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(text));
  return bytesToB64(digest);
}

async function hashPassword(password, saltText) {
  const salt = saltText ? b64ToBytes(saltText) : crypto.getRandomValues(new Uint8Array(16));
  const hash = await derivePasswordHash(normalizePassword(password), salt);
  return { hash, salt: bytesToB64(salt) };
}

function passwordCandidates(password) {
  const raw = typeof password === "string" ? password : "";
  const candidates = [];
  const add = (value) => {
    if (typeof value === "string" && value && !candidates.includes(value)) candidates.push(value);
  };
  const normalized = normalizePassword(raw);
  add(normalized);
  add(raw);
  try {
    add(normalized.normalize("NFD"));
  } catch {
    // เครื่องนี้ไม่รองรับ NFD ก็ข้ามไป
  }
  const trimmed = normalized.trim();
  if (trimmed !== normalized) add(trimmed);
  const withoutZeroWidth = normalized.replace(/[\u200B-\u200D\uFEFF]/g, "");
  if (withoutZeroWidth !== normalized) add(withoutZeroWidth);
  return candidates;
}

async function verifyPassword(password, saltText, expectedHash) {
  if (!saltText || !expectedHash) return { ok: false, needsRehash: false };
  let salt;
  try {
    salt = b64ToBytes(saltText);
  } catch {
    return { ok: false, needsRehash: false };
  }
  const expected = String(expectedHash).trim();
  const normalized = normalizePassword(password);
  for (const candidate of passwordCandidates(password)) {
    const hash = await derivePasswordHash(candidate, salt);
    if (safeEqual(hash, expected)) {
      return { ok: true, needsRehash: candidate !== normalized };
    }
  }
  return { ok: false, needsRehash: false };
}

function randomBase64Url(bytes = 32) {
  const data = crypto.getRandomValues(new Uint8Array(bytes));
  let binary = "";
  for (const byte of data) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function readCookies(req) {
  const header = req.headers.cookie || "";
  const cookies = {};
  for (const part of header.split(";")) {
    const index = part.indexOf("=");
    if (index === -1) continue;
    const key = part.slice(0, index).trim();
    const value = part.slice(index + 1).trim();
    if (key) cookies[key] = decodeURIComponent(value);
  }
  return cookies;
}

function secureFlag(req) {
  const proto = String(req.headers["x-forwarded-proto"] || "")
    .split(",")[0]
    .trim()
    .toLowerCase();
  return req.secure || proto === "https" ? "; Secure" : "";
}

function setSessionCookie(req, res, token) {
  const maxAge = SESSION_DAYS * 24 * 60 * 60;
  res.setHeader(
    "Set-Cookie",
    `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secureFlag(req)}`
  );
}

function clearSessionCookie(req, res) {
  res.setHeader(
    "Set-Cookie",
    `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secureFlag(req)}`
  );
}

function normalizeEmail(value) {
  const raw = clean(value);
  let normalized = raw;
  try {
    normalized = raw.normalize("NFC");
  } catch {
    normalized = raw;
  }
  return normalized.replace(/[\u200B-\u200D\uFEFF]/g, "").trim().toLowerCase();
}

function validEmail(email) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function publicUser(row) {
  if (!row) return null;
  return {
    id: row.id,
    email: row.email,
    display_name: row.display_name,
    bio: row.bio,
    school: row.school,
    grade: row.grade,
    avatar: row.avatar,
    gender: row.gender || "",
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

async function createSession(req, res, userId) {
  const token = randomBase64Url(32);
  const tokenHash = await sha256(token);
  const now = new Date();
  const expires = new Date(now.getTime() + SESSION_DAYS * 24 * 60 * 60 * 1000).toISOString();
  await env.DB.prepare("DELETE FROM sessions WHERE expires_at <= ?").bind(now.toISOString()).run();
  await env.DB.prepare(
    "INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)"
  )
    .bind(tokenHash, userId, expires, now.toISOString())
    .run();
  setSessionCookie(req, res, token);
}

async function getAuth(req) {
  const token = readCookies(req)[SESSION_COOKIE];
  if (!token) return null;
  await ensureTables();
  const tokenHash = await sha256(token);
  const row = await env.DB.prepare(
    `SELECT users.*, sessions.expires_at AS session_expires_at
     FROM sessions JOIN users ON users.id = sessions.user_id
     WHERE sessions.token_hash = ?`
  )
    .bind(tokenHash)
    .first();
  if (!row) return null;
  if (row.session_expires_at <= new Date().toISOString()) {
    await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(tokenHash).run();
    return null;
  }
  return { user: row, tokenHash };
}

async function requireAuth(req, res) {
  const auth = await getAuth(req);
  if (!auth) {
    res.status(401).json({ error: "กรุณาเข้าสู่ระบบก่อน" });
    return null;
  }
  return auth;
}

// ---------- auth ----------

app.post("/api/auth/register", async (req, res) => {
  await ensureTables();
  const email = normalizeEmail(req.body?.email);
  const password = normalizePassword(typeof req.body?.password === "string" ? req.body.password : "");
  const displayName = clean(req.body?.display_name) || email.split("@")[0] || "";
  const gender = normalizeGender(req.body?.gender);
  if (!validEmail(email)) return res.status(400).json({ error: "อีเมลไม่ถูกต้อง" });
  if (!gender) return res.status(400).json({ error: "กรุณาเลือกเพศ" });
  if (password.length < 8) {
    return res.status(400).json({ error: "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร" });
  }
  if (password.length > 128) {
    return res.status(400).json({ error: "รหัสผ่านยาวเกินไป" });
  }
  if (!displayName || displayName.length > 60) {
    return res.status(400).json({ error: "ชื่อที่แสดงต้องมี 1-60 ตัวอักษร" });
  }
  const existing = await env.DB.prepare("SELECT id FROM users WHERE lower(trim(email)) = ?").bind(email).first();
  if (existing) return res.status(409).json({ error: "อีเมลนี้สมัครสมาชิกแล้ว" });
  const { hash, salt } = await hashPassword(password);
  const now = new Date().toISOString();
  let row;
  try {
    row = await env.DB.prepare(
      `INSERT INTO users (email, password_hash, password_salt, display_name, bio, school, grade, avatar, gender, created_at, updated_at)
       VALUES (?, ?, ?, ?, '', '', '', '🌸', ?, ?, ?) RETURNING *`
    )
      .bind(email, hash, salt, displayName, gender, now, now)
      .first();
  } catch (error) {
    if (String(error?.message || "").includes("UNIQUE")) {
      return res.status(409).json({ error: "อีเมลนี้สมัครสมาชิกแล้ว" });
    }
    throw error;
  }
  await createSession(req, res, row.id);
  res.status(201).json(publicUser(row));
});

app.post("/api/auth/login", async (req, res) => {
  await ensureTables();
  const email = normalizeEmail(req.body?.email);
  const password = typeof req.body?.password === "string" ? req.body.password : "";
  if (!email || !password) {
    return res.status(400).json({ error: "ต้องกรอกอีเมลและรหัสผ่าน" });
  }
  let user = await env.DB.prepare("SELECT * FROM users WHERE email = ?").bind(email).first();
  if (!user) {
    user = await env.DB.prepare("SELECT * FROM users WHERE lower(trim(email)) = ?").bind(email).first();
  }
  if (!user) return res.status(401).json({ error: "อีเมลหรือรหัสผ่านไม่ถูกต้อง" });
  const check = await verifyPassword(password, user.password_salt, user.password_hash);
  if (!check.ok) {
    return res.status(401).json({ error: "อีเมลหรือรหัสผ่านไม่ถูกต้อง" });
  }
  let updatedAt = null;
  if (check.needsRehash) {
    const upgraded = await hashPassword(password);
    user.password_hash = upgraded.hash;
    user.password_salt = upgraded.salt;
    updatedAt = new Date().toISOString();
  }
  const gender = normalizeGender(req.body?.gender);
  if (gender && gender !== user.gender) {
    user.gender = gender;
    updatedAt = updatedAt || new Date().toISOString();
  }
  if (updatedAt) {
    await env.DB.prepare(
      "UPDATE users SET password_hash = ?, password_salt = ?, gender = ?, updated_at = ? WHERE id = ?"
    )
      .bind(user.password_hash, user.password_salt, user.gender || "", updatedAt, user.id)
      .run();
  }
  await createSession(req, res, user.id);
  res.json(publicUser(user));
});

app.get("/api/auth/me", async (req, res) => {
  const auth = await getAuth(req);
  if (!auth) return res.status(401).json({ error: "ยังไม่ได้เข้าสู่ระบบ" });
  res.json(publicUser(auth.user));
});

app.post("/api/auth/logout", async (req, res) => {
  await ensureTables();
  const token = readCookies(req)[SESSION_COOKIE];
  if (token) {
    const tokenHash = await sha256(token);
    await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(tokenHash).run();
  }
  clearSessionCookie(req, res);
  res.status(204).end();
});

app.post("/api/auth/forgot-password", async (req, res) => {
  await ensureTables();
  const email = normalizeEmail(req.body?.email);
  if (!validEmail(email)) return res.status(400).json({ error: "อีเมลไม่ถูกต้อง" });
  let user = await env.DB.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
  if (!user) {
    user = await env.DB.prepare("SELECT id FROM users WHERE lower(trim(email)) = ?").bind(email).first();
  }
  const genericMessage = "ถ้ามีอีเมลนี้ในระบบ ระบบได้สร้างรหัสสำหรับตั้งรหัสผ่านใหม่แล้ว";
  if (!user) return res.json({ message: genericMessage });
  const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6, "0");
  const codeHash = await sha256(code);
  const now = new Date();
  const expires = new Date(now.getTime() + 15 * 60 * 1000).toISOString();
  await env.DB.prepare("UPDATE password_resets SET used = 1 WHERE user_id = ? AND used = 0")
    .bind(user.id)
    .run();
  await env.DB.prepare(
    "INSERT INTO password_resets (user_id, code_hash, expires_at, used, created_at) VALUES (?, ?, ?, 0, ?)"
  )
    .bind(user.id, codeHash, expires, now.toISOString())
    .run();
  res.json({
    message: "สร้างรหัสตั้งรหัสผ่านใหม่แล้ว (หมดอายุใน 15 นาที)",
    resetCode: code,
  });
});

app.post("/api/auth/reset-password", async (req, res) => {
  await ensureTables();
  const email = normalizeEmail(req.body?.email);
  const code = clean(req.body?.code);
  const newPassword = normalizePassword(typeof req.body?.new_password === "string" ? req.body.new_password : "");
  if (!validEmail(email)) return res.status(400).json({ error: "อีเมลไม่ถูกต้อง" });
  if (!/^\d{6}$/.test(code)) return res.status(400).json({ error: "รหัสต้องเป็นตัวเลข 6 หลัก" });
  if (newPassword.length < 8) {
    return res.status(400).json({ error: "รหัสผ่านใหม่ต้องมีอย่างน้อย 8 ตัวอักษร" });
  }
  if (newPassword.length > 128) {
    return res.status(400).json({ error: "รหัสผ่านยาวเกินไป" });
  }
  let user = await env.DB.prepare("SELECT * FROM users WHERE email = ?").bind(email).first();
  if (!user) {
    user = await env.DB.prepare("SELECT * FROM users WHERE lower(trim(email)) = ?").bind(email).first();
  }
  if (!user) return res.status(400).json({ error: "รหัสไม่ถูกต้องหรือหมดอายุ" });
  const reset = await env.DB.prepare(
    "SELECT * FROM password_resets WHERE user_id = ? AND used = 0 ORDER BY id DESC LIMIT 1"
  )
    .bind(user.id)
    .first();
  if (!reset || reset.expires_at <= new Date().toISOString()) {
    return res.status(400).json({ error: "รหัสไม่ถูกต้องหรือหมดอายุ" });
  }
  const codeHash = await sha256(code);
  if (!safeEqual(codeHash, reset.code_hash)) {
    return res.status(400).json({ error: "รหัสไม่ถูกต้องหรือหมดอายุ" });
  }
  const { hash, salt } = await hashPassword(newPassword);
  const now = new Date().toISOString();
  await env.DB.batch([
    env.DB.prepare(
      "UPDATE users SET password_hash = ?, password_salt = ?, updated_at = ? WHERE id = ?"
    ).bind(hash, salt, now, user.id),
    env.DB.prepare("UPDATE password_resets SET used = 1 WHERE id = ?").bind(reset.id),
    env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(user.id),
  ]);
  res.json({ message: "ตั้งรหัสผ่านใหม่สำเร็จ กรุณาเข้าสู่ระบบ" });
});

// ---------- profile ----------

app.get("/api/profile", async (req, res) => {
  const auth = await requireAuth(req, res);
  if (!auth) return;
  res.json(publicUser(auth.user));
});

app.put("/api/profile", async (req, res) => {
  const auth = await requireAuth(req, res);
  if (!auth) return;
  const displayName = clean(req.body?.display_name);
  const bio = clean(req.body?.bio);
  const school = clean(req.body?.school);
  const grade = clean(req.body?.grade);
  const avatar = clean(req.body?.avatar) || "🌸";
  if (!displayName || displayName.length > 60) {
    return res.status(400).json({ error: "ชื่อที่แสดงต้องมี 1-60 ตัวอักษร" });
  }
  if (bio.length > 300) return res.status(400).json({ error: "แนะนำตัวต้องไม่เกิน 300 ตัวอักษร" });
  if (school.length > 100) return res.status(400).json({ error: "ชื่อโรงเรียนยาวเกินไป" });
  if (grade.length > 40) return res.status(400).json({ error: "ระดับชั้นยาวเกินไป" });
  if (avatar.startsWith("data:")) {
    if (!/^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(avatar)) {
      return res.status(400).json({ error: "รูปโปรไฟล์ไม่ถูกต้อง" });
    }
    if (avatar.length > 120000) {
      return res.status(400).json({ error: "รูปโปรไฟล์ใหญ่เกินไป" });
    }
  } else if (avatar.length > 16) {
    return res.status(400).json({ error: "อวาตาร์ยาวเกินไป" });
  }
  const now = new Date().toISOString();
  const row = await env.DB.prepare(
    `UPDATE users
     SET display_name = ?, bio = ?, school = ?, grade = ?, avatar = ?, updated_at = ?
     WHERE id = ? RETURNING *`
  )
    .bind(displayName, bio, school, grade, avatar, now, auth.user.id)
    .first();
  res.json(publicUser(row));
});

app.put("/api/profile/gender", async (req, res) => {
  const auth = await requireAuth(req, res);
  if (!auth) return;
  const gender = normalizeGender(req.body?.gender);
  if (!gender) return res.status(400).json({ error: "กรุณาเลือกเพศ" });
  const now = new Date().toISOString();
  const row = await env.DB.prepare(
    "UPDATE users SET gender = ?, updated_at = ? WHERE id = ? RETURNING *"
  )
    .bind(gender, now, auth.user.id)
    .first();
  res.json(publicUser(row));
});

app.put("/api/profile/password", async (req, res) => {
  const auth = await requireAuth(req, res);
  if (!auth) return;
  const currentPassword = typeof req.body?.current_password === "string" ? req.body.current_password : "";
  const newPassword = normalizePassword(typeof req.body?.new_password === "string" ? req.body.new_password : "");
  if (newPassword.length < 8) {
    return res.status(400).json({ error: "รหัสผ่านใหม่ต้องมีอย่างน้อย 8 ตัวอักษร" });
  }
  if (newPassword.length > 128) {
    return res.status(400).json({ error: "รหัสผ่านยาวเกินไป" });
  }
  const currentCheck = await verifyPassword(currentPassword, auth.user.password_salt, auth.user.password_hash);
  if (!currentCheck.ok) {
    return res.status(400).json({ error: "รหัสผ่านปัจจุบันไม่ถูกต้อง" });
  }
  const next = await hashPassword(newPassword);
  const now = new Date().toISOString();
  await env.DB.batch([
    env.DB.prepare(
      "UPDATE users SET password_hash = ?, password_salt = ?, updated_at = ? WHERE id = ?"
    ).bind(next.hash, next.salt, now, auth.user.id),
    env.DB.prepare("DELETE FROM sessions WHERE user_id = ? AND token_hash != ?")
      .bind(auth.user.id, auth.tokenHash),
  ]);
  res.json({ message: "เปลี่ยนรหัสผ่านสำเร็จ" });
});

// ---------- protected app API ----------

app.use("/api", async (req, res, next) => {
  try {
    const auth = await getAuth(req);
    if (!auth) return res.status(401).json({ error: "กรุณาเข้าสู่ระบบก่อนใช้งาน" });
    req.auth = auth;
    next();
  } catch (error) {
    next(error);
  }
});

// ---------- homeworks ----------

app.get("/api/homeworks", async (req, res) => {
  await ensureTables();
  const statement = isAdmin(req.auth.user)
    ? env.DB.prepare("SELECT * FROM homeworks ORDER BY id")
    : env.DB.prepare("SELECT * FROM homeworks WHERE user_id = ? ORDER BY id").bind(req.auth.user.id);
  const { results } = await statement.all();
  res.json(results);
});

app.post("/api/homeworks", async (req, res) => {
  await ensureTables();
  const title = clean(req.body?.title);
  if (!title) return res.status(400).json({ error: "ต้องใส่ชื่อการบ้าน" });
  const row = await env.DB.prepare(
    "INSERT INTO homeworks (user_id, title, due, exam) VALUES (?, ?, ?, ?) RETURNING *"
  )
    .bind(req.auth.user.id, title, clean(req.body?.due), clean(req.body?.exam))
    .first();
  res.status(201).json(row);
});

app.put("/api/homeworks/:id", async (req, res) => {
  await ensureTables();
  const id = Number(req.params.id);
  const current = await findAccessibleRow("homeworks", id, req.auth);
  if (!current) return res.status(404).json({ error: "ไม่พบการบ้าน" });
  const title = req.body?.title !== undefined ? clean(req.body.title) : current.title;
  if (!title) return res.status(400).json({ error: "ต้องใส่ชื่อการบ้าน" });
  const due = req.body?.due !== undefined ? clean(req.body.due) : current.due;
  const exam = req.body?.exam !== undefined ? clean(req.body.exam) : current.exam;
  const row = await env.DB.prepare(
    "UPDATE homeworks SET title = ?, due = ?, exam = ? WHERE id = ? RETURNING *"
  )
    .bind(title, due, exam, id)
    .first();
  res.json(row);
});

app.delete("/api/homeworks/:id", async (req, res) => {
  await ensureTables();
  const id = Number(req.params.id);
  const current = await findAccessibleRow("homeworks", id, req.auth);
  if (!current) return res.status(404).json({ error: "ไม่พบการบ้าน" });
  const result = await env.DB.prepare("DELETE FROM homeworks WHERE id = ?").bind(id).run();
  if (result.meta.changes === 0) return res.status(404).json({ error: "ไม่พบการบ้าน" });
  res.status(204).end();
});

// ---------- study logs ----------

app.get("/api/study-logs", async (req, res) => {
  await ensureTables();
  const statement = isAdmin(req.auth.user)
    ? env.DB.prepare("SELECT * FROM study_logs ORDER BY id")
    : env.DB.prepare("SELECT * FROM study_logs WHERE user_id = ? ORDER BY id").bind(req.auth.user.id);
  const { results } = await statement.all();
  res.json(results);
});

app.post("/api/study-logs", async (req, res) => {
  await ensureTables();
  const seconds = Number(req.body?.seconds);
  if (!Number.isFinite(seconds) || seconds <= 0) {
    return res.status(400).json({ error: "ต้องมีเวลาอ่านมากกว่า 0" });
  }
  const at = clean(req.body?.at) || new Date().toISOString();
  const row = await env.DB.prepare(
    "INSERT INTO study_logs (user_id, seconds, at) VALUES (?, ?, ?) RETURNING *"
  )
    .bind(req.auth.user.id, Math.round(seconds), at)
    .first();
  res.status(201).json(row);
});

app.put("/api/study-logs/:id", async (req, res) => {
  await ensureTables();
  const id = Number(req.params.id);
  const current = await findAccessibleRow("study_logs", id, req.auth);
  if (!current) return res.status(404).json({ error: "ไม่พบรายการอ่านหนังสือ" });
  const seconds =
    req.body?.seconds !== undefined ? Number(req.body.seconds) : current.seconds;
  if (!Number.isFinite(seconds) || seconds <= 0) {
    return res.status(400).json({ error: "ต้องมีเวลาอ่านมากกว่า 0" });
  }
  const at = req.body?.at !== undefined ? clean(req.body.at) || current.at : current.at;
  const row = await env.DB.prepare(
    "UPDATE study_logs SET seconds = ?, at = ? WHERE id = ? RETURNING *"
  )
    .bind(Math.round(seconds), at, id)
    .first();
  res.json(row);
});

app.delete("/api/study-logs/:id", async (req, res) => {
  await ensureTables();
  const id = Number(req.params.id);
  const current = await findAccessibleRow("study_logs", id, req.auth);
  if (!current) return res.status(404).json({ error: "ไม่พบรายการอ่านหนังสือ" });
  const result = await env.DB.prepare("DELETE FROM study_logs WHERE id = ?").bind(id).run();
  if (result.meta.changes === 0) {
    return res.status(404).json({ error: "ไม่พบรายการอ่านหนังสือ" });
  }
  res.status(204).end();
});

// ---------- notes ----------

app.get("/api/notes", async (req, res) => {
  await ensureTables();
  const statement = isAdmin(req.auth.user)
    ? env.DB.prepare("SELECT * FROM notes ORDER BY id")
    : env.DB.prepare("SELECT * FROM notes WHERE user_id = ? ORDER BY id").bind(req.auth.user.id);
  const { results } = await statement.all();
  res.json(results);
});

app.post("/api/notes", async (req, res) => {
  await ensureTables();
  const text = clean(req.body?.text);
  if (!text) return res.status(400).json({ error: "ต้องเขียนข้อความโน้ต" });
  const at = clean(req.body?.at) || new Date().toISOString();
  const row = await env.DB.prepare(
    "INSERT INTO notes (user_id, text, at) VALUES (?, ?, ?) RETURNING *"
  )
    .bind(req.auth.user.id, text, at)
    .first();
  res.status(201).json(row);
});

app.put("/api/notes/:id", async (req, res) => {
  await ensureTables();
  const id = Number(req.params.id);
  const current = await findAccessibleRow("notes", id, req.auth);
  if (!current) return res.status(404).json({ error: "ไม่พบโน้ต" });
  const text = req.body?.text !== undefined ? clean(req.body.text) : current.text;
  if (!text) return res.status(400).json({ error: "ต้องเขียนข้อความโน้ต" });
  const at = req.body?.at !== undefined ? clean(req.body.at) || current.at : current.at;
  const row = await env.DB.prepare(
    "UPDATE notes SET text = ?, at = ? WHERE id = ? RETURNING *"
  )
    .bind(text, at, id)
    .first();
  res.json(row);
});

app.delete("/api/notes/:id", async (req, res) => {
  await ensureTables();
  const id = Number(req.params.id);
  const current = await findAccessibleRow("notes", id, req.auth);
  if (!current) return res.status(404).json({ error: "ไม่พบโน้ต" });
  const result = await env.DB.prepare("DELETE FROM notes WHERE id = ?").bind(id).run();
  if (result.meta.changes === 0) return res.status(404).json({ error: "ไม่พบโน้ต" });
  res.status(204).end();
});

// ---------- group tasks ----------

app.get("/api/group-tasks", async (req, res) => {
  await ensureTables();
  const statement = isAdmin(req.auth.user)
    ? env.DB.prepare("SELECT * FROM group_tasks ORDER BY id")
    : env.DB.prepare("SELECT * FROM group_tasks WHERE user_id = ? ORDER BY id").bind(req.auth.user.id);
  const { results } = await statement.all();
  res.json(results.map(parseTask));
});

app.post("/api/group-tasks", async (req, res) => {
  await ensureTables();
  const title = clean(req.body?.title);
  if (!title) return res.status(400).json({ error: "ต้องใส่ชื่องานกลุ่ม" });
  const steps = Array.isArray(req.body?.steps) ? req.body.steps : [];
  const row = await env.DB.prepare(
    "INSERT INTO group_tasks (user_id, title, subject, detail, owner, due, steps) VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING *"
  )
    .bind(
      req.auth.user.id,
      title,
      clean(req.body?.subject),
      clean(req.body?.detail),
      clean(req.body?.owner) || "ยังไม่ได้มอบหมาย",
      clean(req.body?.due),
      JSON.stringify(steps)
    )
    .first();
  res.status(201).json(parseTask(row));
});

app.put("/api/group-tasks/:id", async (req, res) => {
  await ensureTables();
  const id = Number(req.params.id);
  const currentRow = await findAccessibleRow("group_tasks", id, req.auth);
  if (!currentRow) return res.status(404).json({ error: "ไม่พบงานกลุ่ม" });
  const current = parseTask(currentRow);
  const title = req.body?.title !== undefined ? clean(req.body.title) : current.title;
  if (!title) return res.status(400).json({ error: "ต้องใส่ชื่องานกลุ่ม" });
  const subject = req.body?.subject !== undefined ? clean(req.body.subject) : current.subject;
  const detail = req.body?.detail !== undefined ? clean(req.body.detail) : current.detail;
  const owner =
    req.body?.owner !== undefined
      ? clean(req.body.owner) || "ยังไม่ได้มอบหมาย"
      : current.owner;
  const due = req.body?.due !== undefined ? clean(req.body.due) : current.due;
  const steps = Array.isArray(req.body?.steps) ? req.body.steps : current.steps;
  const row = await env.DB.prepare(
    "UPDATE group_tasks SET title = ?, subject = ?, detail = ?, owner = ?, due = ?, steps = ? WHERE id = ? RETURNING *"
  )
    .bind(title, subject, detail, owner, due, JSON.stringify(steps), id)
    .first();
  res.json(parseTask(row));
});

app.delete("/api/group-tasks/:id", async (req, res) => {
  await ensureTables();
  const id = Number(req.params.id);
  const current = await findAccessibleRow("group_tasks", id, req.auth);
  if (!current) return res.status(404).json({ error: "ไม่พบงานกลุ่ม" });
  const result = await env.DB.prepare("DELETE FROM group_tasks WHERE id = ?").bind(id).run();
  if (result.meta.changes === 0) return res.status(404).json({ error: "ไม่พบงานกลุ่ม" });
  res.status(204).end();
});

// ---------- schedule ----------

app.get("/api/schedule", async (req, res) => {
  await ensureTables();
  const statement = isAdmin(req.auth.user)
    ? env.DB.prepare(
        "SELECT * FROM schedule ORDER BY CASE WHEN user_id = ? THEN 1 ELSE 0 END, id"
      ).bind(req.auth.user.id)
    : env.DB.prepare("SELECT * FROM schedule WHERE user_id = ? ORDER BY id").bind(
        req.auth.user.id
      );
  const { results } = await statement.all();
  res.json(
    results.map((row) => {
      const rawId = String(row.id);
      const separator = rawId.indexOf(":");
      return { ...row, id: separator === -1 ? rawId : rawId.slice(separator + 1) };
    })
  );
});

app.put("/api/schedule/:id", async (req, res) => {
  await ensureTables();
  const rawId = String(req.params.id);
  const userId = req.auth.user.id;
  const id = userId + ":" + rawId;
  const subject = clean(req.body?.subject);
  const day = rawId.split("-")[0] || "";
  const period = Number(rawId.split("-")[1]) || 0;
  const row = await env.DB.prepare(
    `INSERT INTO schedule (user_id, id, day, period, subject) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET user_id = excluded.user_id, day = excluded.day, period = excluded.period, subject = excluded.subject
     RETURNING *`
  )
    .bind(userId, id, day, period, subject)
    .first();
  res.json({ ...row, id: rawId });
});

app.delete("/api/schedule/:id", async (req, res) => {
  await ensureTables();
  const id = req.auth.user.id + ":" + String(req.params.id);
  const result = await env.DB.prepare("DELETE FROM schedule WHERE id = ?").bind(id).run();
  if (result.meta.changes === 0) return res.status(404).json({ error: "ไม่พบวิชาในตาราง" });
  res.status(204).end();
});

// ---------- puzzle results ----------

app.get("/api/puzzle-results", async (req, res) => {
  await ensureTables();
  const statement = isAdmin(req.auth.user)
    ? env.DB.prepare("SELECT * FROM puzzle_results ORDER BY id DESC")
    : env.DB.prepare(
        "SELECT * FROM puzzle_results WHERE user_id = ? ORDER BY id DESC"
      ).bind(req.auth.user.id);
  const { results } = await statement.all();
  res.json(results);
});

app.post("/api/puzzle-results", async (req, res) => {
  await ensureTables();
  const picture = clean(req.body?.picture);
  if (!picture) return res.status(400).json({ error: "ต้องระบุชื่อภาพ" });
  const row = await env.DB.prepare(
    `INSERT INTO puzzle_results (user_id, picture, category, cols, rows, seconds, moves, hints, score, stars, at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING *`
  )
    .bind(
      req.auth.user.id,
      picture,
      clean(req.body?.category),
      Number(req.body?.cols) || 0,
      Number(req.body?.rows) || 0,
      Number(req.body?.seconds) || 0,
      Number(req.body?.moves) || 0,
      Number(req.body?.hints) || 0,
      Number(req.body?.score) || 0,
      clean(req.body?.stars),
      clean(req.body?.at) || new Date().toISOString()
    )
    .first();
  res.status(201).json(row);
});

app.delete("/api/puzzle-results/:id", async (req, res) => {
  await ensureTables();
  const id = Number(req.params.id);
  const current = await findAccessibleRow("puzzle_results", id, req.auth);
  if (!current) return res.status(404).json({ error: "ไม่พบประวัติการเล่น" });
  const result = await env.DB.prepare("DELETE FROM puzzle_results WHERE id = ?").bind(id).run();
  if (result.meta.changes === 0) return res.status(404).json({ error: "ไม่พบประวัติการเล่น" });
  res.status(204).end();
});

// ---------- mini cafe ----------

async function areCafeFriends(a, b) {
  const row = await env.DB.prepare(
    `SELECT id FROM cafe_friends
     WHERE status = 'accepted'
       AND ((requester_id = ? AND addressee_id = ?) OR (requester_id = ? AND addressee_id = ?))
     LIMIT 1`
  )
    .bind(a, b, b, a)
    .first();
  return Boolean(row);
}

app.get("/api/cafe-friends", async (req, res) => {
  await ensureTables();
  const me = req.auth.user.id;
  const { results } = await env.DB.prepare(
    `SELECT f.id, f.requester_id, f.addressee_id, f.status,
            u1.display_name AS requester_name, u2.display_name AS addressee_name
     FROM cafe_friends f
     JOIN users u1 ON u1.id = f.requester_id
     JOIN users u2 ON u2.id = f.addressee_id
     WHERE f.requester_id = ? OR f.addressee_id = ?
     ORDER BY f.id DESC`
  )
    .bind(me, me)
    .all();
  const friends = [];
  const incoming = [];
  const sent = [];
  for (const row of results) {
    if (row.status === "accepted") {
      const otherId = row.requester_id === me ? row.addressee_id : row.requester_id;
      const name = row.requester_id === me ? row.addressee_name : row.requester_name;
      friends.push({ id: otherId, display_name: name });
    } else if (row.addressee_id === me) {
      incoming.push({ id: row.requester_id, display_name: row.requester_name });
    } else {
      sent.push({ id: row.addressee_id, display_name: row.addressee_name });
    }
  }
  res.json({ friends, incoming, sent });
});

app.get("/api/cafe-friends/search", async (req, res) => {
  await ensureTables();
  const me = req.auth.user.id;
  const q = clean(req.query?.q);
  if (!q) return res.json({ results: [] });
  const like = "%" + q + "%";
  const numericId = /^\d+$/.test(q) ? Number(q) : -1;
  const { results } = await env.DB.prepare(
    `SELECT id, display_name FROM users
     WHERE id != ? AND (id = ? OR display_name LIKE ?)
     ORDER BY id LIMIT 20`
  )
    .bind(me, numericId, like)
    .all();
  res.json({ results });
});

app.post("/api/cafe-friends/request", async (req, res) => {
  await ensureTables();
  const me = req.auth.user.id;
  const friendId = Number(req.body?.friend_id);
  if (!Number.isInteger(friendId) || friendId <= 0 || friendId === me) {
    return res.status(400).json({ error: "Friend ID ไม่ถูกต้อง" });
  }
  const target = await env.DB.prepare("SELECT id FROM users WHERE id = ?").bind(friendId).first();
  if (!target) return res.status(404).json({ error: "ไม่พบผู้ใช้นี้" });
  if (await areCafeFriends(me, friendId)) {
    return res.json({ status: "accepted" });
  }
  const existing = await env.DB.prepare(
    `SELECT * FROM cafe_friends
     WHERE (requester_id = ? AND addressee_id = ?) OR (requester_id = ? AND addressee_id = ?)
     LIMIT 1`
  )
    .bind(me, friendId, friendId, me)
    .first();
  if (existing) {
    if (existing.status === "pending" && existing.requester_id === friendId) {
      await env.DB.prepare("UPDATE cafe_friends SET status = 'accepted' WHERE id = ?")
        .bind(existing.id)
        .run();
      return res.json({ status: "accepted" });
    }
    return res.json({ status: existing.status });
  }
  await env.DB.prepare(
    "INSERT INTO cafe_friends (requester_id, addressee_id, status, created_at) VALUES (?, ?, 'pending', ?)"
  )
    .bind(me, friendId, new Date().toISOString())
    .run();
  res.status(201).json({ status: "pending" });
});

app.post("/api/cafe-friends/accept", async (req, res) => {
  await ensureTables();
  const me = req.auth.user.id;
  const friendId = Number(req.body?.friend_id);
  if (!Number.isInteger(friendId) || friendId <= 0) {
    return res.status(400).json({ error: "Friend ID ไม่ถูกต้อง" });
  }
  const result = await env.DB.prepare(
    `UPDATE cafe_friends SET status = 'accepted'
     WHERE requester_id = ? AND addressee_id = ? AND status = 'pending'`
  )
    .bind(friendId, me)
    .run();
  if (result.meta.changes === 0) {
    return res.status(404).json({ error: "ไม่พบคำขอเป็นเพื่อน" });
  }
  res.json({ status: "accepted" });
});

app.get("/api/cafe-friends/:id/cafe", async (req, res) => {
  await ensureTables();
  const me = req.auth.user.id;
  const friendId = Number(req.params.id);
  if (!Number.isInteger(friendId) || friendId <= 0) {
    return res.status(400).json({ error: "Friend ID ไม่ถูกต้อง" });
  }
  if (!(await areCafeFriends(me, friendId))) {
    return res.status(403).json({ error: "ต้องเป็นเพื่อนกันก่อนจึงจะเยี่ยมชมร้านได้" });
  }
  const user = await env.DB.prepare("SELECT id, display_name FROM users WHERE id = ?")
    .bind(friendId)
    .first();
  if (!user) return res.status(404).json({ error: "ไม่พบผู้ใช้นี้" });
  const stateRow = await env.DB.prepare("SELECT state FROM cafe_states WHERE user_id = ?")
    .bind(friendId)
    .first();
  let cafe = {};
  try {
    cafe = stateRow ? JSON.parse(stateRow.state) : {};
  } catch {
    cafe = {};
  }
  const { results: guestbook } = await env.DB.prepare(
    `SELECT g.id, g.message, g.hearts, g.created_at, u.display_name AS author_name
     FROM cafe_guestbook g JOIN users u ON u.id = g.author_id
     WHERE g.cafe_user_id = ? ORDER BY g.id DESC LIMIT 20`
  )
    .bind(friendId)
    .all();
  res.json({
    friend: {
      id: user.id,
      display_name: user.display_name,
      cafeName: typeof cafe.cafeName === "string" && cafe.cafeName.trim() ? cafe.cafeName.trim() : "Mini Cafe",
      cafeTheme: typeof cafe.cafeTheme === "string" ? cafe.cafeTheme : "cream",
      cafeColor: typeof cafe.cafeColor === "string" ? cafe.cafeColor : "pink",
      cafeAvatar: typeof cafe.cafeAvatar === "string" && cafe.cafeAvatar ? cafe.cafeAvatar : "☕",
      decor: Array.isArray(cafe.decor) ? cafe.decor : [],
      staff: Array.isArray(cafe.staff) ? cafe.staff : [],
      level: Number(cafe.level) || 1,
    },
    guestbook,
  });
});

app.post("/api/cafe-friends/:id/visit", async (req, res) => {
  await ensureTables();
  const me = req.auth.user.id;
  const friendId = Number(req.params.id);
  if (!Number.isInteger(friendId) || friendId <= 0) {
    return res.status(400).json({ error: "Friend ID ไม่ถูกต้อง" });
  }
  if (!(await areCafeFriends(me, friendId))) {
    return res.status(403).json({ error: "ต้องเป็นเพื่อนกันก่อนจึงจะเยี่ยมชมร้านได้" });
  }
  const message = clean(req.body?.message).slice(0, 200);
  const heart = Boolean(req.body?.heart);
  const now = new Date().toISOString();
  await env.DB.prepare(
    `INSERT INTO cafe_visits (visitor_id, cafe_user_id, visited_at) VALUES (?, ?, ?)
     ON CONFLICT(visitor_id, cafe_user_id) DO UPDATE SET visited_at = excluded.visited_at`
  )
    .bind(me, friendId, now)
    .run();
  if (message || heart) {
    await env.DB.prepare(
      "INSERT INTO cafe_guestbook (cafe_user_id, author_id, message, hearts, created_at) VALUES (?, ?, ?, ?, ?)"
    )
      .bind(friendId, me, message || "ส่งหัวใจให้ร้าน ❤️", heart ? 1 : 0, now)
      .run();
  }
  res.json({ ok: true });
});

app.get("/api/cafe-state", async (req, res) => {
  await ensureTables();
  const row = await env.DB.prepare("SELECT state FROM cafe_states WHERE user_id = ?")
    .bind(req.auth.user.id)
    .first();
  if (!row) return res.json({ state: null });
  try {
    res.json({ state: JSON.parse(row.state) });
  } catch {
    res.json({ state: null });
  }
});

app.put("/api/cafe-state", async (req, res) => {
  await ensureTables();
  const state = req.body?.state;
  if (!state || typeof state !== "object" || Array.isArray(state)) {
    return res.status(400).json({ error: "ข้อมูลร้านไม่ถูกต้อง" });
  }
  const text = JSON.stringify(state);
  if (text.length > 60000) {
    return res.status(400).json({ error: "ข้อมูลร้านใหญ่เกินไป" });
  }
  const now = new Date().toISOString();
  await env.DB.prepare(
    `INSERT INTO cafe_states (user_id, state, updated_at) VALUES (?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET state = excluded.state, updated_at = excluded.updated_at`
  )
    .bind(req.auth.user.id, text, now)
    .run();
  res.json({ state });
});

function parseGardenStateRow(row) {
  if (!row) return null;
  try {
    return JSON.parse(row.state);
  } catch {
    return null;
  }
}

function gardenPublicSnapshot(ownerId, name, state, hearts) {
  const safe = state && typeof state === "object" ? state : {};
  const currentGarden = typeof safe.currentGarden === "string" ? safe.currentGarden : "pastel";
  const tilesMap = safe.gardenTiles && typeof safe.gardenTiles === "object" ? safe.gardenTiles : {};
  const currentTiles = tilesMap[currentGarden] && typeof tilesMap[currentGarden] === "object" ? tilesMap[currentGarden] : {};
  const placedDecor = Array.isArray(safe.placedDecor)
    ? safe.placedDecor.filter((entry) => !entry || !entry.gardenId || entry.gardenId === currentGarden)
    : [];
  return {
    id: ownerId,
    display_name: name,
    gardenName: typeof safe.gardenName === "string" && safe.gardenName.trim() ? safe.gardenName.trim() : "สวนแห่งความฝัน",
    level: Number(safe.level) || 1,
    currentGarden,
    unlockedGardens: Array.isArray(safe.unlockedGardens) ? safe.unlockedGardens : ["pastel"],
    tiles: currentTiles,
    placedDecor,
    hearts,
  };
}

async function gardenHeartsCount(ownerId) {
  const row = await env.DB.prepare("SELECT COUNT(*) AS total FROM garden_hearts WHERE owner_id = ?")
    .bind(ownerId)
    .first();
  return Number(row?.total) || 0;
}

app.get("/api/garden-social/me", async (req, res) => {
  await ensureTables();
  const me = req.auth.user.id;
  const row = await env.DB.prepare("SELECT state FROM garden_states WHERE user_id = ?").bind(me).first();
  const state = parseGardenStateRow(row) || {};
  const user = await env.DB.prepare("SELECT display_name FROM users WHERE id = ?").bind(me).first();
  res.json(gardenPublicSnapshot(me, user?.display_name || "", state, await gardenHeartsCount(me)));
});

app.put("/api/garden-social/me", async (req, res) => {
  await ensureTables();
  const me = req.auth.user.id;
  const gardenName = clean(req.body?.gardenName);
  if (!gardenName || gardenName.length > 40) {
    return res.status(400).json({ error: "ชื่อสวนต้องมี 1-40 ตัวอักษร" });
  }
  const row = await env.DB.prepare("SELECT state FROM garden_states WHERE user_id = ?").bind(me).first();
  const state = parseGardenStateRow(row) || {};
  state.gardenName = gardenName;
  const now = new Date().toISOString();
  await env.DB.prepare(
    `INSERT INTO garden_states (user_id, state, updated_at) VALUES (?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET state = excluded.state, updated_at = excluded.updated_at`
  )
    .bind(me, JSON.stringify(state), now)
    .run();
  const user = await env.DB.prepare("SELECT display_name FROM users WHERE id = ?").bind(me).first();
  res.json(gardenPublicSnapshot(me, user?.display_name || "", state, await gardenHeartsCount(me)));
});

app.get("/api/garden-social/popular", async (req, res) => {
  await ensureTables();
  const me = req.auth.user.id;
  const { results } = await env.DB.prepare(
    `SELECT g.user_id, g.state, u.display_name,
            (SELECT COUNT(*) FROM garden_hearts h WHERE h.owner_id = g.user_id) AS hearts
     FROM garden_states g JOIN users u ON u.id = g.user_id
     ORDER BY hearts DESC, g.user_id ASC LIMIT 12`
  ).all();
  const gardens = [];
  for (const row of results) {
    const state = parseGardenStateRow(row);
    if (!state) continue;
    const liked = await env.DB.prepare(
      "SELECT 1 AS ok FROM garden_hearts WHERE owner_id = ? AND visitor_id = ?"
    )
      .bind(row.user_id, me)
      .first();
    gardens.push({
      ...gardenPublicSnapshot(row.user_id, row.display_name, state, Number(row.hearts) || 0),
      liked: Boolean(liked),
    });
  }
  res.json({ gardens });
});

app.get("/api/garden-social/garden/:id", async (req, res) => {
  await ensureTables();
  const me = req.auth.user.id;
  const ownerId = Number(req.params.id);
  if (!Number.isInteger(ownerId) || ownerId <= 0) {
    return res.status(400).json({ error: "Friend ID ไม่ถูกต้อง" });
  }
  const row = await env.DB.prepare("SELECT state FROM garden_states WHERE user_id = ?")
    .bind(ownerId)
    .first();
  if (!row) return res.status(404).json({ error: "ยังไม่มีสวนนี้" });
  const state = parseGardenStateRow(row);
  if (!state) return res.status(404).json({ error: "ไม่พบข้อมูลสวน" });
  const user = await env.DB.prepare("SELECT display_name FROM users WHERE id = ?")
    .bind(ownerId)
    .first();
  const liked = await env.DB.prepare(
    "SELECT 1 AS ok FROM garden_hearts WHERE owner_id = ? AND visitor_id = ?"
  )
    .bind(ownerId, me)
    .first();
  res.json({
    ...gardenPublicSnapshot(ownerId, user?.display_name || "", state, await gardenHeartsCount(ownerId)),
    liked: Boolean(liked),
    is_self: ownerId === me,
  });
});

app.post("/api/garden-social/heart/:id", async (req, res) => {
  await ensureTables();
  const me = req.auth.user.id;
  const ownerId = Number(req.params.id);
  if (!Number.isInteger(ownerId) || ownerId <= 0) {
    return res.status(400).json({ error: "Friend ID ไม่ถูกต้อง" });
  }
  if (ownerId === me) return res.status(400).json({ error: "ไม่สามารถกดหัวใจสวนตัวเองได้" });
  const owner = await env.DB.prepare("SELECT id FROM garden_states WHERE user_id = ?")
    .bind(ownerId)
    .first();
  if (!owner) return res.status(404).json({ error: "ยังไม่มีสวนนี้" });
  const existing = await env.DB.prepare(
    "SELECT 1 AS ok FROM garden_hearts WHERE owner_id = ? AND visitor_id = ?"
  )
    .bind(ownerId, me)
    .first();
  if (existing) {
    await env.DB.prepare("DELETE FROM garden_hearts WHERE owner_id = ? AND visitor_id = ?")
      .bind(ownerId, me)
      .run();
  } else {
    await env.DB.prepare(
      "INSERT INTO garden_hearts (owner_id, visitor_id, created_at) VALUES (?, ?, ?)"
    )
      .bind(ownerId, me, new Date().toISOString())
      .run();
  }
  res.json({ hearts: await gardenHeartsCount(ownerId), liked: !existing });
});

app.get("/api/garden-state", async (req, res) => {
  await ensureTables();
  const row = await env.DB.prepare("SELECT state FROM garden_states WHERE user_id = ?")
    .bind(req.auth.user.id)
    .first();
  if (!row) return res.json({ state: null });
  try {
    res.json({ state: JSON.parse(row.state) });
  } catch {
    res.json({ state: null });
  }
});

app.put("/api/garden-state", async (req, res) => {
  await ensureTables();
  const state = req.body?.state;
  if (!state || typeof state !== "object" || Array.isArray(state)) {
    return res.status(400).json({ error: "ข้อมูลสวนไม่ถูกต้อง" });
  }
  const text = JSON.stringify(state);
  if (text.length > 250000) {
    return res.status(400).json({ error: "ข้อมูลสวนใหญ่เกินไป" });
  }
  const now = new Date().toISOString();
  await env.DB.prepare(
    `INSERT INTO garden_states (user_id, state, updated_at) VALUES (?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET state = excluded.state, updated_at = excluded.updated_at`
  )
    .bind(req.auth.user.id, text, now)
    .run();
  res.json({ state });
});

app.get("/api/block-puzzle-highscore", async (req, res) => {
  await ensureTables();
  const row = await env.DB.prepare(
    "SELECT high_score FROM block_puzzle_scores WHERE user_id = ?"
  )
    .bind(req.auth.user.id)
    .first();
  res.json({ high_score: Number(row?.high_score) || 0 });
});

app.put("/api/block-puzzle-highscore", async (req, res) => {
  await ensureTables();
  const score = Number(req.body?.high_score);
  if (!Number.isFinite(score) || score < 0 || score > 1000000000) {
    return res.status(400).json({ error: "คะแนนไม่ถูกต้อง" });
  }
  const value = Math.floor(score);
  const now = new Date().toISOString();
  const row = await env.DB.prepare(
    `INSERT INTO block_puzzle_scores (user_id, high_score, updated_at) VALUES (?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET
       high_score = MAX(block_puzzle_scores.high_score, excluded.high_score),
       updated_at = excluded.updated_at
     RETURNING high_score`
  )
    .bind(req.auth.user.id, value, now)
    .first();
  res.json({ high_score: Number(row?.high_score) || value });
});

app.use((error, req, res, next) => {
  res.status(500).json({ error: "เซิร์ฟเวอร์มีปัญหา" });
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
