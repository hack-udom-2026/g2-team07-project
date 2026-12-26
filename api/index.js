import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());

let tablesReady = null;

function ensureTables() {
  if (!tablesReady) {
    tablesReady = env.DB.batch([
      env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS homeworks (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT NOT NULL,
          due TEXT NOT NULL DEFAULT '',
          exam TEXT NOT NULL DEFAULT ''
        )
      `),
      env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS study_logs (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          seconds INTEGER NOT NULL,
          at TEXT NOT NULL
        )
      `),
      env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS notes (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          text TEXT NOT NULL,
          at TEXT NOT NULL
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
          steps TEXT NOT NULL DEFAULT '[]'
        )
      `),
      env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS schedule (
          id TEXT PRIMARY KEY,
          day TEXT NOT NULL,
          period INTEGER NOT NULL,
          subject TEXT NOT NULL DEFAULT ''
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
          at TEXT NOT NULL
        )
      `),
    ]).catch((error) => {
      tablesReady = null;
      throw error;
    });
  }
  return tablesReady;
}

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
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

// ---------- homeworks ----------

app.get("/api/homeworks", async (req, res) => {
  await ensureTables();
  const { results } = await env.DB.prepare("SELECT * FROM homeworks ORDER BY id").all();
  res.json(results);
});

app.post("/api/homeworks", async (req, res) => {
  await ensureTables();
  const title = clean(req.body?.title);
  if (!title) return res.status(400).json({ error: "ต้องใส่ชื่อการบ้าน" });
  const row = await env.DB.prepare(
    "INSERT INTO homeworks (title, due, exam) VALUES (?, ?, ?) RETURNING *"
  )
    .bind(title, clean(req.body?.due), clean(req.body?.exam))
    .first();
  res.status(201).json(row);
});

app.put("/api/homeworks/:id", async (req, res) => {
  await ensureTables();
  const id = Number(req.params.id);
  const current = await env.DB.prepare("SELECT * FROM homeworks WHERE id = ?").bind(id).first();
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
  const result = await env.DB.prepare("DELETE FROM homeworks WHERE id = ?")
    .bind(Number(req.params.id))
    .run();
  if (result.meta.changes === 0) return res.status(404).json({ error: "ไม่พบการบ้าน" });
  res.status(204).end();
});

// ---------- study logs ----------

app.get("/api/study-logs", async (req, res) => {
  await ensureTables();
  const { results } = await env.DB.prepare("SELECT * FROM study_logs ORDER BY id").all();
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
    "INSERT INTO study_logs (seconds, at) VALUES (?, ?) RETURNING *"
  )
    .bind(Math.round(seconds), at)
    .first();
  res.status(201).json(row);
});

app.put("/api/study-logs/:id", async (req, res) => {
  await ensureTables();
  const id = Number(req.params.id);
  const current = await env.DB.prepare("SELECT * FROM study_logs WHERE id = ?").bind(id).first();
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
  const result = await env.DB.prepare("DELETE FROM study_logs WHERE id = ?")
    .bind(Number(req.params.id))
    .run();
  if (result.meta.changes === 0) {
    return res.status(404).json({ error: "ไม่พบรายการอ่านหนังสือ" });
  }
  res.status(204).end();
});

// ---------- notes ----------

app.get("/api/notes", async (req, res) => {
  await ensureTables();
  const { results } = await env.DB.prepare("SELECT * FROM notes ORDER BY id").all();
  res.json(results);
});

app.post("/api/notes", async (req, res) => {
  await ensureTables();
  const text = clean(req.body?.text);
  if (!text) return res.status(400).json({ error: "ต้องเขียนข้อความโน้ต" });
  const at = clean(req.body?.at) || new Date().toISOString();
  const row = await env.DB.prepare(
    "INSERT INTO notes (text, at) VALUES (?, ?) RETURNING *"
  )
    .bind(text, at)
    .first();
  res.status(201).json(row);
});

app.put("/api/notes/:id", async (req, res) => {
  await ensureTables();
  const id = Number(req.params.id);
  const current = await env.DB.prepare("SELECT * FROM notes WHERE id = ?").bind(id).first();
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
  const result = await env.DB.prepare("DELETE FROM notes WHERE id = ?")
    .bind(Number(req.params.id))
    .run();
  if (result.meta.changes === 0) return res.status(404).json({ error: "ไม่พบโน้ต" });
  res.status(204).end();
});

// ---------- group tasks ----------

app.get("/api/group-tasks", async (req, res) => {
  await ensureTables();
  const { results } = await env.DB.prepare("SELECT * FROM group_tasks ORDER BY id").all();
  res.json(results.map(parseTask));
});

app.post("/api/group-tasks", async (req, res) => {
  await ensureTables();
  const title = clean(req.body?.title);
  if (!title) return res.status(400).json({ error: "ต้องใส่ชื่องานกลุ่ม" });
  const steps = Array.isArray(req.body?.steps) ? req.body.steps : [];
  const row = await env.DB.prepare(
    "INSERT INTO group_tasks (title, subject, detail, owner, due, steps) VALUES (?, ?, ?, ?, ?, ?) RETURNING *"
  )
    .bind(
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
  const currentRow = await env.DB.prepare("SELECT * FROM group_tasks WHERE id = ?")
    .bind(id)
    .first();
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
  const result = await env.DB.prepare("DELETE FROM group_tasks WHERE id = ?")
    .bind(Number(req.params.id))
    .run();
  if (result.meta.changes === 0) return res.status(404).json({ error: "ไม่พบงานกลุ่ม" });
  res.status(204).end();
});

// ---------- schedule ----------

app.get("/api/schedule", async (req, res) => {
  await ensureTables();
  const { results } = await env.DB.prepare("SELECT * FROM schedule ORDER BY id").all();
  res.json(results);
});

app.put("/api/schedule/:id", async (req, res) => {
  await ensureTables();
  const id = String(req.params.id);
  const subject = clean(req.body?.subject);
  const day = id.split("-")[0] || "";
  const period = Number(id.split("-")[1]) || 0;
  const row = await env.DB.prepare(
    `INSERT INTO schedule (id, day, period, subject) VALUES (?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET subject = excluded.subject
     RETURNING *`
  )
    .bind(id, day, period, subject)
    .first();
  res.json(row);
});

app.delete("/api/schedule/:id", async (req, res) => {
  await ensureTables();
  const result = await env.DB.prepare("DELETE FROM schedule WHERE id = ?")
    .bind(String(req.params.id))
    .run();
  if (result.meta.changes === 0) return res.status(404).json({ error: "ไม่พบวิชาในตาราง" });
  res.status(204).end();
});

// ---------- puzzle results ----------

app.get("/api/puzzle-results", async (req, res) => {
  await ensureTables();
  const { results } = await env.DB.prepare(
    "SELECT * FROM puzzle_results ORDER BY id DESC"
  ).all();
  res.json(results);
});

app.post("/api/puzzle-results", async (req, res) => {
  await ensureTables();
  const picture = clean(req.body?.picture);
  if (!picture) return res.status(400).json({ error: "ต้องระบุชื่อภาพ" });
  const row = await env.DB.prepare(
    `INSERT INTO puzzle_results (picture, category, cols, rows, seconds, moves, hints, score, stars, at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING *`
  )
    .bind(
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
  const result = await env.DB.prepare("DELETE FROM puzzle_results WHERE id = ?")
    .bind(Number(req.params.id))
    .run();
  if (result.meta.changes === 0) return res.status(404).json({ error: "ไม่พบประวัติการเล่น" });
  res.status(204).end();
});

app.use((error, req, res, next) => {
  res.status(500).json({ error: "เซิร์ฟเวอร์มีปัญหา" });
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
