const CACHE_NAME = "studymate-shell-v2";
const NOTIFY_CACHE = "studymate-notify-state";
const PERIODIC_TAG = "studymate-due-reminders";
const APP_SHELL = [
  "./index.html",
  "./home.html",
  "./study.html",
  "./notes.html",
  "./group.html",
  "./puzzle.html",
  "./profile.html",
  "./games.html",
  "./cafe.html",
  "./garden.html",
  "./blockpuzzle.html",
  "./style.css",
  "./script.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME && key !== NOTIFY_CACHE)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return;
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        if (request.mode === "navigate") {
          const fallback = await caches.match("./index.html");
          if (fallback) return fallback;
        }
        return new Response("ออฟไลน์อยู่ กรุณาเชื่อมต่ออินเทอร์เน็ตแล้วลองใหม่อีกครั้ง", {
          status: 503,
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
      })
  );
});

function localDateStr(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function daysUntil(dateStr) {
  if (!dateStr) return NaN;
  const date = new Date(dateStr + "T00:00:00");
  if (Number.isNaN(date.getTime())) return NaN;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((date - today) / 86400000);
}

function thaiDate(dateStr) {
  const date = new Date(dateStr + "T00:00:00");
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString("th-TH", { day: "numeric", month: "short" });
}

function notifyStateUrl() {
  return new URL("./__studymate-notify-state", self.location.href).href;
}

async function readNotifyState() {
  try {
    const cache = await caches.open(NOTIFY_CACHE);
    const response = await cache.match(notifyStateUrl());
    if (!response) return {};
    const data = await response.json();
    return data && typeof data === "object" ? data : {};
  } catch {
    return {};
  }
}

async function writeNotifyState(state) {
  try {
    const cache = await caches.open(NOTIFY_CACHE);
    await cache.put(
      notifyStateUrl(),
      new Response(JSON.stringify(state), { headers: { "Content-Type": "application/json" } })
    );
  } catch {
    // เก็บสถานะไม่ได้ก็ยังลองแจ้งเตือนในรอบถัดไปได้
  }
}

function buildDueReminders(homeworks) {
  const reminders = [];
  (Array.isArray(homeworks) ? homeworks : []).forEach((item) => {
    if (!item || typeof item !== "object") return;
    const titleText = String(item.title || "การบ้าน").trim() || "การบ้าน";
    const fields = [
      { kind: "due", label: "ส่งงาน", date: typeof item.due === "string" ? item.due.trim() : "" },
      { kind: "exam", label: "สอบ", date: typeof item.exam === "string" ? item.exam.trim() : "" },
    ];
    fields.forEach(({ kind, label, date }) => {
      if (!date) return;
      const left = daysUntil(date);
      if (!Number.isFinite(left) || left < 0 || left > 3) return;
      const icon = kind === "exam" ? "📚" : "⏰";
      const title = left === 0
        ? `${icon} ${label}วันนี้! ${titleText}`
        : `${icon} ${label}อีก ${left} วัน: ${titleText}`;
      const body = kind === "exam"
        ? left === 0
          ? `ถึงวันสอบของ "${titleText}" วันนี้ (${thaiDate(date)}) สู้ ๆ นะ`
          : `เหลืออีก ${left} วันจะถึงวันสอบ (${thaiDate(date)}) เตรียมตัวไว้เลย`
        : left === 0
          ? `ถึงกำหนดส่ง "${titleText}" วันนี้ (${thaiDate(date)}) อย่าลืมส่งงานนะ`
          : `เหลืออีก ${left} วันจะถึงกำหนดส่ง (${thaiDate(date)}) เตรียมตัวไว้เลย`;
      reminders.push({
        key: `homework-${item.id}-${kind}-${date}`,
        title,
        body,
        tag: `studymate-homework-${item.id}-${kind}`,
        urgent: left === 0,
      });
    });
  });
  return reminders;
}

async function showDueReminders() {
  let homeworks = [];
  try {
    const response = await fetch(new URL("./api/homeworks", self.location.href).href, {
      credentials: "include",
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (!response.ok) return;
    const data = await response.json();
    homeworks = Array.isArray(data) ? data : [];
  } catch {
    return;
  }
  const today = localDateStr();
  const reminders = buildDueReminders(homeworks);
  if (!reminders.length) return;
  const state = await readNotifyState();
  let changed = false;
  const iconUrl = new URL("./icons/icon-192.png", self.location.href).href;
  for (const reminder of reminders) {
    if (state[reminder.key] === today) continue;
    try {
      await self.registration.showNotification(reminder.title, {
        body: reminder.body,
        icon: iconUrl,
        badge: iconUrl,
        tag: reminder.tag,
        renotify: true,
        vibrate: reminder.urgent ? [220, 100, 220, 100, 220] : [180, 90, 180],
        data: { url: new URL("./home.html", self.registration.scope).href },
      });
      state[reminder.key] = today;
      changed = true;
    } catch {
      // ถ้าแสดงไม่ได้จะลองใหม่ในรอบถัดไป
    }
  }
  if (changed) {
    const pruned = {};
    Object.keys(state).forEach((key) => {
      if (state[key] === today) pruned[key] = state[key];
    });
    await writeNotifyState(pruned);
  }
}

self.addEventListener("periodicsync", (event) => {
  if (event.tag === PERIODIC_TAG) {
    event.waitUntil(showDueReminders());
  }
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const data = event.notification.data || {};
  const targetUrl = data.url || new URL("./home.html", self.registration.scope).href;
  event.waitUntil(
    (async () => {
      const allClients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      for (const client of allClients) {
        try {
          const clientUrl = new URL(client.url);
          const target = new URL(targetUrl);
          if (clientUrl.origin === target.origin) {
            if ("focus" in client) await client.focus();
            if ("navigate" in client) {
              try {
                await client.navigate(target.href);
              } catch {
                // บางแท็บไม่ให้ navigate ก็แค่โฟกัสแท็บเดิม
              }
            }
            return;
          }
        } catch {
          // ข้าม client นี้แล้วหาแท็บถัดไป
        }
      }
      if (self.clients.openWindow) await self.clients.openWindow(targetUrl);
    })()
  );
});
