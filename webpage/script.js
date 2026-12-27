// JavaScript: สิ่งที่เกิดขึ้นตอนกด (แต่ละหน้าจะเปิดใช้เฉพาะส่วนของหน้านั้น)

const starBox = document.getElementById("stars");
for (let i = 0; i < 70; i++) {
  const star = document.createElement("div");
  star.className = "star";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  const size = 2 + Math.random() * 3;
  star.style.width = size + "px";
  star.style.height = size + "px";
  star.style.animationDelay = Math.random() * 3 + "s";
  starBox.appendChild(star);
}

function setupPasswordToggles() {
  document.querySelectorAll('input[type="password"]').forEach((input) => {
    if (input.dataset.passwordToggleReady) return;
    input.dataset.passwordToggleReady = "true";
    const wrap = document.createElement("div");
    wrap.className = "password-field";
    input.parentNode.insertBefore(wrap, input);
    wrap.appendChild(input);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "password-toggle";
    button.textContent = "แสดง";
    button.setAttribute("aria-label", "แสดงหรือซ่อนรหัสผ่าน");
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      button.textContent = show ? "ซ่อน" : "แสดง";
      button.setAttribute("aria-pressed", show ? "true" : "false");
      input.focus();
    });
    wrap.appendChild(button);
  });
}

setupPasswordToggles();

function setupHeroDecor() {
  const flowerShapes = ["✿", "❀", "✾", "❁"];
  const flowerColors = ["#ff9ec4", "#ffd166", "#ffffff", "#c8b6ff", "#ffb3d1"];
  const chipColors = ["#ff3d9a", "#22d3ee", "#fbbf24", "#34d399", "#a78bfa"];
  document.querySelectorAll(".hero-header").forEach((header) => {
    const art = header.querySelector(".hero-art");
    const rainbow = header.querySelector(".hero-title-rainbow");
    if (art && rainbow && rainbow.parentElement !== art) {
      rainbow.classList.add("hero-cloud-rainbow");
      art.insertBefore(rainbow, art.firstChild);
    }
    if (!header.querySelector(".hero-petals")) {
      const petals = document.createElement("div");
      petals.className = "hero-petals";
      petals.setAttribute("aria-hidden", "true");
      for (let i = 0; i < 12; i++) {
        const petal = document.createElement("span");
        petal.className = "hero-petal";
        petal.textContent = flowerShapes[i % flowerShapes.length];
        petal.style.setProperty("--x", 6 + ((i * 97) % 88) + "%");
        petal.style.setProperty("--drift", ((i % 5) - 2) * 12 + "px");
        petal.style.setProperty("--size", 11 + (i % 4) * 3 + "px");
        petal.style.setProperty("--duration", 5.5 + (i % 5) * 0.9 + "s");
        petal.style.setProperty("--delay", -(i * 0.75) + "s");
        petal.style.setProperty("--petal-color", flowerColors[i % flowerColors.length]);
        petals.appendChild(petal);
      }
      header.appendChild(petals);
    }
    if (!header.querySelector(".hero-tech")) {
      const tech = document.createElement("div");
      tech.className = "hero-tech";
      tech.setAttribute("aria-hidden", "true");
      for (let i = 0; i < 9; i++) {
        const chip = document.createElement("span");
        chip.className = "hero-chip";
        chip.style.setProperty("--x", 3 + ((i * 37) % 91) + "%");
        chip.style.setProperty("--y", 5 + ((i * 29) % 82) + "%");
        chip.style.setProperty("--size", 9 + (i % 3) * 4 + "px");
        chip.style.setProperty("--chip-color", chipColors[i % chipColors.length]);
        chip.style.setProperty("--duration", 2.4 + (i % 4) * 0.5 + "s");
        chip.style.setProperty("--delay", i * 0.22 + "s");
        tech.appendChild(chip);
      }
      header.appendChild(tech);
    }
  });
}

setupHeroDecor();

// ---------- ฉากหลังปราสาทเจ้าหญิง สายรุ้ง และก้อนเมฆ ----------

(function buildDreamCastle() {
  const scene = document.createElement("div");
  scene.className = "dream-castle";
  scene.setAttribute("aria-hidden", "true");
  scene.innerHTML = `<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" role="presentation">
    <defs>
      <linearGradient id="dcWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fffafd"/>
        <stop offset="0.55" stop-color="#ffe6f4"/>
        <stop offset="1" stop-color="#ffc9e4"/>
      </linearGradient>
      <linearGradient id="dcWallSoft" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff4fb"/>
        <stop offset="1" stop-color="#f6c8e8"/>
      </linearGradient>
      <linearGradient id="dcRoof" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffc6e2"/>
        <stop offset="0.6" stop-color="#f58fc1"/>
        <stop offset="1" stop-color="#e36fa8"/>
      </linearGradient>
      <linearGradient id="dcRoofSoft" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#e6cfff"/>
        <stop offset="1" stop-color="#c597ea"/>
      </linearGradient>
      <linearGradient id="dcGold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff7d4"/>
        <stop offset="1" stop-color="#ffd274"/>
      </linearGradient>
      <linearGradient id="dcWindow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fffbe0"/>
        <stop offset="1" stop-color="#ffd886"/>
      </linearGradient>
      <linearGradient id="dcCloud" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.95"/>
        <stop offset="1" stop-color="#ffe2f2" stop-opacity="0.72"/>
      </linearGradient>
      <linearGradient id="dcCloudBlue" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.92"/>
        <stop offset="1" stop-color="#dfeeff" stop-opacity="0.66"/>
      </linearGradient>
      <radialGradient id="dcGlow">
        <stop offset="0" stop-color="#fff6d8" stop-opacity="0.85"/>
        <stop offset="1" stop-color="#fff6d8" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="dcHalo">
        <stop offset="0" stop-color="#fff0fb" stop-opacity="0.9"/>
        <stop offset="1" stop-color="#fff0fb" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <circle cx="720" cy="520" r="470" fill="url(#dcHalo)" opacity="0.55"/>
    <circle cx="240" cy="150" r="170" fill="url(#dcGlow)" opacity="0.5"/>

    <g class="castle-rainbow" fill="none" stroke-linecap="round">
      <path d="M 110 720 A 610 610 0 0 1 1330 720" stroke="#ffffff" stroke-width="30" opacity="0.26"/>
      <path d="M 130 720 A 590 590 0 0 1 1310 720" stroke="#ff9ec4" stroke-width="20" opacity="0.88"/>
      <path d="M 150 720 A 570 570 0 0 1 1290 720" stroke="#ffc28f" stroke-width="20" opacity="0.86"/>
      <path d="M 170 720 A 550 550 0 0 1 1270 720" stroke="#ffe89b" stroke-width="20" opacity="0.86"/>
      <path d="M 190 720 A 530 530 0 0 1 1250 720" stroke="#a9efc4" stroke-width="20" opacity="0.85"/>
      <path d="M 210 720 A 510 510 0 0 1 1230 720" stroke="#9ed9ff" stroke-width="20" opacity="0.86"/>
      <path d="M 230 720 A 490 490 0 0 1 1210 720" stroke="#c3b1ff" stroke-width="20" opacity="0.86"/>
      <path d="M 262 720 A 458 458 0 0 1 1178 720" stroke="#ffffff" stroke-width="5" opacity="0.32"/>
    </g>

    <g class="cloud-top-a">
      <g transform="translate(215 250)">
        <ellipse cx="0" cy="0" rx="105" ry="32" fill="url(#dcCloud)" opacity="0.8"/>
        <ellipse cx="-58" cy="10" rx="58" ry="23" fill="url(#dcCloud)" opacity="0.78"/>
        <ellipse cx="60" cy="12" rx="64" ry="24" fill="url(#dcCloudBlue)" opacity="0.72"/>
      </g>
    </g>
    <g class="cloud-top-b">
      <g transform="translate(1215 232)">
        <ellipse cx="0" cy="0" rx="112" ry="34" fill="url(#dcCloud)" opacity="0.8"/>
        <ellipse cx="-62" cy="12" rx="60" ry="24" fill="url(#dcCloudBlue)" opacity="0.74"/>
        <ellipse cx="64" cy="10" rx="56" ry="22" fill="url(#dcCloud)" opacity="0.78"/>
      </g>
    </g>
    <g class="cloud-top-c">
      <g transform="translate(720 112)">
        <ellipse cx="0" cy="0" rx="90" ry="24" fill="url(#dcCloudBlue)" opacity="0.55"/>
        <ellipse cx="-48" cy="8" rx="42" ry="17" fill="url(#dcCloud)" opacity="0.5"/>
        <ellipse cx="52" cy="9" rx="46" ry="18" fill="url(#dcCloudBlue)" opacity="0.5"/>
      </g>
    </g>

    <g class="castle">
      <g>
        <rect x="494" y="566" width="72" height="224" rx="20" fill="url(#dcWallSoft)"/>
        <path d="M 480 578 Q 510 548 530 468 Q 550 548 580 578 Z" fill="url(#dcRoofSoft)"/>
        <circle cx="530" cy="460" r="8" fill="url(#dcGold)"/>
        <rect x="520" y="612" width="20" height="34" rx="10" fill="url(#dcWindow)"/>
        <circle cx="530" cy="622" r="22" fill="url(#dcGlow)" opacity="0.55"/>

        <rect x="874" y="566" width="72" height="224" rx="20" fill="url(#dcWallSoft)"/>
        <path d="M 860 578 Q 890 548 910 468 Q 930 548 960 578 Z" fill="url(#dcRoofSoft)"/>
        <circle cx="910" cy="460" r="8" fill="url(#dcGold)"/>
        <rect x="900" y="612" width="20" height="34" rx="10" fill="url(#dcWindow)"/>
        <circle cx="910" cy="622" r="22" fill="url(#dcGlow)" opacity="0.55"/>

        <rect x="566" y="500" width="86" height="286" rx="22" fill="url(#dcWall)"/>
        <path d="M 550 514 Q 592 480 609 398 Q 626 480 668 514 Z" fill="url(#dcRoof)"/>
        <circle cx="609" cy="390" r="9" fill="url(#dcGold)"/>
        <rect x="594" y="600" width="30" height="46" rx="15" fill="url(#dcWindow)"/>
        <circle cx="609" cy="612" r="28" fill="url(#dcGlow)" opacity="0.5"/>
        <rect x="578" y="736" width="22" height="32" rx="11" fill="#ffb6d6" opacity="0.8"/>

        <rect x="788" y="500" width="86" height="286" rx="22" fill="url(#dcWall)"/>
        <path d="M 772 514 Q 814 480 831 398 Q 848 480 890 514 Z" fill="url(#dcRoof)"/>
        <circle cx="831" cy="390" r="9" fill="url(#dcGold)"/>
        <rect x="816" y="600" width="30" height="46" rx="15" fill="url(#dcWindow)"/>
        <circle cx="831" cy="612" r="28" fill="url(#dcGlow)" opacity="0.5"/>
        <rect x="840" y="736" width="22" height="32" rx="11" fill="#ffb6d6" opacity="0.8"/>

        <rect x="630" y="512" width="180" height="272" rx="26" fill="url(#dcWall)"/>
        <path d="M 626 520 Q 720 500 814 520 L 814 536 Q 720 516 626 536 Z" fill="url(#dcGold)" opacity="0.72"/>

        <rect x="668" y="388" width="104" height="182" rx="24" fill="url(#dcWall)"/>
        <path d="M 650 402 Q 688 368 720 282 Q 752 368 790 402 Z" fill="url(#dcRoof)"/>
        <path d="M 650 402 Q 720 376 790 402 L 786 414 Q 720 390 654 414 Z" fill="url(#dcGold)" opacity="0.8"/>
        <circle cx="720" cy="274" r="11" fill="url(#dcGold)"/>
        <path d="M 720 270 Q 746 264 758 280 Q 740 286 720 284 Z" fill="#ff9ec4"/>
        <circle cx="720" cy="348" r="42" fill="url(#dcHalo)" opacity="0.5"/>

        <rect x="698" y="438" width="44" height="64" rx="22" fill="url(#dcWindow)"/>
        <path d="M 720 440 V 500 M 700 464 H 740" stroke="#fff6dd" stroke-width="4" opacity="0.7"/>

        <rect x="692" y="572" width="56" height="72" rx="28" fill="url(#dcWindow)"/>
        <path d="M 720 574 V 642 M 694 604 H 746" stroke="#fff6dd" stroke-width="4" opacity="0.65"/>
        <circle cx="720" cy="606" r="48" fill="url(#dcGlow)" opacity="0.48"/>

        <path d="M 686 784 L 686 740 Q 686 708 720 704 Q 754 708 754 740 L 754 784 Z" fill="#ffd3eb"/>
        <path d="M 686 784 L 686 740 Q 686 708 720 704 Q 754 708 754 740 L 754 784" fill="none" stroke="url(#dcGold)" stroke-width="6" stroke-linecap="round"/>
        <path d="M 720 744 C 712 736 704 742 706 750 C 708 758 720 766 720 766 C 720 766 732 758 734 750 C 736 742 728 736 720 744 Z" fill="url(#dcGold)" opacity="0.85"/>

        <circle cx="646" cy="576" r="16" fill="url(#dcWindow)" opacity="0.9"/>
        <circle cx="794" cy="576" r="16" fill="url(#dcWindow)" opacity="0.9"/>
        <circle cx="646" cy="576" r="28" fill="url(#dcGlow)" opacity="0.4"/>
        <circle cx="794" cy="576" r="28" fill="url(#dcGlow)" opacity="0.4"/>
      </g>
    </g>

    <g class="cloud-bank">
      <g transform="translate(720 812)">
        <ellipse cx="-440" cy="8" rx="195" ry="55" fill="url(#dcCloud)" opacity="0.9"/>
        <ellipse cx="-235" cy="26" rx="180" ry="54" fill="url(#dcCloudBlue)" opacity="0.82"/>
        <ellipse cx="-40" cy="10" rx="210" ry="62" fill="url(#dcCloud)" opacity="0.92"/>
        <ellipse cx="160" cy="26" rx="185" ry="56" fill="url(#dcCloudBlue)" opacity="0.84"/>
        <ellipse cx="370" cy="12" rx="190" ry="54" fill="url(#dcCloud)" opacity="0.9"/>
        <ellipse cx="-330" cy="48" rx="230" ry="46" fill="url(#dcCloud)" opacity="0.8"/>
        <ellipse cx="310" cy="46" rx="240" ry="48" fill="url(#dcCloudBlue)" opacity="0.76"/>
        <ellipse cx="0" cy="58" rx="420" ry="56" fill="#fff4fb" opacity="0.72"/>
      </g>
    </g>
    <g class="cloud-a">
      <g transform="translate(175 688)">
        <ellipse cx="0" cy="0" rx="128" ry="42" fill="url(#dcCloud)" opacity="0.92"/>
        <ellipse cx="-76" cy="14" rx="68" ry="27" fill="url(#dcCloud)" opacity="0.86"/>
        <ellipse cx="78" cy="15" rx="72" ry="28" fill="url(#dcCloudBlue)" opacity="0.8"/>
        <ellipse cx="0" cy="24" rx="150" ry="34" fill="url(#dcCloud)" opacity="0.8"/>
      </g>
    </g>
    <g class="cloud-b">
      <g transform="translate(1265 676)">
        <ellipse cx="0" cy="0" rx="132" ry="43" fill="url(#dcCloud)" opacity="0.92"/>
        <ellipse cx="-80" cy="15" rx="70" ry="28" fill="url(#dcCloudBlue)" opacity="0.82"/>
        <ellipse cx="76" cy="13" rx="66" ry="26" fill="url(#dcCloud)" opacity="0.86"/>
        <ellipse cx="0" cy="24" rx="155" ry="35" fill="url(#dcCloud)" opacity="0.8"/>
      </g>
    </g>

    <g class="castle-sparkles" fill="#fff7d8">
      <path d="M0 -12 Q 2.5 -2.5 12 0 Q 2.5 2.5 0 12 Q -2.5 2.5 -12 0 Q -2.5 -2.5 0 -12 Z" transform="translate(360 280)"/>
      <path d="M0 -10 Q 2 -2 10 0 Q 2 2 0 10 Q -2 2 -10 0 Q -2 -2 0 -10 Z" transform="translate(520 200)" fill="#ffd6ec"/>
      <path d="M0 -11 Q 2.3 -2.3 11 0 Q 2.3 2.3 0 11 Q -2.3 2.3 -11 0 Q -2.3 -2.3 0 -11 Z" transform="translate(930 190)"/>
      <path d="M0 -10 Q 2 -2 10 0 Q 2 2 0 10 Q -2 2 -10 0 Q -2 -2 0 -10 Z" transform="translate(1110 320)" fill="#ffd6ec"/>
      <path d="M0 -9 Q 1.8 -1.8 9 0 Q 1.8 1.8 0 9 Q -1.8 1.8 -9 0 Q -1.8 -1.8 0 -9 Z" transform="translate(250 500)"/>
      <path d="M0 -9 Q 1.8 -1.8 9 0 Q 1.8 1.8 0 9 Q -1.8 1.8 -9 0 Q -1.8 -1.8 0 -9 Z" transform="translate(1210 500)" fill="#ffe1f2"/>
      <path d="M0 -10 Q 2 -2 10 0 Q 2 2 0 10 Q -2 2 -10 0 Q -2 -2 0 -10 Z" transform="translate(650 180)"/>
      <path d="M0 -8 Q 1.6 -1.6 8 0 Q 1.6 1.6 0 8 Q -1.6 1.6 -8 0 Q -1.6 -1.6 0 -8 Z" transform="translate(800 150)" fill="#ffd6ec"/>
      <path d="M0 -9 Q 1.8 -1.8 9 0 Q 1.8 1.8 0 9 Q -1.8 1.8 -9 0 Q -1.8 -1.8 0 -9 Z" transform="translate(420 610)"/>
      <path d="M0 -10 Q 2 -2 10 0 Q 2 2 0 10 Q -2 2 -10 0 Q -2 -2 0 -10 Z" transform="translate(1030 610)" fill="#d9ecff"/>
    </g>
  </svg>`;
  document.body.prepend(scene);
})();

function daysLeft(dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const date = new Date(dateStr + "T00:00:00");
  return Math.round((date - today) / 86400000);
}

function makeChip(kind, dateStr) {
  const chip = document.createElement("span");
  chip.className = "chip";
  const left = daysLeft(dateStr);
  if (left < 0) {
    chip.classList.add("urgent");
    chip.textContent = kind + "เลยกำหนดแล้ว";
  } else if (left <= 3) {
    chip.classList.add("urgent");
    chip.textContent = left === 0 ? kind + "วันนี้!" : kind + "อีก " + left + " วัน!";
  } else {
    chip.textContent = kind + " " + dateStr;
  }
  return chip;
}

async function api(url, options = {}) {
  const init = { cache: "no-store", ...options };
  if (init.body !== undefined && typeof init.body !== "string") {
    init.headers = { "Content-Type": "application/json", ...(init.headers || {}) };
    init.body = JSON.stringify(init.body);
  }
  const response = await fetch(url, init);
  if (!response.ok) {
    let message = "API error " + response.status;
    try {
      const data = await response.clone().json();
      if (data?.error) message = data.error;
    } catch {
      // ใช้ข้อความเริ่มต้นด้านบน
    }
    throw new Error(message);
  }
  if (response.status === 204) return null;
  return response.json();
}

// ---------- แจ้งเตือนผ่านโทรศัพท์เมื่อใกล้ถึงกำหนดส่งงานหรือวันสอบ ----------

const StudyNotify = (() => {
  const SETTING_KEY = "studymate_notify_enabled";
  const NOTIFY_CACHE = "studymate-notify-state";
  const REMIND_DAYS = 3;
  const PERIODIC_TAG = "studymate-due-reminders";
  let registration = null;
  let currentHomeworks = [];
  let queue = Promise.resolve();
  let refreshAt = 0;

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

  function supported() {
    return "Notification" in window && "serviceWorker" in navigator;
  }

  function settingEnabled() {
    try {
      return localStorage.getItem(SETTING_KEY) !== "false";
    } catch {
      return true;
    }
  }

  function isEnabled() {
    return supported() && Notification.permission === "granted" && settingEnabled();
  }

  function setSetting(value) {
    try {
      localStorage.setItem(SETTING_KEY, value ? "true" : "false");
    } catch {
      // เก็บค่าไม่ได้ก็ยังใช้การแจ้งเตือนได้ชั่วคราว
    }
  }

  function stateUrl() {
    return new URL("./__studymate-notify-state", location.href).href;
  }

  async function readState() {
    try {
      if (!("caches" in window)) {
        const raw = localStorage.getItem("studymate_notify_state");
        const data = raw ? JSON.parse(raw) : {};
        return data && typeof data === "object" ? data : {};
      }
      const cache = await caches.open(NOTIFY_CACHE);
      const response = await cache.match(stateUrl());
      if (!response) return {};
      const data = await response.json();
      return data && typeof data === "object" ? data : {};
    } catch {
      return {};
    }
  }

  async function writeState(state) {
    try {
      if ("caches" in window) {
        const cache = await caches.open(NOTIFY_CACHE);
        await cache.put(
          stateUrl(),
          new Response(JSON.stringify(state), { headers: { "Content-Type": "application/json" } })
        );
      } else {
        localStorage.setItem("studymate_notify_state", JSON.stringify(state));
      }
    } catch {
      // ถ้าเก็บสถานะไม่ได้ ระบบจะเตือนซ้ำได้แต่ไม่พัง
    }
  }

  function buildReminders(homeworks) {
    const reminders = [];
    const list = Array.isArray(homeworks) ? homeworks : [];
    list.forEach((item) => {
      if (!item || typeof item !== "object") return;
      const titleText = String(item.title || "การบ้าน").trim() || "การบ้าน";
      const fields = [
        { kind: "due", label: "ส่งงาน", date: typeof item.due === "string" ? item.due.trim() : "" },
        { kind: "exam", label: "สอบ", date: typeof item.exam === "string" ? item.exam.trim() : "" },
      ];
      fields.forEach(({ kind, label, date }) => {
        if (!date) return;
        const left = daysUntil(date);
        if (!Number.isFinite(left) || left < 0 || left > REMIND_DAYS) return;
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

  async function getRegistration() {
    if (registration) return registration;
    if (!("serviceWorker" in navigator)) return null;
    try {
      const readyPromise = navigator.serviceWorker.ready;
      const timeout = new Promise((resolve) => setTimeout(() => resolve(null), 5000));
      const reg = await Promise.race([readyPromise, timeout]);
      if (reg) registration = reg;
      return reg;
    } catch {
      return null;
    }
  }

  async function show(title, options) {
    const reg = await getRegistration();
    if (reg && typeof reg.showNotification === "function") {
      await reg.showNotification(title, options);
      return;
    }
    if ("Notification" in window && Notification.permission === "granted") {
      const notification = new Notification(title, options);
      notification.onclick = () => {
        window.focus();
        notification.close();
      };
      return;
    }
    throw new Error("notification unavailable");
  }

  function deviceHint() {
    const ua = navigator.userAgent || "";
    const isIos = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const standalone =
      (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      navigator.standalone === true;
    if (isIos && !standalone) {
      return "บน iPhone/iPad ให้กดแชร์ → เพิ่มไปที่หน้าจอโฮม แล้วเปิดแอปจากไอคอนเพื่อรับแจ้งเตือน";
    }
    return "";
  }

  function updateUI(homeworks) {
    const panel = document.getElementById("notify-panel");
    if (!panel) return;
    const status = document.getElementById("notify-status");
    const button = document.getElementById("notify-enable");
    const testButton = document.getElementById("notify-test");
    const hint = document.getElementById("notify-hint");
    if (!status || !button) return;
    const canNotify = supported();
    let hintText = deviceHint();

    if (!canNotify) {
      status.textContent = "อุปกรณ์หรือเบราว์เซอร์นี้ยังไม่รองรับการแจ้งเตือนจากเว็บ";
      button.hidden = true;
      if (testButton) testButton.hidden = true;
    } else if (Notification.permission === "denied") {
      status.textContent = "การแจ้งเตือนถูกปิดอยู่ในเบราว์เซอร์";
      button.hidden = true;
      if (testButton) testButton.hidden = true;
      hintText = "เปิดสิทธิ์การแจ้งเตือนของ StudyMate ในตั้งค่าโทรศัพท์หรือเบราว์เซอร์ แล้วกลับมาเปิดหน้านี้ใหม่";
    } else if (Notification.permission === "granted" && settingEnabled()) {
      const count = buildReminders(homeworks).length;
      status.textContent = "เปิดแจ้งเตือนผ่านโทรศัพท์แล้ว ระบบจะเตือนล่วงหน้า 3 วันทุกวันจนถึงวันส่งงานหรือวันสอบ";
      button.hidden = false;
      button.textContent = "ปิดแจ้งเตือน";
      button.classList.add("is-on");
      button.setAttribute("aria-pressed", "true");
      if (testButton) testButton.hidden = false;
      const upcoming = count > 0
        ? `ตอนนี้มี ${count} รายการที่ต้องเตือนภายใน 3 วัน`
        : "ยังไม่มีงานหรือวันสอบที่ใกล้ถึงกำหนดภายใน 3 วัน";
      hintText = [upcoming, hintText].filter(Boolean).join(" · ");
    } else {
      status.textContent = "เปิดแจ้งเตือนเพื่อให้ระบบเตือนล่วงหน้า 3 วัน ทุกวันจนถึงวันส่งงานหรือวันสอบ";
      button.hidden = false;
      button.textContent = "เปิดแจ้งเตือน";
      button.classList.remove("is-on");
      button.setAttribute("aria-pressed", "false");
      if (testButton) testButton.hidden = true;
    }

    if (hint) {
      hint.hidden = !hintText;
      hint.textContent = hintText;
    }
  }

  async function registerPeriodic() {
    const reg = await getRegistration();
    if (!reg || !("periodicSync" in reg)) return false;
    try {
      if (navigator.permissions && navigator.permissions.query) {
        try {
          const status = await navigator.permissions.query({ name: "periodic-background-sync" });
          if (status && status.state === "denied") return false;
        } catch {
          // บางเบราว์เซอร์ไม่รองรับการตรวจ permission นี้
        }
      }
      await reg.periodicSync.register(PERIODIC_TAG, { minInterval: 6 * 60 * 60 * 1000 });
      return true;
    } catch {
      return false;
    }
  }

  async function unregisterPeriodic() {
    const reg = await getRegistration();
    if (!reg || !("periodicSync" in reg)) return;
    try {
      await reg.periodicSync.unregister(PERIODIC_TAG);
    } catch {
      // ไม่มี registration ก็ไม่เป็นไร
    }
  }

  async function runSchedule(homeworks) {
    updateUI(homeworks);
    if (!isEnabled()) return [];
    const today = localDateStr();
    const reminders = buildReminders(homeworks);
    if (!reminders.length) return [];
    const state = await readState();
    const delivered = [];
    const iconUrl = new URL("./icons/icon-192.png", location.href).href;
    const targetUrl = new URL("./home.html", location.href).href;
    for (const reminder of reminders) {
      if (state[reminder.key] === today) continue;
      try {
        await show(reminder.title, {
          body: reminder.body,
          icon: iconUrl,
          badge: iconUrl,
          tag: reminder.tag,
          renotify: true,
          vibrate: reminder.urgent ? [220, 100, 220, 100, 220] : [180, 90, 180],
          data: { url: targetUrl },
        });
        state[reminder.key] = today;
        delivered.push(reminder);
      } catch {
        // ถ้าส่งไม่ได้ будетลองใหม่ครั้งถัดไป
      }
    }
    if (delivered.length) {
      const pruned = {};
      Object.keys(state).forEach((key) => {
        if (state[key] === today) pruned[key] = state[key];
      });
      await writeState(pruned);
    }
    return delivered;
  }

  function schedule(homeworks) {
    if (Array.isArray(homeworks)) currentHomeworks = homeworks;
    queue = queue.then(() => runSchedule(currentHomeworks)).catch(() => {});
    return queue;
  }

  function setHomeworks(homeworks) {
    currentHomeworks = Array.isArray(homeworks) ? homeworks : [];
    return schedule(currentHomeworks);
  }

  async function refreshFromServer(force = false) {
    if (!isEnabled()) {
      updateUI(currentHomeworks);
      return [];
    }
    const now = Date.now();
    if (!force && now - refreshAt < 10 * 60 * 1000 && currentHomeworks.length) {
      return schedule(currentHomeworks);
    }
    refreshAt = now;
    try {
      const items = await api("/api/homeworks");
      currentHomeworks = Array.isArray(items) ? items : [];
      return schedule(currentHomeworks);
    } catch {
      updateUI(currentHomeworks);
      return [];
    }
  }

  async function toggleEnabled() {
    if (!supported()) {
      updateUI(currentHomeworks);
      return;
    }
    if (Notification.permission === "granted" && settingEnabled()) {
      setSetting(false);
      await unregisterPeriodic();
      updateUI(currentHomeworks);
      return;
    }
    if (Notification.permission === "denied") {
      updateUI(currentHomeworks);
      return;
    }
    let permission = Notification.permission;
    try {
      permission = await Notification.requestPermission();
    } catch {
      permission = Notification.permission;
    }
    if (permission === "granted") {
      setSetting(true);
      await registerPeriodic();
      await schedule(currentHomeworks);
    }
    updateUI(currentHomeworks);
  }

  async function sendTest() {
    if (!isEnabled()) return false;
    const iconUrl = new URL("./icons/icon-192.png", location.href).href;
    try {
      await show("🔔 ทดสอบแจ้งเตือน StudyMate", {
        body: "ระบบแจ้งเตือนผ่านโทรศัพท์พร้อมทำงานแล้ว จะเตือนงานและวันสอบล่วงหน้า 3 วันทุกวันนะ",
        icon: iconUrl,
        badge: iconUrl,
        tag: "studymate-test",
        renotify: true,
        vibrate: [180, 90, 180],
        data: { url: new URL("./home.html", location.href).href },
      });
      return true;
    } catch {
      return false;
    }
  }

  function init() {
    updateUI(currentHomeworks);
    const button = document.getElementById("notify-enable");
    if (button) button.addEventListener("click", toggleEnabled);
    const testButton = document.getElementById("notify-test");
    if (testButton) {
      testButton.addEventListener("click", async () => {
        const ok = await sendTest();
        const hint = document.getElementById("notify-hint");
        if (hint) {
          hint.hidden = false;
          hint.textContent = ok
            ? "ส่งการทดสอบแจ้งเตือนแล้ว ลองดูบนโทรศัพท์หรือคอมพิวเตอร์ของคุณ"
            : "ส่งแจ้งเตือนไม่สำเร็จ ลองเปิดสิทธิ์การแจ้งเตือนอีกครั้ง";
        }
        if (ok) setTimeout(() => updateUI(currentHomeworks), 5000);
      });
    }
    if (isEnabled()) {
      registerPeriodic();
      if (!document.getElementById("add-form")) refreshFromServer(true);
    }
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState !== "visible" || !isEnabled()) return;
      if (document.getElementById("add-form")) schedule(currentHomeworks);
      else refreshFromServer();
    });
    setInterval(() => {
      if (document.visibilityState !== "visible" || !isEnabled()) return;
      if (document.getElementById("add-form")) schedule(currentHomeworks);
      else refreshFromServer();
    }, 30 * 60 * 1000);
  }

  return { init, setHomeworks, schedule, refreshFromServer, isEnabled, buildReminders };
})();

StudyNotify.init();

function hashText(text) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function makeRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value += 0x6d2b79f5;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickFrom(list, rand) {
  return list[Math.floor(rand() * list.length)];
}

function fourPointStar(cx, cy, r) {
  const k = Math.round(r * 0.24 * 10) / 10;
  return `<path d="M${cx} ${cy - r} Q${cx + k} ${cy - k} ${cx + r} ${cy} Q${cx + k} ${cy + k} ${cx} ${cy + r} Q${cx - k} ${cy + k} ${cx - r} ${cy} Q${cx - k} ${cy - k} ${cx} ${cy - r} Z"/>`;
}

const MALE_THEME_PALETTES = [
  { bg: ["#050816", "#0d1b3e", "#040814"], glow: ["#22d3ee", "#8b5cf6", "#ff3d9a"], dark: "#060b1c" },
  { bg: ["#0a0a0f", "#2a1118", "#08070b"], glow: ["#ff5a1f", "#ffc247", "#ff2e63"], dark: "#100a0d" },
  { bg: ["#06131c", "#0f2d3c", "#041018"], glow: ["#3df2c8", "#38bdf8", "#a7f3d0"], dark: "#06131c" },
  { bg: ["#0c0a1d", "#241748", "#090615"], glow: ["#a78bfa", "#f472b6", "#60a5fa"], dark: "#0a0718" },
  { bg: ["#0b1220", "#22304a", "#070c14"], glow: ["#60a5fa", "#22d3ee", "#fbbf24"], dark: "#0a111e" },
  { bg: ["#12061a", "#2c1142", "#080310"], glow: ["#ff4ecd", "#22d3ee", "#a855f7"], dark: "#110718" },
  { bg: ["#0f1a12", "#173b2e", "#06110b"], glow: ["#34d399", "#a3e635", "#facc15"], dark: "#0a140d" },
  { bg: ["#14100c", "#42281a", "#0d0906"], glow: ["#f59e0b", "#fb7185", "#fde68a"], dark: "#130d09" },
];

function buildMaleTheme(rand) {
  const palette = pickFrom(MALE_THEME_PALETTES, rand);
  const style = Math.floor(rand() * 4);
  const [a1, a2, a3] = palette.glow;
  const parts = [];
  parts.push(`<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">`);
  parts.push(`<defs>
    <linearGradient id="ut-m-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${palette.bg[0]}"/>
      <stop offset="0.55" stop-color="${palette.bg[1]}"/>
      <stop offset="1" stop-color="${palette.bg[2]}"/>
    </linearGradient>
    <radialGradient id="ut-m-vig" cx="50%" cy="46%" r="78%">
      <stop offset="0.42" stop-color="#000000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000000" stop-opacity="0.58"/>
    </radialGradient>
    <filter id="ut-m-blur" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="72"/>
    </filter>
  </defs>`);
  parts.push(`<rect width="1440" height="900" fill="url(#ut-m-bg)"/>`);
  let glows = `<g filter="url(#ut-m-blur)">`;
  for (let i = 0; i < 6; i++) {
    glows += `<circle cx="${Math.round(rand() * 1440)}" cy="${Math.round(rand() * 900)}" r="${Math.round(170 + rand() * 240)}" fill="${pickFrom(palette.glow, rand)}" opacity="${(0.1 + rand() * 0.1).toFixed(2)}"/>`;
  }
  glows += `</g>`;
  parts.push(glows);

  let stars = "";
  for (let i = 0; i < 80; i++) {
    const x = Math.round(rand() * 1440);
    const y = Math.round(rand() * 900);
    const r = 0.7 + rand() * 2.1;
    const color = rand() < 0.25 ? pickFrom(palette.glow, rand) : "#ffffff";
    stars += `<circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" fill="${color}" opacity="${(0.25 + rand() * 0.65).toFixed(2)}"/>`;
  }
  for (let i = 0; i < 10; i++) {
    const x = Math.round(80 + rand() * 1280);
    const y = Math.round(40 + rand() * 520);
    const r = 7 + rand() * 12;
    stars += `<g fill="${pickFrom(palette.glow, rand)}" opacity="${(0.5 + rand() * 0.4).toFixed(2)}">${fourPointStar(x, y, Math.round(r * 10) / 10)}</g>`;
  }
  parts.push(stars);

  if (style === 0) {
    const horizon = Math.round(580 + rand() * 100);
    let grid = `<g stroke="${a1}" stroke-opacity="0.18" stroke-width="1.4">`;
    for (let i = 0; i <= 22; i++) {
      grid += `<line x1="720" y1="${horizon}" x2="${-360 + i * 80}" y2="900"/>`;
    }
    for (let i = 1; i <= 10; i++) {
      const y = Math.round(horizon + Math.pow(i / 10, 1.9) * (900 - horizon));
      grid += `<line x1="0" y1="${y}" x2="1440" y2="${y}"/>`;
    }
    grid += `</g>`;
    parts.push(grid);
    parts.push(`<rect x="0" y="${horizon - 1}" width="1440" height="2" fill="${a1}" opacity="0.55"/>`);
    let buildings = `<g>`;
    let x = -30;
    while (x < 1470) {
      const w = 42 + rand() * 86;
      const h = 90 + rand() * 290;
      const top = horizon - h;
      const fill = rand() < 0.5 ? palette.dark : palette.bg[2];
      buildings += `<rect x="${Math.round(x)}" y="${Math.round(top)}" width="${Math.round(w)}" height="${Math.round(h)}" fill="${fill}" opacity="0.94"/>`;
      if (rand() < 0.6) {
        buildings += `<rect x="${Math.round(x)}" y="${Math.round(top)}" width="${Math.round(w)}" height="2" fill="${a2}" opacity="0.75"/>`;
      }
      const cols = Math.max(1, Math.floor(w / 20));
      const rows = Math.floor(h / 26);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (rand() < 0.42) {
            const wx = Math.round(x + 8 + c * ((w - 12) / cols));
            const wy = Math.round(top + 12 + r * 24);
            const ww = Math.max(3, Math.round((w - 12) / cols - 7));
            buildings += `<rect x="${wx}" y="${wy}" width="${ww}" height="9" rx="1.5" fill="${rand() < 0.7 ? a1 : a3}" opacity="${(0.35 + rand() * 0.5).toFixed(2)}"/>`;
          }
        }
      }
      x += w + 4 + rand() * 20;
    }
    buildings += `</g>`;
    parts.push(buildings);
  } else if (style === 1) {
    const px = Math.round(rand() < 0.5 ? 180 + rand() * 220 : 1040 + rand() * 220);
    const py = Math.round(140 + rand() * 220);
    const pr = Math.round(95 + rand() * 95);
    parts.push(`<g>
      <circle cx="${px}" cy="${py}" r="${Math.round(pr * 1.55)}" fill="${a2}" opacity="0.12"/>
      <circle cx="${px}" cy="${py}" r="${pr}" fill="${palette.bg[1]}" stroke="${a2}" stroke-width="2" stroke-opacity="0.55"/>
      <ellipse cx="${px}" cy="${py}" rx="${Math.round(pr * 1.75)}" ry="${Math.round(pr * 0.44)}" fill="none" stroke="${a1}" stroke-width="6" opacity="0.5" transform="rotate(-18 ${px} ${py})"/>
      <ellipse cx="${Math.round(px - pr * 0.3)}" cy="${Math.round(py - pr * 0.25)}" rx="${Math.round(pr * 0.3)}" ry="${Math.round(pr * 0.18)}" fill="${a3}" opacity="0.28"/>
    </g>`);
    for (let i = 0; i < 3; i++) {
      const mx = Math.round(rand() * 1440);
      const my = Math.round(rand() * 900);
      const mr = Math.round(12 + rand() * 26);
      parts.push(`<circle cx="${mx}" cy="${my}" r="${mr}" fill="${pickFrom(palette.glow, rand)}" opacity="0.3"/>`);
    }
    let cx = 80 + rand() * 360;
    let cy = 60 + rand() * 280;
    let d = `M${Math.round(cx)} ${Math.round(cy)}`;
    for (let i = 0; i < 6; i++) {
      cx += 60 + rand() * 90;
      cy += (rand() - 0.5) * 150;
      if (cx > 1380 || cy < 20 || cy > 880) break;
      d += ` L${Math.round(cx)} ${Math.round(cy)}`;
    }
    parts.push(`<path d="${d}" fill="none" stroke="${a1}" stroke-width="1.8" opacity="0.55"/>`);
  } else if (style === 2) {
    for (let i = 0; i < 3; i++) {
      const y = 80 + i * 90 + Math.round(rand() * 40);
      parts.push(`<path d="M-120 ${y} C 240 ${Math.round(y - 120 + rand() * 120)}, 520 ${y + 100}, 820 ${y - 60}, S 1240 ${y + 90}, 1560 ${y - 30}" fill="none" stroke="${pickFrom(palette.glow, rand)}" stroke-width="${Math.round(28 + rand() * 26)}" stroke-linecap="round" opacity="${(0.12 + rand() * 0.14).toFixed(2)}"/>`);
    }
    const mx = Math.round(1020 + rand() * 260);
    const my = Math.round(130 + rand() * 130);
    const mr = Math.round(46 + rand() * 30);
    parts.push(`<circle cx="${mx}" cy="${my}" r="${Math.round(mr * 1.7)}" fill="${a1}" opacity="0.12"/><circle cx="${mx}" cy="${my}" r="${mr}" fill="#f8fafc" opacity="0.82"/>`);
    const layers = [
      { base: 590, peak: 150, fill: palette.bg[1], opacity: 0.9 },
      { base: 690, peak: 190, fill: palette.bg[2], opacity: 0.96 },
      { base: 790, peak: 150, fill: palette.dark, opacity: 1 },
    ];
    layers.forEach((layer, idx) => {
      const points = [];
      for (let x = -160; x <= 1600; x += 150 + idx * 30) {
        points.push(`${x},${Math.round(layer.base - rand() * layer.peak)}`);
      }
      parts.push(`<polygon points="-160,900 ${points.join(" ")} 1600,900" fill="${layer.fill}" opacity="${layer.opacity}"/>`);
      parts.push(`<polyline points="${points.join(" ")}" fill="none" stroke="${pickFrom(palette.glow, rand)}" stroke-width="2" opacity="0.35"/>`);
    });
  } else {
    for (let i = 0; i < 9; i++) {
      const x = Math.round(-200 + rand() * 1600);
      const w = Math.round(30 + rand() * 120);
      parts.push(`<polygon points="${x},900 ${x + w},900 ${x + w + 360},0 ${x + 360},0" fill="${pickFrom(palette.glow, rand)}" opacity="${(0.05 + rand() * 0.11).toFixed(2)}"/>`);
    }
    for (let i = 0; i < 7; i++) {
      const hx = 90 + rand() * 1260;
      const hy = 80 + rand() * 740;
      const hr = 36 + rand() * 80;
      const pts = [];
      for (let k = 0; k < 6; k++) {
        const ang = (Math.PI / 3) * k + Math.PI / 6;
        pts.push(`${Math.round(hx + Math.cos(ang) * hr)},${Math.round(hy + Math.sin(ang) * hr)}`);
      }
      parts.push(`<polygon points="${pts.join(" ")}" fill="none" stroke="${pickFrom(palette.glow, rand)}" stroke-width="2" opacity="${(0.22 + rand() * 0.38).toFixed(2)}"/>`);
    }
    let circuit = `<g fill="none" stroke="${a1}" stroke-width="2" opacity="0.34">`;
    for (let i = 0; i < 6; i++) {
      let x = Math.round(rand() < 0.5 ? rand() * 180 : 1260 + rand() * 180);
      let y = Math.round(rand() * 900);
      const dir = x < 720 ? 1 : -1;
      let d = `M${x} ${y}`;
      for (let s = 0; s < 4; s++) {
        x += dir * (60 + rand() * 120);
        d += ` L${Math.round(x)} ${y}`;
        y += (rand() - 0.5) * 160;
        d += ` L${Math.round(x)} ${Math.round(y)}`;
      }
      circuit += `<path d="${d}"/><circle cx="${Math.round(x)}" cy="${Math.round(y)}" r="4" fill="${a2}" stroke="none"/>`;
    }
    circuit += `</g>`;
    parts.push(circuit);
  }

  for (let i = 0; i < 5; i++) {
    const x = Math.round(rand() * 1440);
    const y = Math.round(rand() * 900);
    const len = Math.round(80 + rand() * 160);
    parts.push(`<line x1="${x}" y1="${y}" x2="${x + len}" y2="${y - Math.round(len * 0.45)}" stroke="${pickFrom(palette.glow, rand)}" stroke-width="2" stroke-linecap="round" opacity="0.22"/>`);
  }
  parts.push(`<rect width="1440" height="900" fill="url(#ut-m-vig)"/>`);
  parts.push(`</svg>`);
  return { svg: parts.join(""), palette };
}

const FEMALE_THEME_PALETTES = [
  { bg: ["#ffe3f2", "#fff5fc", "#e7f2ff"], decor: ["#ff8fb5", "#ffd166", "#9bdcff", "#c3b0ff"], eyes: ["#5b3a63", "#3d5a80", "#7a4a5e"] },
  { bg: ["#e7fbf2", "#f5fffb", "#fff1e3"], decor: ["#6fd4a8", "#ffb3c7", "#ffd98a", "#a8d8ff"], eyes: ["#3d6b57", "#5b3a63", "#4a6080"] },
  { bg: ["#e9f0ff", "#f7f9ff", "#ffeaf6"], decor: ["#8fb5ff", "#ffa8d2", "#ffe08a", "#c8b6ff"], eyes: ["#3d4f80", "#5b3a63", "#4a6b57"] },
  { bg: ["#fff3d9", "#fffaf0", "#ffe8f2"], decor: ["#ffb85c", "#ff8fb5", "#ffd166", "#a8dcff"], eyes: ["#6b4a2a", "#5b3a63", "#7a4a5e"] },
  { bg: ["#f1e4ff", "#fbf5ff", "#ffe9f6"], decor: ["#b99cff", "#ff9ec4", "#9bd9ff", "#ffd98a"], eyes: ["#5b3a8a", "#5b3a63", "#3d5a80"] },
  { bg: ["#e4f8ff", "#f4fdff", "#fff0f7"], decor: ["#63cfe8", "#ffa8cf", "#ffe08a", "#b8b0ff"], eyes: ["#2f6b7a", "#5b3a63", "#4a6080"] },
  { bg: ["#ffe9e3", "#fff6f1", "#ffe9f8"], decor: ["#ff8f7a", "#ffb8d0", "#ffd98a", "#c8b6ff"], eyes: ["#7a4a3a", "#5b3a63", "#3d5a80"] },
  { bg: ["#eefbe4", "#f9fff4", "#fff0ea"], decor: ["#8fd97a", "#ffb3c7", "#ffe08a", "#9bd9ff"], eyes: ["#4a6b3a", "#5b3a63", "#7a4a5e"] },
];

const FEMALE_CAT_FURS = [
  ["#fff4e6", "#f7bcd4"],
  ["#ffe0c2", "#e8a66b"],
  ["#eee2ff", "#b99cff"],
  ["#d6f0ff", "#8fc9f5"],
  ["#fffdfb", "#f2c4dd"],
  ["#ffe6b8", "#f0b35e"],
  ["#dff7e8", "#8ed9b2"],
  ["#f7d6e8", "#d68ab6"],
];

function heartShape(x, y, scale, rot, color, opacity) {
  return `<path d="M0 8 C-6 0 -18 2 -16 12 C-14 22 0 30 0 30 C0 30 14 22 16 12 C18 2 6 0 0 8 Z" transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})" fill="${color}" opacity="${opacity}"/>`;
}

function pawPrint(x, y, rot, scale, color, opacity) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})" fill="${color}" opacity="${opacity}"><ellipse cx="0" cy="4" rx="8" ry="6"/><circle cx="-8" cy="-5" r="3"/><circle cx="-3" cy="-9" r="3"/><circle cx="3" cy="-9" r="3"/><circle cx="8" cy="-5" r="3"/></g>`;
}

function cuteCatMarkup(opts) {
  const { fur, patch, pattern, eye, eyeStyle, accessory, body, id, decor } = opts;
  const line = "#6b4566";
  let p = "";
  if (body) {
    p += `<path d="M48 108 Q86 94 78 58" fill="none" stroke="${fur}" stroke-width="16" stroke-linecap="round"/>`;
    p += `<ellipse cx="0" cy="94" rx="52" ry="46" fill="${fur}"/>`;
    if (pattern === "stripes") {
      p += `<path d="M-30 98 Q-20 84 -8 96 M8 96 Q20 84 30 98" fill="none" stroke="${patch}" stroke-width="7" stroke-linecap="round" opacity="0.9"/>`;
    } else if (pattern === "patch") {
      p += `<ellipse cx="26" cy="104" rx="24" ry="20" fill="${patch}" opacity="0.9"/>`;
    }
    p += `<ellipse cx="0" cy="106" rx="26" ry="30" fill="#fffaf8" opacity="0.92"/>`;
    p += `<ellipse cx="-30" cy="132" rx="17" ry="10" fill="${fur}" stroke="#ffffff" stroke-opacity="0.6" stroke-width="1.5"/>`;
    p += `<ellipse cx="30" cy="132" rx="17" ry="10" fill="${fur}" stroke="#ffffff" stroke-opacity="0.6" stroke-width="1.5"/>`;
  }
  p += `<path d="M-44 -26 L-38 -78 L-8 -44 Z" fill="${fur}"/>`;
  p += `<path d="M44 -26 L38 -78 L8 -44 Z" fill="${fur}"/>`;
  p += `<path d="M-37 -34 L-35 -64 L-17 -44 Z" fill="#ffb7cf"/>`;
  p += `<path d="M37 -34 L35 -64 L17 -44 Z" fill="#ffb7cf"/>`;
  p += `<ellipse cx="0" cy="0" rx="50" ry="44" fill="${fur}"/>`;
  const side = patchedSide(accessory, fur);
  if (pattern === "patch") {
    p += `<g clip-path="url(#${id})"><ellipse cx="${side * 27}" cy="-15" rx="33" ry="29" fill="${patch}" opacity="0.92"/></g>`;
  } else if (pattern === "stripes") {
    const stripes = `<path d="M-12 -37 L-8 -20 M0 -40 L0 -21 M12 -37 L8 -20 M-45 -8 L-32 -4 M-46 6 L-33 6 M45 -8 L32 -4 M46 6 L33 6" fill="none" stroke="${patch}" stroke-width="5" stroke-linecap="round" opacity="0.9"/>`;
    p += `<g clip-path="url(#${id})">${stripes}</g>`;
  }
  if (eyeStyle === 1) {
    p += `<path d="M-26 -1 Q-18 -11 -10 -1 M10 -1 Q18 -11 26 -1" fill="none" stroke="${eye}" stroke-width="3.6" stroke-linecap="round"/>`;
  } else if (eyeStyle === 2) {
    p += `<ellipse cx="-18" cy="-2" rx="6.5" ry="8" fill="${eye}"/><circle cx="-20" cy="-5" r="2" fill="#ffffff"/>`;
    p += `<path d="M10 -1 Q18 -11 26 -1" fill="none" stroke="${eye}" stroke-width="3.6" stroke-linecap="round"/>`;
  } else {
    p += `<ellipse cx="-18" cy="-2" rx="6.5" ry="8" fill="${eye}"/><circle cx="-20" cy="-5" r="2" fill="#ffffff"/>`;
    p += `<ellipse cx="18" cy="-2" rx="6.5" ry="8" fill="${eye}"/><circle cx="16" cy="-5" r="2" fill="#ffffff"/>`;
  }
  p += `<polygon points="0,11 -5,5 5,5" fill="#ff7fa8"/>`;
  p += `<path d="M0 11 Q-6 18 -11 13 M0 11 Q6 18 11 13" fill="none" stroke="${line}" stroke-width="1.8" stroke-linecap="round"/>`;
  p += `<g stroke="${line}" stroke-width="1.5" stroke-linecap="round" opacity="0.55"><path d="M-34 3 L-52 0 M-34 9 L-52 12 M34 3 L52 0 M34 9 L52 12"/></g>`;
  p += `<ellipse cx="-31" cy="10" rx="8" ry="4.5" fill="#ff9ec4" opacity="0.55"/><ellipse cx="31" cy="10" rx="8" ry="4.5" fill="#ff9ec4" opacity="0.55"/>`;
  if (!body) {
    p += `<ellipse cx="-22" cy="42" rx="14" ry="9" fill="${fur}"/><ellipse cx="22" cy="42" rx="14" ry="9" fill="${fur}"/>`;
    p += `<g stroke="${line}" stroke-width="1.2" opacity="0.35"><path d="M-27 42 L-27 47 M-22 42 L-22 48 M-17 42 L-17 47 M17 42 L17 47 M22 42 L22 48 M27 42 L27 47"/></g>`;
  }
  if (accessory === "bow") {
    p += `<g transform="translate(34 -56) rotate(18)"><ellipse cx="-10" cy="0" rx="12" ry="8" fill="${decor[0]}"/><ellipse cx="10" cy="0" rx="12" ry="8" fill="${decor[0]}"/><circle cx="0" cy="0" r="5" fill="${decor[1]}"/></g>`;
  } else if (accessory === "flower") {
    p += `<g transform="translate(-38 -52)"><circle cx="0" cy="-8" r="7" fill="${decor[1]}"/><circle cx="8" cy="0" r="7" fill="${decor[1]}"/><circle cx="0" cy="8" r="7" fill="${decor[1]}"/><circle cx="-8" cy="0" r="7" fill="${decor[1]}"/><circle cx="0" cy="0" r="6" fill="${decor[2]}"/></g>`;
  } else if (accessory === "star") {
    p += `<g transform="translate(38 -54)" fill="${decor[1]}">${fourPointStar(0, 0, 13)}</g>`;
  }
  return p;
}

function patchedSide(accessory, fur) {
  let value = 0;
  for (let i = 0; i < accessory.length + fur.length; i++) {
    value += (accessory.charCodeAt(i % accessory.length) + fur.charCodeAt(i % fur.length)) || 1;
  }
  return value % 2 === 0 ? 1 : -1;
}

function buildFemaleTheme(rand) {
  const palette = pickFrom(FEMALE_THEME_PALETTES, rand);
  const parts = [];
  let defs = `<defs>
    <linearGradient id="ut-f-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${palette.bg[0]}"/>
      <stop offset="0.5" stop-color="${palette.bg[1]}"/>
      <stop offset="1" stop-color="${palette.bg[2]}"/>
    </linearGradient>
    <radialGradient id="ut-f-glow" cx="50%" cy="42%" r="72%">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>`;
  parts.push(`<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">`);
  parts.push(`<rect width="1440" height="900" fill="url(#ut-f-bg)"/>`);
  parts.push(`<rect width="1440" height="900" fill="url(#ut-f-glow)"/>`);

  for (let i = 0; i < 5; i++) {
    const corner = rand() < 0.5;
    parts.push(`<circle cx="${corner ? Math.round(rand() * 340) : Math.round(1100 + rand() * 300)}" cy="${Math.round(rand() * 900)}" r="${Math.round(220 + rand() * 180)}" fill="${pickFrom(palette.decor, rand)}" opacity="0.12"/>`);
  }

  let clouds = `<g fill="#ffffff" opacity="0.55">`;
  for (let i = 0; i < 5; i++) {
    const cx = Math.round(rand() * 1440);
    const cy = Math.round(rand() < 0.5 ? 60 + rand() * 170 : 760 + rand() * 130);
    const s = 0.7 + rand() * 0.7;
    clouds += `<g transform="translate(${cx} ${cy}) scale(${s.toFixed(2)})"><ellipse cx="0" cy="0" rx="70" ry="24"/><ellipse cx="-44" cy="8" rx="42" ry="18"/><ellipse cx="46" cy="9" rx="48" ry="19"/></g>`;
  }
  clouds += `</g>`;
  parts.push(clouds);

  if (rand() < 0.6) {
    let bunting = `<g opacity="0.55">`;
    for (let i = 0; i < 9; i++) {
      const x = Math.round(140 + i * 140 + (rand() * 20 - 10));
      const y = Math.round(24 + Math.sin(i * 0.9) * 18);
      bunting += `<polygon points="${x},${y} ${x + 34},${y} ${x + 17},${y + 34}" fill="${palette.decor[i % palette.decor.length]}"/>`;
    }
    bunting += `</g>`;
    parts.push(bunting);
  }

  for (let i = 0; i < 18; i++) {
    parts.push(pawPrint(Math.round(rand() * 1440), Math.round(rand() * 900), Math.round(rand() * 360), (0.55 + rand() * 0.7).toFixed(2), pickFrom(palette.decor, rand), (0.16 + rand() * 0.14).toFixed(2)));
  }
  for (let i = 0; i < 16; i++) {
    const x = Math.round(rand() * 1440);
    const y = Math.round(rand() * 900);
    const color = pickFrom(palette.decor, rand);
    if (rand() < 0.5) {
      parts.push(heartShape(x, y, (0.45 + rand() * 0.55).toFixed(2), Math.round(rand() * 50 - 25), color, (0.35 + rand() * 0.35).toFixed(2)));
    } else {
      parts.push(`<g fill="${color}" opacity="${(0.4 + rand() * 0.4).toFixed(2)}">${fourPointStar(x, y, Math.round((6 + rand() * 10) * 10) / 10)}</g>`);
    }
  }

  const spots = [
    { x: 150, y: 748, s: 2.15, r: -4, body: true },
    { x: 1290, y: 766, s: 2.0, r: 5, body: true },
    { x: 128, y: 132, s: 1.35, r: -8, body: false },
    { x: 1312, y: 140, s: 1.45, r: 7, body: false },
    { x: 82, y: 462, s: 1.2, r: 5, body: false },
    { x: 1360, y: 476, s: 1.15, r: -6, body: false },
    { x: 500, y: 852, s: 1.1, r: 3, body: false },
    { x: 960, y: 858, s: 1.05, r: -3, body: false },
  ];
  for (let i = spots.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [spots[i], spots[j]] = [spots[j], spots[i]];
  }
  const furs = FEMALE_CAT_FURS.slice();
  for (let i = furs.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [furs[i], furs[j]] = [furs[j], furs[i]];
  }
  const count = 6 + (rand() < 0.5 ? 1 : 0);
  let cats = "";
  let clipDefs = "";
  for (let i = 0; i < count; i++) {
    const spot = spots[i];
    const [fur, patch] = furs[i % furs.length];
    const pattern = pickFrom(["plain", "patch", "stripes", "patch"], rand);
    const accessory = pickFrom(["none", "bow", "flower", "star", "bow"], rand);
    const eyeStyle = Math.floor(rand() * 3);
    const eye = pickFrom(palette.eyes, rand);
    const id = `ut-cat-${i}`;
    clipDefs += `<clipPath id="${id}"><ellipse cx="0" cy="0" rx="50" ry="44"/></clipPath>`;
    const x = spot.x + (rand() * 48 - 24);
    const y = spot.y + (rand() * 28 - 14);
    const scale = spot.s * (0.94 + rand() * 0.12);
    const rot = spot.r + (rand() * 12 - 6);
    const flip = rand() < 0.5 ? -1 : 1;
    cats += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${rot.toFixed(1)}) scale(${(scale * flip).toFixed(2)} ${scale.toFixed(2)})">${cuteCatMarkup({
      fur,
      patch,
      pattern,
      eye,
      eyeStyle,
      accessory,
      body: spot.body,
      id,
      decor: palette.decor,
    })}</g>`;
  }
  parts.push(defs + clipDefs + `</defs>`);
  parts.push(cats);
  parts.push(`</svg>`);
  return { svg: parts.join(""), palette };
}

const THEME_STYLE_VARS = [
  "--frame-bg",
  "--frame-bg-soft",
  "--frame-border",
  "--frame-input",
  "--frame-shadow",
  "--page-accent",
  "--active-bg",
  "--site-nav-bg",
  "--nav-link-bg",
  "--nav-link-color",
  "--panel-tint",
  "--chip-bg",
  "--break-bg",
  "--note-1",
  "--note-2",
  "--note-3",
  "--note-4",
  "--note-board-bg",
  "--note-board-border",
  "--note-ink",
  "--note-ink-soft",
  "--note-input-bg",
  "--note-input-ink",
  "--hero-bg",
  "--hero-border",
  "--hero-title",
];

function hexToRgb(hex) {
  const value = hex.replace("#", "");
  const full = value.length === 3 ? value.split("").map((c) => c + c).join("") : value;
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

function mixColor(a, b, amountA) {
  const ca = hexToRgb(a);
  const cb = hexToRgb(b);
  const mix = (x, y) => Math.round(x * amountA + y * (1 - amountA));
  const toHex = (n) => n.toString(16).padStart(2, "0");
  return "#" + toHex(mix(ca.r, cb.r)) + toHex(mix(ca.g, cb.g)) + toHex(mix(ca.b, cb.b));
}

function rgbaColor(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function applyThemeFrame(palette, gender, rand) {
  const vars = {};
  if (gender === "male") {
    const accentSource = pickFrom(palette.glow, rand);
    const secondSource = pickFrom(palette.glow, rand);
    const angle = 140 + Math.round(rand() * 80);
    const dark = palette.dark || palette.bg[2];
    const top = mixColor(accentSource, "#ffffff", 0.13 + rand() * 0.07);
    const bottom = mixColor(secondSource, "#ffffff", 0.09 + rand() * 0.07);
    const soft = mixColor(accentSource, "#ffffff", 0.17 + rand() * 0.07);
    const border = mixColor(secondSource, "#ffffff", 0.46 + rand() * 0.16);
    const input = mixColor(accentSource, "#ffffff", 0.07 + rand() * 0.05);
    const accent = mixColor(accentSource, dark, 0.78);
    const shadow = mixColor(dark, accentSource, 0.36);
    const navTop = mixColor(palette.bg[1], accentSource, 0.55);
    const navBottom = mixColor(dark, palette.bg[1], 0.7);
    vars["--frame-bg"] = `linear-gradient(${angle}deg, ${top}, ${bottom})`;
    vars["--frame-bg-soft"] = rgbaColor(soft, 0.9);
    vars["--frame-border"] = rgbaColor(border, 0.74);
    vars["--frame-input"] = rgbaColor(input, 0.97);
    vars["--frame-shadow"] = rgbaColor(shadow, 0.4);
    vars["--page-accent"] = accent;
    vars["--active-bg"] = `linear-gradient(135deg, ${accent}, ${mixColor(accentSource, "#ffffff", 0.55)})`;
    vars["--site-nav-bg"] = `linear-gradient(180deg, ${rgbaColor(navTop, 0.93)}, ${rgbaColor(navBottom, 0.9)})`;
    vars["--nav-link-bg"] = `linear-gradient(180deg, ${rgbaColor(top, 0.97)}, ${rgbaColor(bottom, 0.93)})`;
    vars["--nav-link-color"] = "#263a63";
    vars["--panel-tint"] = rgbaColor(mixColor(secondSource, "#ffffff", 0.32), 0.82);
    vars["--chip-bg"] = rgbaColor(mixColor(accentSource, "#ffffff", 0.5), 0.86);
    vars["--break-bg"] = rgbaColor(mixColor(secondSource, "#ffffff", 0.28), 0.62);
    for (let i = 0; i < 4; i++) {
      const color = palette.glow[i % palette.glow.length];
      vars["--note-" + (i + 1)] = `linear-gradient(145deg, ${mixColor(color, palette.bg[1], 0.34)}, ${mixColor(color, dark, 0.1)})`;
    }
    vars["--note-board-bg"] = rgbaColor(palette.dark, 0.56);
    vars["--note-board-border"] = rgbaColor(mixColor(accentSource, "#ffffff", 0.42), 0.7);
    vars["--note-ink"] = "#eef5ff";
    vars["--note-ink-soft"] = "#a9c3ea";
    vars["--note-input-bg"] = rgbaColor(palette.dark, 0.72);
    vars["--note-input-ink"] = "#eef5ff";
    vars["--hero-bg"] = `linear-gradient(145deg, ${rgbaColor(mixColor(palette.bg[1], accentSource, 0.55), 0.97)}, ${rgbaColor(dark, 0.97)})`;
    vars["--hero-border"] = rgbaColor(mixColor(secondSource, "#ffffff", 0.5), 0.78);
    vars["--hero-title"] = mixColor(accentSource, "#ffffff", 0.3);
  } else {
    const first = pickFrom(palette.decor, rand);
    const second = pickFrom(palette.decor, rand);
    const angle = 140 + Math.round(rand() * 80);
    const top = mixColor(first, "#ffffff", 0.14 + rand() * 0.08);
    const bottom = mixColor(second, "#ffffff", 0.1 + rand() * 0.08);
    const soft = mixColor(second, "#ffffff", 0.16 + rand() * 0.08);
    const border = mixColor(first, "#ffffff", 0.42 + rand() * 0.16);
    const input = mixColor(first, "#ffffff", 0.08 + rand() * 0.05);
    const accent = mixColor(first, "#6b4a73", 0.78);
    const deep = mixColor(second, "#6b4a73", 0.55);
    const shadow = mixColor(deep, "#ffffff", 0.35);
    vars["--frame-bg"] = `linear-gradient(${angle}deg, ${top}, ${bottom})`;
    vars["--frame-bg-soft"] = rgbaColor(soft, 0.89);
    vars["--frame-border"] = rgbaColor(border, 0.72);
    vars["--frame-input"] = rgbaColor(input, 0.97);
    vars["--frame-shadow"] = rgbaColor(shadow, 0.3);
    vars["--page-accent"] = accent;
    vars["--active-bg"] = `linear-gradient(135deg, ${accent}, ${mixColor(first, "#ffffff", 0.58)})`;
    vars["--site-nav-bg"] = `linear-gradient(180deg, ${rgbaColor(top, 0.86)}, ${rgbaColor(bottom, 0.78)})`;
    vars["--nav-link-bg"] = `linear-gradient(180deg, ${rgbaColor(top, 0.98)}, ${rgbaColor(bottom, 0.94)})`;
    vars["--nav-link-color"] = "#52355f";
    vars["--panel-tint"] = rgbaColor(mixColor(second, "#ffffff", 0.28), 0.84);
    vars["--chip-bg"] = rgbaColor(mixColor(first, "#ffffff", 0.46), 0.86);
    vars["--break-bg"] = rgbaColor(mixColor(second, "#ffffff", 0.26), 0.62);
    for (let i = 0; i < 4; i++) {
      const color = palette.decor[i % palette.decor.length];
      vars["--note-" + (i + 1)] = mixColor(color, "#ffffff", 0.16 + (i % 2) * 0.04);
    }
    vars["--note-board-bg"] = rgbaColor(mixColor(palette.bg[0], "#ffffff", 0.5), 0.72);
    vars["--note-board-border"] = rgbaColor(mixColor(first, "#ffffff", 0.38), 0.75);
    vars["--note-ink"] = "#4a3b63";
    vars["--note-ink-soft"] = "#5a4a73";
    vars["--note-input-bg"] = rgbaColor(mixColor(first, "#ffffff", 0.06), 0.95);
    vars["--note-input-ink"] = "#4a3b63";
    vars["--hero-bg"] = `linear-gradient(145deg, ${rgbaColor(mixColor(first, "#ffffff", 0.13), 0.94)}, ${rgbaColor(mixColor(second, "#ffffff", 0.09), 0.92)})`;
    vars["--hero-border"] = rgbaColor(mixColor(first, "#ffffff", 0.36), 0.86);
    vars["--hero-title"] = mixColor(first, "#4a2b55", 0.35);
  }
  Object.entries(vars).forEach(([name, value]) => document.body.style.setProperty(name, value));
}

function buildFemaleMascotMarkup(palette, rand, index) {
  const tint = palette.decor[index % palette.decor.length];
  const fur = mixColor("#ffffff", tint, 0.86);
  const furShade = mixColor("#fff6fb", tint, 0.72);
  const inner = mixColor("#ffd0e2", tint, 0.55);
  const blush = mixColor("#ff9ec4", "#ffffff", 0.55);
  const accessory = pickFrom(["bow", "flower", "star", "bow"], rand);
  let extra = "";
  if (accessory === "bow") {
    extra = `<g transform="translate(83 47) rotate(16)"><ellipse cx="-10" cy="0" rx="11" ry="7" fill="${palette.decor[0]}"/><ellipse cx="10" cy="0" rx="11" ry="7" fill="${palette.decor[0]}"/><circle r="4.5" fill="${palette.decor[1]}"/></g>`;
  } else if (accessory === "flower") {
    extra = `<g transform="translate(35 45)"><circle cy="-7" r="6" fill="${palette.decor[1]}"/><circle cx="7" r="6" fill="${palette.decor[1]}"/><circle cy="7" r="6" fill="${palette.decor[1]}"/><circle cx="-7" r="6" fill="${palette.decor[1]}"/><circle r="4.5" fill="${palette.decor[2]}"/></g>`;
  } else if (accessory === "star") {
    extra = `<g transform="translate(85 46)" fill="${palette.decor[1]}">${fourPointStar(0, 0, 11)}</g>`;
  }
  return `<ellipse cx="45" cy="30" rx="10" ry="27" fill="${fur}" transform="rotate(-8 45 30)"/>
    <ellipse cx="45" cy="34" rx="5" ry="18" fill="${inner}" transform="rotate(-8 45 30)"/>
    <ellipse cx="75" cy="30" rx="10" ry="27" fill="${fur}" transform="rotate(8 75 30)"/>
    <ellipse cx="75" cy="34" rx="5" ry="18" fill="${inner}" transform="rotate(8 75 30)"/>
    <ellipse cx="60" cy="112" rx="25" ry="23" fill="${furShade}"/>
    <ellipse cx="60" cy="116" rx="14" ry="13" fill="#fffafc" opacity="0.75"/>
    <circle cx="60" cy="78" r="27" fill="${fur}"/>
    <circle cx="51" cy="74" r="3.5" fill="#4a3b63"/>
    <circle cx="69" cy="74" r="3.5" fill="#4a3b63"/>
    <circle cx="49.5" cy="72.5" r="1.1" fill="#ffffff"/>
    <circle cx="67.5" cy="72.5" r="1.1" fill="#ffffff"/>
    <ellipse cx="60" cy="84" rx="4" ry="3" fill="#ff9ec4"/>
    <ellipse cx="43" cy="84" rx="5" ry="3.5" fill="${blush}" opacity="0.9"/>
    <ellipse cx="77" cy="84" rx="5" ry="3.5" fill="${blush}" opacity="0.9"/>
    <path d="M54 86 Q60 91 66 86" fill="none" stroke="#4a3b63" stroke-width="1.4" stroke-linecap="round"/>
    <ellipse cx="50" cy="128" rx="8" ry="5" fill="${fur}"/>
    <ellipse cx="70" cy="128" rx="8" ry="5" fill="${fur}"/>
    ${extra}`;
}

function buildMaleMascotMarkup(palette, rand, index) {
  const accents = palette.glow.slice();
  const a = accents[index % accents.length];
  const b = accents[(index + 1) % accents.length];
  const dark = palette.dark || palette.bg[2];
  const metal = mixColor(palette.bg[1], dark, 0.68);
  const metalHi = mixColor(palette.bg[1], "#ffffff", 0.18);
  const gid = "mascot-glow-" + index;
  const mid = "mascot-metal-" + index;
  const eyeVariant = Math.floor(rand() * 2);
  const scarfSide = rand() < 0.5 ? -1 : 1;
  const eyes =
    eyeVariant === 0
      ? `<polygon points="40,53 55,58 53,63 40,60" fill="${a}"/><polygon points="80,53 65,58 67,63 80,60" fill="${a}"/><line x1="43" y1="57" x2="50" y2="58.5" stroke="#ffffff" stroke-width="1.1" opacity="0.75"/><line x1="77" y1="57" x2="70" y2="58.5" stroke="#ffffff" stroke-width="1.1" opacity="0.75"/>`
      : `<polygon points="40,55 56,55 52,62 40,62" fill="${a}"/><polygon points="80,55 64,55 68,62 80,62" fill="${a}"/><line x1="42" y1="58" x2="50" y2="58" stroke="#ffffff" stroke-width="1" opacity="0.65"/><line x1="78" y1="58" x2="70" y2="58" stroke="#ffffff" stroke-width="1" opacity="0.65"/>`;
  return `<defs>
    <radialGradient id="${gid}">
      <stop offset="0" stop-color="${a}" stop-opacity="0.42"/>
      <stop offset="1" stop-color="${a}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${mid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${metalHi}"/>
      <stop offset="1" stop-color="${metal}"/>
    </linearGradient>
  </defs>
  <ellipse cx="60" cy="72" rx="50" ry="58" fill="url(#${gid})" opacity="0.55"/>
  <g transform="translate(${scarfSide === -1 ? 120 : 0} 0) scale(${scarfSide} 1)">
    <path d="M60 28 L54 10 L66 6 L68 28 Z" fill="${metal}" stroke="${a}" stroke-width="2"/>
    <path d="M58 12 L64 9" stroke="${b}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M30 34 L16 26 L20 46 L28 50 Z" fill="${metal}" stroke="${a}" stroke-width="2"/>
    <path d="M90 34 L104 26 L100 46 L92 50 Z" fill="${metal}" stroke="${a}" stroke-width="2"/>
    <path d="M28 42 L42 30 L78 30 L92 42 L92 70 L80 88 L40 88 L28 70 Z" fill="url(#${mid})" stroke="${a}" stroke-width="2.5"/>
    <path d="M44 35 L60 41 L76 35" fill="none" stroke="${b}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M34 48 L86 48 L82 68 L38 68 Z" fill="#050914" stroke="${b}" stroke-width="1.7"/>
    ${eyes}
    <path d="M49 75 H71 M52 79 H68" stroke="${b}" stroke-width="2" stroke-linecap="round"/>
    <path d="M42 88 L78 88 L74 96 L46 96 Z" fill="${metal}" stroke="${a}" stroke-width="1.7"/>
    <path d="M34 96 L42 92 L78 92 L86 96 L82 122 L70 132 L50 132 L38 122 Z" fill="url(#${mid})" stroke="${a}" stroke-width="2.5"/>
    <path d="M44 102 L60 96 L76 102 M46 116 L60 124 L74 116" fill="none" stroke="${a}" stroke-width="2" opacity="0.85"/>
    <polygon points="60,102 68,110 60,120 52,110" fill="${dark}" stroke="${b}" stroke-width="2"/>
    <polygon points="60,106 64,110 60,115 56,110" fill="${a}"/>
    <path d="M30 98 L22 104 L20 122 L30 120 L36 104 Z" fill="${metal}" stroke="${a}" stroke-width="2"/>
    <path d="M90 98 L98 104 L100 122 L90 120 L84 104 Z" fill="${metal}" stroke="${a}" stroke-width="2"/>
    <path d="M40 124 L48 132 L46 138 L34 138 L32 126 Z" fill="${metal}" stroke="${b}" stroke-width="1.8"/>
    <path d="M80 124 L72 132 L74 138 L86 138 L88 126 Z" fill="${metal}" stroke="${b}" stroke-width="1.8"/>
    <path d="M74 92 Q96 94 102 116 Q90 106 78 104 Z" fill="${b}" opacity="0.9"/>
    <path d="M46 42 L52 45 M74 42 L68 45" stroke="${a}" stroke-width="1.5" opacity="0.7"/>
  </g>`;
}

function applyThemeMascots(palette, gender, rand) {
  const mascots = document.querySelectorAll("svg.rabbit, svg.mini-rabbit:not(.fire-bunny)");
  mascots.forEach((old, index) => {
    const svg = old.cloneNode(false);
    svg.setAttribute("viewBox", "0 0 120 140");
    svg.setAttribute("aria-label", gender === "female" ? "กระต่ายน้อยน่ารัก" : "หุ่นยนต์สุดเท่");
    svg.innerHTML =
      gender === "female"
        ? buildFemaleMascotMarkup(palette, rand, index)
        : buildMaleMascotMarkup(palette, rand, index);
    old.replaceWith(svg);
  });
}

function applyUserTheme(user) {
  document.body.classList.remove("user-theme-male", "user-theme-female", "has-user-theme");
  THEME_STYLE_VARS.forEach((name) => document.body.style.removeProperty(name));
  const oldLayer = document.getElementById("user-theme-bg");
  if (oldLayer) oldLayer.remove();
  if (!user) return;
  const gender = user.gender === "male" || user.gender === "female" ? user.gender : "";
  if (!gender) return;
  const seed = hashText(`${user.id || 0}|${user.email || ""}|${gender}`);
  const rand = makeRandom(seed);
  const theme = gender === "male" ? buildMaleTheme(rand) : buildFemaleTheme(rand);
  const layer = document.createElement("div");
  layer.id = "user-theme-bg";
  layer.className = "user-theme-bg";
  layer.setAttribute("aria-hidden", "true");
  layer.innerHTML = theme.svg;
  document.body.classList.add("user-theme-" + gender, "has-user-theme");
  document.body.prepend(layer);
  applyThemeFrame(theme.palette, gender, makeRandom(seed ^ 0x9e3779b9));
  applyThemeMascots(theme.palette, gender, makeRandom(seed ^ 0x85ebca6b));
}

// ---------- บัญชีผู้ใช้: เข้าสู่ระบบ สมัครสมาชิก โปรไฟล์ ----------

function showAuthMessage(element, text, type) {
  if (!element) return;
  element.textContent = text;
  element.className = "auth-message" + (type ? " " + type : "");
}

const isLoginPage = !!document.getElementById("login-form");
if (document.getElementById("auth-nav")) {
  const authNav = document.getElementById("auth-nav");
  api("/api/auth/me")
    .then((user) => {
      applyUserTheme(user);
      if (isLoginPage) {
        const storedGender = document.querySelector(
          `input[name="login-gender"][value="${user.gender === "female" ? "female" : "male"}"]`
        );
        if ((user.gender === "male" || user.gender === "female") && storedGender) {
          storedGender.checked = true;
        }
        authNav.href = "home.html";
        authNav.textContent = "เข้าสู่หน้าเว็บ";
        showAuthMessage(
          document.getElementById("auth-message"),
          "คุณเข้าสู่ระบบอยู่แล้ว กดปุ่มด้านบนหรือกรอกข้อมูลเพื่อเข้าสู่ระบบอีกครั้งได้เลย",
          "info"
        );
        return;
      }
      document.body.classList.add("authed");
      authNav.href = "profile.html";
      authNav.textContent = document.body.classList.contains("page-profile")
        ? "โปรไฟล์"
        : "สวัสดี " + user.display_name;
    })
    .catch(() => {
      if (isLoginPage) {
        authNav.href = "index.html";
        authNav.textContent = "เข้าสู่ระบบ";
        return;
      }
      window.location.replace("index.html");
    });
}

if (document.getElementById("login-form")) {
  const tabs = document.querySelectorAll("[data-auth-tab]");
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");
  const forgotPanel = document.getElementById("forgot-panel");
  const forgotForm = document.getElementById("forgot-form");
  const resetForm = document.getElementById("reset-form");
  const message = document.getElementById("auth-message");
  let resetEmail = "";

  function showAuthTab(name) {
    tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.authTab === name));
    loginForm.hidden = name !== "login";
    registerForm.hidden = name !== "register";
    forgotPanel.hidden = name !== "forgot";
    if (name === "forgot") {
      forgotForm.hidden = false;
      resetForm.hidden = true;
    }
    showAuthMessage(message, "", "");
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => showAuthTab(tab.dataset.authTab));
  });

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;
    const genderInput = loginForm.querySelector('input[name="login-gender"]:checked');
    const body = { email, password };
    if (genderInput) body.gender = genderInput.value;
    try {
      await api("/api/auth/login", {
        method: "POST",
        body,
      });
      window.location.href = "home.html";
    } catch (error) {
      showAuthMessage(message, error.message || "เข้าสู่ระบบไม่สำเร็จ", "error");
    }
  });

  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const display_name = document.getElementById("register-name").value.trim();
    const email = document.getElementById("register-email").value.trim();
    const password = document.getElementById("register-password").value;
    const confirm = document.getElementById("register-confirm").value;
    const genderInput = registerForm.querySelector('input[name="register-gender"]:checked');
    if (password !== confirm) {
      showAuthMessage(message, "รหัสผ่านทั้งสองช่องไม่ตรงกัน", "error");
      return;
    }
    if (!genderInput) {
      showAuthMessage(message, "กรุณาเลือกเพศก่อนสมัครสมาชิก", "error");
      return;
    }
    try {
      await api("/api/auth/register", {
        method: "POST",
        body: { display_name, email, password, gender: genderInput.value },
      });
      window.location.href = "home.html";
    } catch (error) {
      showAuthMessage(message, error.message || "สมัครสมาชิกไม่สำเร็จ", "error");
    }
  });

  forgotForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = document.getElementById("forgot-email").value.trim();
    try {
      const result = await api("/api/auth/forgot-password", {
        method: "POST",
        body: { email },
      });
      resetEmail = email;
      if (result.resetCode) {
        resetForm.hidden = false;
        document.getElementById("reset-code").value = result.resetCode;
        showAuthMessage(
          message,
          "รหัสตั้งรหัสผ่านใหม่: " + result.resetCode + " (หมดอายุใน 15 นาที) กรุณาจดรหัสไว้",
          "success"
        );
      } else {
        showAuthMessage(message, result.message, "info");
      }
    } catch (error) {
      showAuthMessage(message, error.message || "ขอรหัสไม่สำเร็จ", "error");
    }
  });

  resetForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const code = document.getElementById("reset-code").value.trim();
    const new_password = document.getElementById("reset-password").value;
    const confirm = document.getElementById("reset-confirm").value;
    if (new_password !== confirm) {
      showAuthMessage(message, "รหัสผ่านใหม่ทั้งสองช่องไม่ตรงกัน", "error");
      return;
    }
    try {
      const result = await api("/api/auth/reset-password", {
        method: "POST",
        body: { email: resetEmail, code, new_password },
      });
      resetForm.reset();
      resetForm.hidden = true;
      forgotForm.reset();
      showAuthTab("login");
      showAuthMessage(message, result.message || "ตั้งรหัสผ่านใหม่สำเร็จ กรุณาเข้าสู่ระบบ", "success");
    } catch (error) {
      showAuthMessage(message, error.message || "ตั้งรหัสผ่านใหม่ไม่สำเร็จ", "error");
    }
  });
}

if (document.getElementById("profile-form")) {
  const message = document.getElementById("profile-message");
  const profileForm = document.getElementById("profile-form");
  const passwordForm = document.getElementById("password-form");
  const genderForm = document.getElementById("profile-gender-form");
  const avatarInput = document.getElementById("profile-avatar-input");
  const avatarFileInput = document.getElementById("profile-avatar-file");
  const avatarStatus = document.getElementById("avatar-upload-status");
  const logoutButton = document.getElementById("logout-button");
  let currentAvatar = "🌸";

  function isImageAvatar(value) {
    return typeof value === "string" && value.startsWith("data:image/");
  }

  function renderAvatar(value) {
    const box = document.getElementById("profile-avatar");
    const avatar = value || "🌸";
    box.textContent = "";
    if (isImageAvatar(avatar)) {
      const img = document.createElement("img");
      img.src = avatar;
      img.alt = "รูปโปรไฟล์";
      box.appendChild(img);
      return;
    }
    box.textContent = avatar;
  }

  function loadImageFile(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("ไม่สามารถใช้รูปนี้ได้"));
      };
      img.src = url;
    });
  }

  async function resizeImageFile(file, size, quality) {
    const img = await loadImageFile(file);
    const width = img.naturalWidth || img.width;
    const height = img.naturalHeight || img.height;
    const side = Math.min(width, height);
    const sx = (width - side) / 2;
    const sy = (height - side) / 2;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext("2d");
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, size, size);
    context.drawImage(img, sx, sy, side, side, 0, 0, size, size);
    return canvas.toDataURL("image/jpeg", quality);
  }

  async function fileToAvatarDataUrl(file) {
    if (!file.type.startsWith("image/")) throw new Error("กรุณาเลือกไฟล์รูปภาพ");
    if (file.size > 10 * 1024 * 1024) throw new Error("ไฟล์รูปต้องมีขนาดไม่เกิน 10 MB");
    let dataUrl = await resizeImageFile(file, 192, 0.82);
    if (dataUrl.length > 90000) dataUrl = await resizeImageFile(file, 144, 0.72);
    if (dataUrl.length > 90000) dataUrl = await resizeImageFile(file, 96, 0.65);
    return dataUrl;
  }

  function fillProfile(user) {
    applyUserTheme(user);
    currentAvatar = user.avatar || "🌸";
    renderAvatar(currentAvatar);
    document.getElementById("profile-display-name").textContent = user.display_name;
    document.getElementById("profile-email").textContent = user.email;
    document.getElementById("profile-bio").textContent = user.bio || "ยังไม่มีคำแนะนำตัว";
    document.getElementById("profile-school").textContent = user.school || "-";
    document.getElementById("profile-grade").textContent = user.grade || "-";
    document.getElementById("profile-name-input").value = user.display_name || "";
    document.getElementById("profile-school-input").value = user.school || "";
    document.getElementById("profile-grade-input").value = user.grade || "";
    document.getElementById("profile-bio-input").value = user.bio || "";
    avatarInput.value = isImageAvatar(currentAvatar) ? "" : currentAvatar;
    if (avatarFileInput) avatarFileInput.value = "";
    if (avatarStatus) {
      avatarStatus.textContent = isImageAvatar(currentAvatar) ? "กำลังใช้รูปจากแกลเลอรี" : "";
    }
    if (genderForm) {
      genderForm.querySelectorAll('input[name="profile-gender"]').forEach((radio) => {
        radio.checked = radio.value === user.gender;
      });
    }
    const joined = new Date(user.created_at);
    document.getElementById("profile-joined").textContent = Number.isNaN(joined.getTime())
      ? ""
      : "เป็นสมาชิกเมื่อ " + joined.toLocaleDateString("th-TH", {
          year: "numeric",
          month: "long",
          day: "numeric",
        });
  }

  document.querySelectorAll("[data-avatar]").forEach((button) => {
    button.addEventListener("click", () => {
      currentAvatar = button.dataset.avatar;
      avatarInput.value = currentAvatar;
      renderAvatar(currentAvatar);
      if (avatarFileInput) avatarFileInput.value = "";
      if (avatarStatus) avatarStatus.textContent = "";
    });
  });

  avatarInput.addEventListener("input", () => {
    currentAvatar = avatarInput.value.trim() || "🌸";
    renderAvatar(currentAvatar);
    if (avatarFileInput) avatarFileInput.value = "";
    if (avatarStatus) avatarStatus.textContent = "";
  });

  if (avatarFileInput) {
    avatarFileInput.addEventListener("change", async () => {
      const file = avatarFileInput.files && avatarFileInput.files[0];
      if (!file) return;
      try {
        currentAvatar = await fileToAvatarDataUrl(file);
        avatarInput.value = "";
        renderAvatar(currentAvatar);
        if (avatarStatus) avatarStatus.textContent = "ใช้รูปจากแกลเลอรีแล้ว กดบันทึกข้อมูลเพื่อบันทึก";
      } catch (error) {
        avatarFileInput.value = "";
        showAuthMessage(message, error.message || "ไม่สามารถใช้รูปนี้ได้", "error");
      }
    });
  }

  profileForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      const updated = await api("/api/profile", {
        method: "PUT",
        body: {
          display_name: document.getElementById("profile-name-input").value.trim(),
          school: document.getElementById("profile-school-input").value.trim(),
          grade: document.getElementById("profile-grade-input").value.trim(),
          bio: document.getElementById("profile-bio-input").value.trim(),
          avatar: currentAvatar,
        },
      });
      fillProfile(updated);
      showAuthMessage(message, "บันทึกข้อมูลผู้ใช้เรียบร้อยแล้ว", "success");
    } catch (error) {
      showAuthMessage(message, error.message || "บันทึกข้อมูลไม่สำเร็จ", "error");
    }
  });

  if (genderForm) {
    genderForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const selected = genderForm.querySelector('input[name="profile-gender"]:checked');
      if (!selected) {
        showAuthMessage(message, "กรุณาเลือกเพศ", "error");
        return;
      }
      try {
        const updated = await api("/api/profile/gender", {
          method: "PUT",
          body: { gender: selected.value },
        });
        fillProfile(updated);
        showAuthMessage(message, "บันทึกเพศเรียบร้อยแล้ว", "success");
      } catch (error) {
        showAuthMessage(message, error.message || "บันทึกข้อมูลไม่สำเร็จ", "error");
      }
    });
  }

  passwordForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const current_password = document.getElementById("current-password").value;
    const new_password = document.getElementById("new-password").value;
    const confirm = document.getElementById("confirm-new-password").value;
    if (new_password !== confirm) {
      showAuthMessage(message, "รหัสผ่านใหม่ทั้งสองช่องไม่ตรงกัน", "error");
      return;
    }
    try {
      const result = await api("/api/profile/password", {
        method: "PUT",
        body: { current_password, new_password },
      });
      passwordForm.reset();
      showAuthMessage(message, result.message || "เปลี่ยนรหัสผ่านสำเร็จ", "success");
    } catch (error) {
      showAuthMessage(message, error.message || "เปลี่ยนรหัสผ่านไม่สำเร็จ", "error");
    }
  });

  logoutButton.addEventListener("click", async () => {
    try {
      await api("/api/auth/logout", { method: "POST" });
    } catch {
      // ออกจากหน้าโปรไฟล์เสมอแม้เซิร์ฟเวอร์ตอบช้า
    }
    window.location.href = "index.html";
  });

  api("/api/profile")
    .then(fillProfile)
    .catch(() => {
      window.location.href = "index.html";
    });
}

// ---------- หน้า ตาราง & การบ้าน ----------

if (document.getElementById("add-form")) {
  let homeworks = [];

  const form = document.getElementById("add-form");
  const list = document.getElementById("homework-list");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const title = document.getElementById("title").value.trim();
    if (!title) return;
    const item = await api("/api/homeworks", {
      method: "POST",
      body: {
        title,
        due: document.getElementById("due").value,
        exam: document.getElementById("exam").value,
      },
    });
    homeworks.push(item);
    form.reset();
    renderHomeworks();
    StudyNotify.setHomeworks(homeworks);
  });

  function renderHomeworks() {
    list.innerHTML = "";
    homeworks.forEach((item) => {
      const row = document.createElement("div");
      row.className = "homework-item";

      const title = document.createElement("span");
      title.className = "item-title";
      title.textContent = item.title;
      row.appendChild(title);

      if (item.due) {
        row.appendChild(makeChip("ส่ง", item.due));
      }

      if (item.exam) {
        row.appendChild(makeChip("สอบ", item.exam));
      }

      const deleteButton = document.createElement("button");
      deleteButton.textContent = "ลบ";
      deleteButton.className = "delete-btn";
      deleteButton.addEventListener("click", async () => {
        await api("/api/homeworks/" + item.id, { method: "DELETE" });
        homeworks = homeworks.filter((entry) => entry.id !== item.id);
        renderHomeworks();
        StudyNotify.setHomeworks(homeworks);
      });
      row.appendChild(deleteButton);

      list.appendChild(row);
    });
  }

  async function loadHomeworks() {
    homeworks = await api("/api/homeworks");
    renderHomeworks();
    StudyNotify.setHomeworks(homeworks);
  }

  loadHomeworks();
}

// ---------- หน้า ตารางเรียนประจำสัปดาห์ ----------

if (document.querySelector("table.schedule")) {
  const scheduleTable = document.querySelector("table.schedule");
  const dayKeys = ["sun", "mon", "tue", "wed", "thu"];
  const scheduleInputs = [];
  const saveTimers = {};

  scheduleTable.querySelectorAll("tbody tr").forEach((row) => {
    const periodText = row.querySelector("th")?.textContent || "";
    const periodMatch = periodText.match(/\d+/);
    if (!periodMatch) return;
    const period = Number(periodMatch[0]);
    row.querySelectorAll("td input").forEach((input, dayIndex) => {
      const id = dayKeys[dayIndex] + "-" + period;
      scheduleInputs.push({ id, input });
      input.addEventListener("input", () => {
        clearTimeout(saveTimers[id]);
        saveTimers[id] = setTimeout(async () => {
          await api("/api/schedule/" + id, {
            method: "PUT",
            body: { subject: input.value.trim() },
          });
        }, 400);
      });
      input.addEventListener("change", async () => {
        clearTimeout(saveTimers[id]);
        await api("/api/schedule/" + id, {
          method: "PUT",
          body: { subject: input.value.trim() },
        });
      });
    });
  });

  async function loadSchedule() {
    const rows = await api("/api/schedule");
    const subjects = new Map(rows.map((row) => [row.id, row.subject]));
    scheduleInputs.forEach(({ id, input }) => {
      input.value = subjects.get(id) || "";
    });
  }

  loadSchedule();
}

// ---------- หน้า ห้องอ่านหนังสือ ----------

if (document.getElementById("timer-display")) {
  let studyLogs = [];
  let timerSeconds = 0;
  let timerId = null;

  const timerDisplay = document.getElementById("timer-display");
  const startButton = document.getElementById("timer-start");
  const pauseButton = document.getElementById("timer-pause");
  const saveButton = document.getElementById("timer-save");
  const studyLog = document.getElementById("study-log");

  startButton.addEventListener("click", () => {
    if (timerId) return;
    timerId = setInterval(() => {
      timerSeconds++;
      timerDisplay.textContent = formatTime(timerSeconds);
      saveButton.disabled = false;
    }, 1000);
    refreshTimerButtons();
  });

  pauseButton.addEventListener("click", () => {
    clearInterval(timerId);
    timerId = null;
    refreshTimerButtons();
  });

  saveButton.addEventListener("click", async () => {
    clearInterval(timerId);
    timerId = null;
    const seconds = timerSeconds;
    const at = new Date().toISOString();
    timerSeconds = 0;
    timerDisplay.textContent = formatTime(0);
    saveButton.disabled = true;
    const log = await api("/api/study-logs", {
      method: "POST",
      body: { seconds, at },
    });
    studyLogs.push(log);
    renderStudyLogs();
  });

  function refreshTimerButtons() {
    startButton.disabled = timerId !== null;
    pauseButton.disabled = timerId === null;
  }

  function formatTime(totalSeconds) {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    const mm = String(m).padStart(2, "0");
    const ss = String(s).padStart(2, "0");
    return h > 0 ? h + ":" + mm + ":" + ss : mm + ":" + ss;
  }

  function durationText(totalSeconds) {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    const parts = [];
    if (h > 0) parts.push(h + " ชั่วโมง");
    if (m > 0) parts.push(m + " นาที");
    if (s > 0 || parts.length === 0) parts.push(s + " วินาที");
    return parts.join(" ");
  }

  function renderStudyLogs() {
    studyLog.innerHTML = "";
    studyLogs.forEach((log, index) => {
      const row = document.createElement("div");
      row.className = "log-item";

      const text = document.createElement("span");
      text.className = "log-text";
      text.textContent = "อ่านไป " + durationText(log.seconds);

      const at = document.createElement("span");
      at.className = "log-time";
      at.textContent =
        "บันทึกเมื่อ " +
        new Date(log.at).toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" });

      const deleteButton = document.createElement("button");
      deleteButton.textContent = "ลบ";
      deleteButton.className = "delete-btn";
      deleteButton.addEventListener("click", async () => {
        await api("/api/study-logs/" + log.id, { method: "DELETE" });
        studyLogs = studyLogs.filter((entry) => entry.id !== log.id);
        renderStudyLogs();
      });

      row.append(text, at, deleteButton);
      studyLog.appendChild(row);
    });
    renderChart();
    renderFire();
  }

  function renderChart() {
    const chart = document.getElementById("study-chart");
    chart.innerHTML = "";
    const dayNames = ["จ.", "อ.", "พ.", "พฤ.", "ศ.", "ส.", "อา."];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const monday = new Date(today);
    monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));

    const totals = [];
    let weekTotal = 0;
    for (let i = 0; i < 7; i++) {
      const day = new Date(monday);
      day.setDate(monday.getDate() + i);
      const next = new Date(day);
      next.setDate(day.getDate() + 1);
      let total = 0;
      studyLogs.forEach((log) => {
        const at = new Date(log.at);
        if (at >= day && at < next) total += log.seconds;
      });
      totals.push({ total, isToday: day.getTime() === today.getTime() });
      weekTotal += total;
    }

    const max = Math.max(60, ...totals.map((t) => t.total));

    totals.forEach((t, i) => {
      const col = document.createElement("div");
      col.className = "chart-col";

      const value = document.createElement("span");
      value.className = "chart-value";
      value.textContent =
        t.total === 0 ? "" : t.total < 60 ? t.total + " วิ." : Math.round(t.total / 60) + " น.";

      const barArea = document.createElement("div");
      barArea.className = "chart-bar-area";
      const bar = document.createElement("div");
      bar.className = "chart-bar" + (t.isToday ? " today" : "");
      bar.style.height = Math.round((t.total / max) * 100) + "%";
      barArea.appendChild(bar);

      const dayLabel = document.createElement("span");
      dayLabel.className = "chart-day";
      dayLabel.textContent = dayNames[i];

      col.append(value, barArea, dayLabel);
      chart.appendChild(col);
    });

    document.getElementById("chart-total").textContent = "รวมทั้งสัปดาห์ " + durationText(weekTotal);
  }

  const fireScene = document.getElementById("fire-scene");
  const fireFlame = document.getElementById("fire-flame");
  const fireStatus = document.getElementById("fire-status");
  const fireDays = document.getElementById("fire-days");
  const fireHeading = document.getElementById("fire-heading");
  const bigRabbitBody = document.getElementById("big-rabbit-body");

  function startOfDay(date) {
    const copy = new Date(date);
    copy.setHours(0, 0, 0, 0);
    return copy;
  }

  function renderFire() {
    const goalSeconds = 1800;
    const perDay = new Map();
    studyLogs.forEach((log) => {
      const key = startOfDay(new Date(log.at)).getTime();
      perDay.set(key, (perDay.get(key) || 0) + log.seconds);
    });

    const today = startOfDay(new Date());
    const todaySeconds = perDay.get(today.getTime()) || 0;

    let days = 0;
    const cursor = new Date(today);
    if (todaySeconds < goalSeconds) cursor.setDate(cursor.getDate() - 1);
    while ((perDay.get(cursor.getTime()) || 0) >= goalSeconds) {
      days++;
      cursor.setDate(cursor.getDate() - 1);
    }

    const fireLevel = days;

    fireScene.classList.remove("burn", "risk", "dead");
    fireHeading.classList.remove("mood-happy", "mood-angry");
    fireHeading.classList.add(fireLevel >= 1 ? "mood-happy" : "mood-angry");

    const growth = Math.min(0.6 + Math.max(days, 0) * 0.035, 1.35);
    bigRabbitBody.style.transform = "scale(" + growth + ")";

    if (fireLevel < 1) {
      fireScene.classList.add("dead");
      fireFlame.style.transform = "";
      if (todaySeconds === 0) {
        fireStatus.textContent = "วันนี้ยังไม่ได้อ่านหนังสือ อ่านให้ครบ 30 นาทีแล้วไฟจะเริ่มขึ้นนะ";
      } else {
        fireStatus.textContent =
          "วันนี้อ่านไปแล้ว " + durationText(todaySeconds) + " ขาดอีก " +
          durationText(goalSeconds - todaySeconds) + " ไฟจึงจะขึ้น";
      }
    } else {
      fireScene.classList.add("burn");
      const size = Math.min(1 + Math.max(fireLevel - 1, 0) * 0.05, 2.1);
      fireFlame.style.transform = "scale(" + size + ")";
      fireStatus.textContent =
        todaySeconds >= goalSeconds
          ? "วันนี้อ่านครบ 30 นาทีแล้ว ไฟโตขึ้นทีละนิด ระดับ " + fireLevel +
            " กระต่ายโตขึ้นตามจำนวนวัน"
          : "วันนี้ยังไม่ครบ 30 นาที (อ่านไปแล้ว " + durationText(todaySeconds) +
            ") แต่ไฟยังติดจากวันก่อน อ่านให้ครบ 30 นาทีวันนี้เพื่อไม่ให้ไฟดับนะ";
    }

    fireDays.textContent =
      "อ่านต่อเนื่องกัน " + days + " วัน (วันละ 30 นาที) · ถ้าขาดอ่านหนึ่งวัน ไฟดับและกระต่ายจะเริ่มใหม่หมด";

    const blooms = document.querySelectorAll(".bloom");
    const show = Math.min(days, blooms.length);
    blooms.forEach((bloom, i) => bloom.classList.toggle("bloomed", i < show));
  }

  async function loadStudyLogs() {
    studyLogs = await api("/api/study-logs");
    renderStudyLogs();
  }

  renderChart();
  renderFire();
  loadStudyLogs();
}

// ---------- หน้า โน้ตกำลังใจ ----------

if (document.getElementById("note-form")) {
  let notes = [];
  const noteColors = ["sticky-pink", "sticky-yellow", "sticky-purple", "sticky-mint"];

  const noteForm = document.getElementById("note-form");
  const noteInput = document.getElementById("note-input");
  const noteBoard = document.getElementById("note-board");

  noteForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const text = noteInput.value.trim();
    if (!text) return;
    const note = await api("/api/notes", {
      method: "POST",
      body: { text, at: new Date().toISOString() },
    });
    notes.push(note);
    noteForm.reset();
    const empty = noteBoard.querySelector(".note-empty");
    if (empty) empty.remove();
    const sticky = makeSticky(note, notes.length - 1);
    sticky.classList.add("pop");
    noteBoard.appendChild(sticky);
  });

  function makeSticky(note, index) {
    const sticky = document.createElement("div");
    sticky.className = "sticky-note " + noteColors[index % noteColors.length];

    const date = document.createElement("div");
    date.className = "sticky-date";
    date.textContent = new Date(note.at).toLocaleDateString("th-TH", { day: "numeric", month: "short" });

    const text = document.createElement("p");
    text.className = "sticky-text";
    text.textContent = note.text;

    sticky.append(date, text);
    return sticky;
  }

  function renderNotes() {
    noteBoard.innerHTML = "";
    if (notes.length === 0) {
      const empty = document.createElement("p");
      empty.className = "note-empty";
      empty.textContent = "ยังไม่มีโน้ตเลย เขียนความประทับใจแรกแล้วกดแปะโน้ตได้เลย";
      noteBoard.appendChild(empty);
      return;
    }
    notes.forEach((note, index) => noteBoard.appendChild(makeSticky(note, index)));
  }

  async function loadNotes() {
    notes = await api("/api/notes");
    renderNotes();
  }

  renderNotes();
  loadNotes();
}

// ---------- หน้า งานกลุ่ม ----------

if (document.getElementById("group-form")) {
  let groupTasks = [];
  const memberColors = ["member-pink", "member-yellow", "member-purple", "member-mint"];

  const groupForm = document.getElementById("group-form");
  const groupTaskInput = document.getElementById("group-task-input");
  const groupSubjectInput = document.getElementById("group-subject-input");
  const groupDetailInput = document.getElementById("group-detail-input");
  const groupMemberInput = document.getElementById("group-member-input");
  const groupDueInput = document.getElementById("group-due-input");
  const groupList = document.getElementById("group-list");
  const groupTotalBar = document.getElementById("group-total-bar");
  const groupTotalText = document.getElementById("group-total-text");

  groupForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const title = groupTaskInput.value.trim();
    if (!title) return;
    const task = await api("/api/group-tasks", {
      method: "POST",
      body: {
        title,
        subject: groupSubjectInput.value.trim(),
        detail: groupDetailInput.value.trim(),
        owner: groupMemberInput.value.trim() || "ยังไม่ได้มอบหมาย",
        due: groupDueInput.value,
        steps: [],
      },
    });
    groupTasks.push(task);
    groupForm.reset();
    renderGroupTasks();
  });

  async function saveGroupTask(task) {
    const updated = await api("/api/group-tasks/" + task.id, {
      method: "PUT",
      body: {
        title: task.title,
        subject: task.subject,
        detail: task.detail,
        owner: task.owner,
        due: task.due,
        steps: task.steps,
      },
    });
    const index = groupTasks.findIndex((entry) => entry.id === task.id);
    if (index !== -1) groupTasks[index] = updated;
  }

  function memberColorClass(name) {
    let sum = 0;
    for (const ch of name) sum += ch.charCodeAt(0);
    return memberColors[sum % memberColors.length];
  }

  function taskProgress(task) {
    if (task.steps.length === 0) return 0;
    const done = task.steps.filter((step) => step.done).length;
    return Math.round((done / task.steps.length) * 100);
  }

  function renderGroupTasks() {
    groupList.innerHTML = "";
    if (groupTasks.length === 0) {
      const empty = document.createElement("p");
      empty.className = "group-empty";
      empty.textContent = "ยังไม่มีงานกลุ่ม เพิ่มงานแรกได้เลย";
      groupList.appendChild(empty);
      updateGroupTotal();
      return;
    }
    groupTasks.forEach((task) => groupList.appendChild(makeGroupTask(task)));
    updateGroupTotal();
  }

  function makeGroupTask(task) {
    const progress = taskProgress(task);
    const row = document.createElement("div");
    row.className = "group-task" + (progress >= 100 && task.steps.length > 0 ? " done" : "");

    const head = document.createElement("div");
    head.className = "group-task-head";

    const title = document.createElement("span");
    title.className = "group-task-title";
    title.textContent = task.title;

    const meta = document.createElement("div");
    meta.className = "group-task-meta";

    if (task.subject) {
      const subject = document.createElement("span");
      subject.className = "group-subject";
      subject.textContent = task.subject;
      meta.appendChild(subject);
    }

    const owner = document.createElement("span");
    owner.className = "group-member " + memberColorClass(task.owner);
    owner.textContent = task.owner;
    meta.appendChild(owner);

    if (task.due) meta.appendChild(makeChip("ส่ง", task.due));

    head.append(title, meta);
    row.appendChild(head);

    if (task.detail) {
      const detail = document.createElement("p");
      detail.className = "group-detail";
      detail.textContent = task.detail;
      row.appendChild(detail);
    }

    const stepsBox = document.createElement("div");
    stepsBox.className = "group-steps";

    if (task.steps.length === 0) {
      const emptySteps = document.createElement("p");
      emptySteps.className = "group-empty";
      emptySteps.textContent = "ยังไม่มีขั้นตอนย่อย เพิ่มขั้นตอนได้ไม่จำกัด แล้วติ๊กเมื่อทำเสร็จ เปอร์เซ็นต์จะคำนวณให้เอง";
      stepsBox.appendChild(emptySteps);
    }

    task.steps.forEach((step, stepIndex) => {
      const stepRow = document.createElement("div");
      stepRow.className = "group-step" + (step.done ? " done" : "");

      const check = document.createElement("input");
      check.type = "checkbox";
      check.checked = step.done;
      check.setAttribute("aria-label", "ติ๊กว่าขั้นตอนนี้เสร็จแล้ว");
      check.addEventListener("change", async () => {
        step.done = check.checked;
        await saveGroupTask(task);
        renderGroupTasks();
      });

      const stepName = document.createElement("span");
      stepName.className = "step-name";
      stepName.textContent = step.name;

      const stepOwner = document.createElement("span");
      stepOwner.className = "group-member " + memberColorClass(step.owner);
      stepOwner.textContent = step.owner;

      const deleteStep = document.createElement("button");
      deleteStep.textContent = "ลบ";
      deleteStep.className = "delete-btn";
      deleteStep.addEventListener("click", async () => {
        task.steps.splice(stepIndex, 1);
        await saveGroupTask(task);
        renderGroupTasks();
      });

      stepRow.append(check, stepName, stepOwner, deleteStep);
      stepsBox.appendChild(stepRow);
    });

    row.appendChild(stepsBox);

    if (task.steps.length > 0) {
      const remaining = task.steps.filter((step) => !step.done);
      const remainLine = document.createElement("p");
      remainLine.className = "group-remain" + (remaining.length === 0 ? " done" : "");
      remainLine.textContent =
        remaining.length === 0
          ? "เสร็จครบทุกขั้นตอนแล้ว!"
          : "งานที่ยังเหลือ " + remaining.length + " ขั้นตอน: " + remaining.map((step) => step.name).join(" · ");
      row.appendChild(remainLine);
    }

    const barRow = document.createElement("div");
    barRow.className = "group-bar-row";

    const barArea = document.createElement("div");
    barArea.className = "group-bar";
    const bar = document.createElement("div");
    bar.className = "group-bar-fill";
    bar.style.width = progress + "%";
    barArea.appendChild(bar);

    const pct = document.createElement("span");
    pct.className = "group-pct";
    pct.textContent = progress + "%";

    const taskIndex = groupTasks.indexOf(task);
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "ลบ";
    deleteButton.className = "delete-btn";
    deleteButton.addEventListener("click", async () => {
      await api("/api/group-tasks/" + task.id, { method: "DELETE" });
      groupTasks = groupTasks.filter((entry) => entry.id !== task.id);
      renderGroupTasks();
    });

    barRow.append(barArea, pct, deleteButton);
    row.appendChild(barRow);

    const stepForm = document.createElement("form");
    stepForm.className = "step-form";

    const nameWrap = document.createElement("label");
    const nameLabel = document.createElement("span");
    nameLabel.textContent = "ขั้นตอนย่อย";
    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.placeholder = "เช่น หาข้อมูล / ทำสไลด์ / ส่งไฟล์";
    nameWrap.append(nameLabel, nameInput);

    const ownerWrap = document.createElement("label");
    const ownerLabel = document.createElement("span");
    ownerLabel.textContent = "ผู้รับผิดชอบขั้นตอน";
    const ownerInput = document.createElement("input");
    ownerInput.type = "text";
    ownerInput.placeholder = "ชื่อสมาชิก";
    ownerWrap.append(ownerLabel, ownerInput);

    const addButton = document.createElement("button");
    addButton.type = "submit";
    addButton.textContent = "เพิ่มขั้นตอน";

    stepForm.append(nameWrap, ownerWrap, addButton);
    stepForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const name = nameInput.value.trim();
      if (!name) return;
      task.steps.push({
        name,
        owner: ownerInput.value.trim() || "ยังไม่ได้มอบหมาย",
        done: false,
      });
      await saveGroupTask(task);
      renderGroupTasks();
    });

    row.appendChild(stepForm);

    return row;
  }

  function updateGroupTotal() {
    let total = 0;
    groupTasks.forEach((task) => {
      total += taskProgress(task);
    });
    total = groupTasks.length === 0 ? 0 : Math.round(total / groupTasks.length);
    groupTotalBar.style.width = total + "%";
    groupTotalText.textContent = "ความคืบหน้ารวมทั้งกลุ่ม " + total + "%";
  }

  async function loadGroupTasks() {
    groupTasks = await api("/api/group-tasks");
    renderGroupTasks();
  }

  loadGroupTasks();
}

// ---------- หน้า เกมต่อภาพความรู้ ----------

if (document.getElementById("puzzle-board")) {
  const puzzlePictures = [
    {
      name: "ระบบสุริยะ",
      categories: ["อวกาศ"],
      fact: "โลกของเราเป็นดาวเคราะห์ดวงที่ 3 นับจากดวงอาทิตย์ และใช้เวลาประมาณ 365 วันโคจรรอบดวงอาทิตย์ 1 รอบ",
      svg: `<svg viewBox="0 0 360 240" preserveAspectRatio="none" role="img" aria-label="ระบบสุริยะการ์ตูนน่ารัก มีดวงอาทิตย์และดาวเคราะห์">
        <defs>
          <linearGradient id="ssBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#17173f"/>
            <stop offset="0.55" stop-color="#3b2a78"/>
            <stop offset="1" stop-color="#7b4bb7"/>
          </linearGradient>
          <radialGradient id="ssSun" cx="0.4" cy="0.35" r="0.75">
            <stop offset="0" stop-color="#fff6c7"/>
            <stop offset="1" stop-color="#ffb703"/>
          </radialGradient>
          <linearGradient id="ssJup" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#ffe0ad"/>
            <stop offset="1" stop-color="#e8a86b"/>
          </linearGradient>
        </defs>
        <rect width="360" height="240" fill="url(#ssBg)"/>
        <g fill="#ffffff" opacity="0.85">
          <circle cx="24" cy="28" r="1.5"/><circle cx="102" cy="18" r="1.2"/>
          <circle cx="166" cy="40" r="1.6"/><circle cx="238" cy="22" r="1.2"/>
          <circle cx="304" cy="36" r="1.5"/><circle cx="342" cy="86" r="1.1"/>
          <circle cx="132" cy="86" r="1.1"/><circle cx="212" cy="78" r="1"/>
          <circle cx="300" cy="112" r="1.2"/><circle cx="24" cy="150" r="1"/>
        </g>
        <g fill="#ffe9a8" opacity="0.9">
          <path d="M118 22 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 z"/>
          <path d="M330 48 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 z"/>
          <path d="M210 190 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 z"/>
        </g>
        <text x="180" y="28" font-family="Mali, sans-serif" font-size="15" font-weight="700" fill="#ffffff" text-anchor="middle">ระบบสุริยะ</text>
        <circle cx="60" cy="96" r="42" fill="#ffb703" opacity="0.16"/>
        <g stroke="#ffd166" stroke-width="3" stroke-linecap="round">
          <line x1="60" y1="49" x2="60" y2="58"/>
          <line x1="60" y1="134" x2="60" y2="143"/>
          <line x1="13" y1="96" x2="22" y2="96"/>
          <line x1="98" y1="96" x2="107" y2="96"/>
          <line x1="27" y1="63" x2="34" y2="70"/>
          <line x1="86" y1="122" x2="93" y2="129"/>
          <line x1="93" y1="63" x2="86" y2="70"/>
          <line x1="34" y1="122" x2="27" y2="129"/>
        </g>
        <circle cx="60" cy="96" r="30" fill="url(#ssSun)"/>
        <circle cx="50" cy="92" r="3.5" fill="#7a4a00"/>
        <circle cx="70" cy="92" r="3.5" fill="#7a4a00"/>
        <circle cx="61" cy="91" r="1.2" fill="#ffffff"/>
        <circle cx="51" cy="91" r="1.2" fill="#ffffff"/>
        <ellipse cx="42" cy="102" rx="5" ry="3" fill="#ff8fb0" opacity="0.75"/>
        <ellipse cx="78" cy="102" rx="5" ry="3" fill="#ff8fb0" opacity="0.75"/>
        <path d="M53 104 Q60 111 67 104" fill="none" stroke="#7a4a00" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="28" y="140" width="64" height="17" rx="8.5" fill="#ffffff" opacity="0.14"/>
        <text x="60" y="152" font-family="Mali, sans-serif" font-size="8.5" font-weight="600" fill="#ffffff" text-anchor="middle">ดวงอาทิตย์</text>
        <ellipse cx="210" cy="160" rx="132" ry="40" fill="none" stroke="#ffffff" stroke-width="1" stroke-dasharray="4 6" opacity="0.16"/>
        <g font-family="Mali, sans-serif">
          <circle cx="110" cy="160" r="8" fill="#cfc9e8"/>
          <circle cx="108" cy="158" r="1.4" fill="#4a3b63"/><circle cx="113" cy="158" r="1.4" fill="#4a3b63"/>
          <path d="M109 162 Q110.5 163.5 112 162" fill="none" stroke="#4a3b63" stroke-width="0.9" stroke-linecap="round"/>
          <circle cx="138" cy="160" r="10" fill="#ffcf87"/>
          <circle cx="135" cy="158" r="1.6" fill="#7a4a00"/><circle cx="141" cy="158" r="1.6" fill="#7a4a00"/>
          <path d="M136 162.5 Q138 164.5 140 162.5" fill="none" stroke="#7a4a00" stroke-width="1" stroke-linecap="round"/>
          <circle cx="168" cy="160" r="12" fill="#5cb8ff"/>
          <ellipse cx="164" cy="156" rx="5" ry="3.5" fill="#6fd38a" transform="rotate(-18 164 156)"/>
          <ellipse cx="172" cy="164" rx="4.5" ry="3" fill="#6fd38a" transform="rotate(18 172 164)"/>
          <circle cx="164" cy="158" r="1.7" fill="#173c66"/><circle cx="173" cy="158" r="1.7" fill="#173c66"/>
          <path d="M166 162.5 Q168.5 164.8 171 162.5" fill="none" stroke="#173c66" stroke-width="1.1" stroke-linecap="round"/>
          <circle cx="198" cy="160" r="9" fill="#ff8a7a"/>
          <circle cx="195" cy="158.5" r="1.5" fill="#6d2a20"/><circle cx="201" cy="158.5" r="1.5" fill="#6d2a20"/>
          <path d="M196 162.5 Q198 164 200 162.5" fill="none" stroke="#6d2a20" stroke-width="0.9" stroke-linecap="round"/>
          <circle cx="240" cy="160" r="17" fill="url(#ssJup)"/>
          <path d="M224 154 Q240 160 256 154" fill="none" stroke="#d99a5b" stroke-width="2.5" opacity="0.7"/>
          <path d="M225 166 Q240 171 255 165" fill="none" stroke="#d99a5b" stroke-width="2" opacity="0.6"/>
          <circle cx="235" cy="159" r="2" fill="#6d3f1e"/><circle cx="246" cy="159" r="2" fill="#6d3f1e"/>
          <ellipse cx="231" cy="164" rx="3" ry="1.8" fill="#ff9ec4" opacity="0.7"/>
          <ellipse cx="250" cy="164" rx="3" ry="1.8" fill="#ff9ec4" opacity="0.7"/>
          <path d="M237 164 Q240.5 167 244 164" fill="none" stroke="#6d3f1e" stroke-width="1.3" stroke-linecap="round"/>
          <ellipse cx="300" cy="162" rx="24" ry="7" fill="none" stroke="#ffd166" stroke-width="4" transform="rotate(-18 300 160)"/>
          <circle cx="300" cy="160" r="13" fill="#ffe08a"/>
          <circle cx="296" cy="158" r="1.8" fill="#7a5a12"/><circle cx="304" cy="158" r="1.8" fill="#7a5a12"/>
          <path d="M297 162.5 Q300 165 303 162.5" fill="none" stroke="#7a5a12" stroke-width="1.1" stroke-linecap="round"/>
          <g font-size="6.5" fill="#ffffff" text-anchor="middle" opacity="0.92">
            <text x="110" y="188">ดาวพุธ</text>
            <text x="138" y="188">ดาวศุกร์</text>
            <text x="168" y="188">โลก</text>
            <text x="198" y="188">ดาวอังคาร</text>
            <text x="240" y="192">ดาวพฤหัสบดี</text>
            <text x="300" y="192">ดาวเสาร์</text>
          </g>
        </g>
        <text x="180" y="226" font-family="Mali, sans-serif" font-size="9" fill="#ffffff" opacity="0.75" text-anchor="middle">ดาวเคราะห์โคจรรอบดวงอาทิตย์</text>
      </svg>`,
    },
    {
      name: "วัฏจักรน้ำ",
      categories: ["โลก"],
      fact: "น้ำในทะเลระเหยขึ้นไปเป็นเมฆ ตกลงมาเป็นฝน แล้วไหลกลับสู่ทะเล วนแบบนี้ต่อเนื่องไม่มีวันหมด",
      svg: `<svg viewBox="0 0 360 240" preserveAspectRatio="none" role="img" aria-label="วัฏจักรน้ำการ์ตูนน่ารัก ทะเล เมฆ ฝน และน้ำไหลกลับสู่ทะเล">
        <defs>
          <linearGradient id="wcSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#a9e2ff"/>
            <stop offset="1" stop-color="#f1fbff"/>
          </linearGradient>
          <linearGradient id="wcSea" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="#57bdf2"/>
            <stop offset="1" stop-color="#398fe0"/>
          </linearGradient>
          <linearGradient id="wcCloud" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#ffffff"/>
            <stop offset="1" stop-color="#e4f4ff"/>
          </linearGradient>
        </defs>
        <rect width="360" height="240" fill="url(#wcSky)"/>
        <g fill="#ffe066">
          <circle cx="46" cy="48" r="19"/>
          <g stroke="#ffd43b" stroke-width="3" stroke-linecap="round">
            <line x1="46" y1="19" x2="46" y2="25"/>
            <line x1="46" y1="71" x2="46" y2="77"/>
            <line x1="17" y1="48" x2="23" y2="48"/>
            <line x1="69" y1="48" x2="75" y2="48"/>
            <line x1="26" y1="28" x2="31" y2="33"/>
            <line x1="61" y1="63" x2="66" y2="68"/>
            <line x1="66" y1="28" x2="61" y2="33"/>
            <line x1="31" y1="63" x2="26" y2="68"/>
          </g>
        </g>
        <circle cx="39" cy="46" r="2.4" fill="#a06a00"/><circle cx="53" cy="46" r="2.4" fill="#a06a00"/>
        <ellipse cx="34" cy="52" rx="3.5" ry="2.2" fill="#ffb0c8" opacity="0.8"/>
        <ellipse cx="58" cy="52" rx="3.5" ry="2.2" fill="#ffb0c8" opacity="0.8"/>
        <path d="M41 54 Q46 59 51 54" fill="none" stroke="#a06a00" stroke-width="2" stroke-linecap="round"/>
        <polygon points="246,180 292,108 338,180" fill="#84d6b0"/>
        <polygon points="276,136 292,108 308,136 298,132 292,142 286,132" fill="#ffffff"/>
        <path d="M0 178 Q30 166 60 178 T120 178 T180 178 T240 178 T300 178 T360 178 L360 240 L0 240 Z" fill="url(#wcSea)"/>
        <path d="M14 194 Q30 188 46 194 T78 194" fill="none" stroke="#bfe7ff" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
        <path d="M126 208 Q142 202 158 208 T190 208" fill="none" stroke="#bfe7ff" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
        <path d="M262 198 Q278 192 294 198 T326 198" fill="none" stroke="#bfe7ff" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
        <g fill="#ffffff" opacity="0.6">
          <circle cx="100" cy="220" r="2.5"/><circle cx="234" cy="224" r="2"/><circle cx="334" cy="214" r="2.5"/>
        </g>
        <g fill="#ffd166">
          <path d="M306 186 q12 -14 24 0 q-12 10 -24 0 z"/>
          <polygon points="330,186 340,178 338,190"/>
          <circle cx="315" cy="183" r="1.5" fill="#7a4a00"/>
        </g>
        <g fill="url(#wcCloud)">
          <ellipse cx="148" cy="62" rx="38" ry="22"/>
          <ellipse cx="122" cy="70" rx="22" ry="15"/>
          <ellipse cx="174" cy="70" rx="24" ry="16"/>
          <ellipse cx="246" cy="48" rx="28" ry="16"/>
          <ellipse cx="226" cy="54" rx="16" ry="11"/>
          <ellipse cx="266" cy="54" rx="17" ry="12"/>
        </g>
        <circle cx="140" cy="58" r="2.8" fill="#4a7a9e"/><circle cx="156" cy="58" r="2.8" fill="#4a7a9e"/>
        <ellipse cx="134" cy="65" rx="4" ry="2.4" fill="#ffb0c8" opacity="0.8"/>
        <ellipse cx="162" cy="65" rx="4" ry="2.4" fill="#ffb0c8" opacity="0.8"/>
        <path d="M143 66 Q148 71 153 66" fill="none" stroke="#4a7a9e" stroke-width="2" stroke-linecap="round"/>
        <circle cx="241" cy="46" r="2.2" fill="#4a7a9e"/><circle cx="253" cy="46" r="2.2" fill="#4a7a9e"/>
        <path d="M243 52 Q247 56 251 52" fill="none" stroke="#4a7a9e" stroke-width="1.6" stroke-linecap="round"/>
        <g fill="#5bc0ff">
          <path d="M126 88 q-5 9 0 13 q5 -4 0 -13"/>
          <path d="M144 96 q-5 9 0 13 q5 -4 0 -13"/>
          <path d="M162 88 q-5 9 0 13 q5 -4 0 -13"/>
          <path d="M180 96 q-5 9 0 13 q5 -4 0 -13"/>
        </g>
        <g fill="none" stroke="#2d8bd8" stroke-width="3" stroke-linecap="round">
          <path d="M72 164 Q58 122 104 84"/>
          <path d="M292 150 Q268 174 224 186"/>
        </g>
        <polygon points="108,79 96,80 103,91" fill="#2d8bd8"/>
        <polygon points="218,188 230,180 228,193" fill="#2d8bd8"/>
        <g font-family="Mali, sans-serif" font-size="8.5" font-weight="700" fill="#175b85" text-anchor="middle">
          <rect x="34" y="114" width="50" height="18" rx="9" fill="#ffffff" opacity="0.86"/>
          <text x="59" y="127">ระเหย</text>
          <rect x="166" y="26" width="40" height="18" rx="9" fill="#ffffff" opacity="0.86"/>
          <text x="186" y="39">เมฆ</text>
          <rect x="140" y="126" width="48" height="18" rx="9" fill="#ffffff" opacity="0.86"/>
          <text x="164" y="139">ฝนตก</text>
          <rect x="230" y="150" width="86" height="18" rx="9" fill="#ffffff" opacity="0.9"/>
          <text x="273" y="163">ไหลกลับทะเล</text>
        </g>
        <g fill="#ffffff" opacity="0.9">
          <circle cx="212" cy="56" r="1.4"/><circle cx="196" cy="44" r="1"/><circle cx="282" cy="72" r="1.2"/>
        </g>
      </svg>`,
    },
    {
      name: "ส่วนประกอบของดอกไม้",
      categories: ["พืช"],
      fact: "รากดูดน้ำและแร่ธาตุจากดิน ลำต้นส่งน้ำขึ้นไปเลี้ยงใบและดอก ส่วนใบทำแสงแดดเป็นอาหารได้เอง",
      svg: `<svg viewBox="0 0 360 240" preserveAspectRatio="none" role="img" aria-label="ส่วนประกอบของดอกไม้การ์ตูนน่ารัก ดอก ใบ ลำต้น ราก และดิน">
        <defs>
          <linearGradient id="flSky" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#e6fbef"/>
            <stop offset="1" stop-color="#fff1f8"/>
          </linearGradient>
          <linearGradient id="flPetal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#ffd0e5"/>
            <stop offset="1" stop-color="#ff8fbd"/>
          </linearGradient>
          <linearGradient id="flSoil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#d9a375"/>
            <stop offset="1" stop-color="#b47a4f"/>
          </linearGradient>
        </defs>
        <rect width="360" height="240" fill="url(#flSky)"/>
        <g fill="#ffffff" opacity="0.55">
          <circle cx="42" cy="42" r="18"/><circle cx="24" cy="58" r="12"/><circle cx="60" cy="58" r="13"/>
          <circle cx="322" cy="54" r="14"/><circle cx="338" cy="66" r="10"/><circle cx="306" cy="66" r="11"/>
        </g>
        <g fill="#ffe066">
          <path d="M300 30 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 z"/>
          <path d="M48 108 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 z"/>
        </g>
        <path d="M0 188 Q90 176 180 186 T360 184 L360 240 L0 240 Z" fill="url(#flSoil)"/>
        <g fill="#e3b58a" opacity="0.8">
          <circle cx="36" cy="212" r="3"/><circle cx="110" cy="224" r="2.5"/><circle cx="304" cy="216" r="3"/>
          <circle cx="338" cy="204" r="2"/><circle cx="252" cy="228" r="2.5"/>
        </g>
        <g stroke="#fff4e8" stroke-width="3" stroke-linecap="round" fill="none">
          <path d="M180 188 C176 200 162 208 150 214"/>
          <path d="M180 188 C184 202 196 208 208 216"/>
          <path d="M180 188 C180 202 178 212 176 222"/>
          <path d="M180 188 C192 196 204 198 214 204"/>
          <path d="M180 188 C168 196 156 198 146 204"/>
        </g>
        <path d="M180 188 Q174 140 180 96" fill="none" stroke="#5fc478" stroke-width="8" stroke-linecap="round"/>
        <ellipse cx="140" cy="136" rx="28" ry="12" fill="#7bd88f" transform="rotate(-22 140 136)"/>
        <path d="M116 146 Q140 136 164 128" fill="none" stroke="#5cbb72" stroke-width="2" stroke-linecap="round"/>
        <circle cx="132" cy="134" r="1.6" fill="#2e6b3d"/><circle cx="145" cy="131" r="1.6" fill="#2e6b3d"/>
        <path d="M134 138 Q138 141 143 138" fill="none" stroke="#2e6b3d" stroke-width="1.2" stroke-linecap="round"/>
        <ellipse cx="222" cy="154" rx="26" ry="11" fill="#6fd184" transform="rotate(-16 222 154)"/>
        <path d="M198 160 Q222 154 246 148" fill="none" stroke="#53b66a" stroke-width="2" stroke-linecap="round"/>
        <circle cx="216" cy="152" r="1.5" fill="#2e6b3d"/><circle cx="228" cy="149" r="1.5" fill="#2e6b3d"/>
        <path d="M218 156 Q222 158.5 226 156" fill="none" stroke="#2e6b3d" stroke-width="1.1" stroke-linecap="round"/>
        <g fill="url(#flPetal)" stroke="#ff7eb3" stroke-width="1">
          <ellipse cx="180" cy="45" rx="17" ry="25"/>
          <ellipse cx="180" cy="45" rx="17" ry="25" transform="rotate(45 180 80)"/>
          <ellipse cx="180" cy="45" rx="17" ry="25" transform="rotate(90 180 80)"/>
          <ellipse cx="180" cy="45" rx="17" ry="25" transform="rotate(135 180 80)"/>
          <ellipse cx="180" cy="45" rx="17" ry="25" transform="rotate(180 180 80)"/>
          <ellipse cx="180" cy="45" rx="17" ry="25" transform="rotate(225 180 80)"/>
          <ellipse cx="180" cy="45" rx="17" ry="25" transform="rotate(270 180 80)"/>
          <ellipse cx="180" cy="45" rx="17" ry="25" transform="rotate(315 180 80)"/>
        </g>
        <circle cx="180" cy="80" r="20" fill="#ffd95e" stroke="#f4b93a" stroke-width="2"/>
        <circle cx="173" cy="77" r="2.6" fill="#7a4a00"/><circle cx="187" cy="77" r="2.6" fill="#7a4a00"/>
        <ellipse cx="167" cy="83" rx="3.5" ry="2.2" fill="#ff9ec4" opacity="0.8"/>
        <ellipse cx="193" cy="83" rx="3.5" ry="2.2" fill="#ff9ec4" opacity="0.8"/>
        <path d="M174 86 Q180 92 186 86" fill="none" stroke="#7a4a00" stroke-width="2" stroke-linecap="round"/>
        <g stroke="#ff8fbd" stroke-width="1.5" stroke-dasharray="3 3" fill="none">
          <line x1="228" y1="58" x2="270" y2="44"/>
          <line x1="110" y1="148" x2="128" y2="146"/>
          <line x1="192" y1="132" x2="248" y2="128"/>
          <line x1="208" y1="212" x2="252" y2="206"/>
          <line x1="88" y1="216" x2="120" y2="214"/>
        </g>
        <g font-family="Mali, sans-serif" font-size="10" font-weight="700" fill="#5b3a63" text-anchor="middle">
          <rect x="274" y="28" width="50" height="22" rx="11" fill="#ffffff" opacity="0.92"/>
          <text x="299" y="43">ดอก</text>
          <rect x="58" y="126" width="42" height="22" rx="11" fill="#ffffff" opacity="0.92"/>
          <text x="79" y="141">ใบ</text>
          <rect x="250" y="114" width="58" height="22" rx="11" fill="#ffffff" opacity="0.92"/>
          <text x="279" y="129">ลำต้น</text>
          <rect x="258" y="196" width="50" height="22" rx="11" fill="#ffffff" opacity="0.92"/>
          <text x="283" y="211">ราก</text>
          <rect x="52" y="202" width="50" height="22" rx="11" fill="#ffffff" opacity="0.92"/>
          <text x="77" y="217">ดิน</text>
        </g>
      </svg>`,
    },
    {
      name: "สีรุ้งเจ็ดสี",
      categories: ["แสงสี"],
      fact: "สีรุ้งเกิดเมื่อแสงแดดผ่านหยดน้ำในอากาศแล้วแยกออกเป็น 7 สี คือ แดง ส้ม เหลือง เขียว ฟ้า น้ำเงิน ม่วง",
      svg: `<svg viewBox="0 0 360 240" preserveAspectRatio="none" role="img" aria-label="สีรุ้งเจ็ดสีการ์ตูนน่ารัก แดง ส้ม เหลือง เขียว ฟ้า น้ำเงิน ม่วง">
        <defs>
          <linearGradient id="rbSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#d9f2ff"/>
            <stop offset="1" stop-color="#ffeaf6"/>
          </linearGradient>
          <linearGradient id="rbCloud" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#ffffff"/>
            <stop offset="1" stop-color="#e9f5ff"/>
          </linearGradient>
        </defs>
        <rect width="360" height="240" fill="url(#rbSky)"/>
        <g fill="#ffe066" opacity="0.9">
          <path d="M318 30 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 z"/>
          <path d="M90 176 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 z"/>
        </g>
        <g fill="#ffb3d1" opacity="0.8">
          <circle cx="36" cy="70" r="2"/><circle cx="74" cy="104" r="1.5"/><circle cx="326" cy="108" r="2"/>
          <circle cx="150" cy="152" r="1.5"/><circle cx="214" cy="152" r="1.5"/>
        </g>
        <rect x="110" y="12" width="140" height="24" rx="12" fill="#ffffff" opacity="0.86"/>
        <text x="180" y="28" font-family="Mali, sans-serif" font-size="12" font-weight="700" fill="#6b4c8a" text-anchor="middle">🌈 สีรุ้งเจ็ดสี</text>
        <g fill="none" stroke-width="13">
          <path d="M40 186 A140 140 0 0 1 320 186" stroke="#ff8fab"/>
          <path d="M53 186 A127 127 0 0 1 307 186" stroke="#ffb07c"/>
          <path d="M66 186 A114 114 0 0 1 294 186" stroke="#ffe07d"/>
          <path d="M79 186 A101 101 0 0 1 281 186" stroke="#9be8b0"/>
          <path d="M92 186 A88 88 0 0 1 268 186" stroke="#7cd6f5"/>
          <path d="M105 186 A75 75 0 0 1 255 186" stroke="#8fa4ff"/>
          <path d="M118 186 A62 62 0 0 1 242 186" stroke="#c8a2ff"/>
        </g>
        <g fill="url(#rbCloud)">
          <ellipse cx="44" cy="178" rx="34" ry="21"/>
          <ellipse cx="20" cy="187" rx="20" ry="14"/>
          <ellipse cx="68" cy="187" rx="22" ry="15"/>
          <ellipse cx="44" cy="192" rx="31" ry="13"/>
          <ellipse cx="316" cy="178" rx="34" ry="21"/>
          <ellipse cx="292" cy="187" rx="22" ry="15"/>
          <ellipse cx="340" cy="187" rx="20" ry="14"/>
          <ellipse cx="316" cy="192" rx="31" ry="13"/>
        </g>
        <g>
          <circle cx="35" cy="175" r="2.6" fill="#4a7a9e"/><circle cx="51" cy="175" r="2.6" fill="#4a7a9e"/>
          <ellipse cx="30" cy="181" rx="3.5" ry="2.2" fill="#ffb0c8" opacity="0.8"/>
          <ellipse cx="56" cy="181" rx="3.5" ry="2.2" fill="#ffb0c8" opacity="0.8"/>
          <path d="M37 182 Q43 187 49 182" fill="none" stroke="#4a7a9e" stroke-width="1.8" stroke-linecap="round"/>
          <circle cx="307" cy="175" r="2.6" fill="#4a7a9e"/><circle cx="323" cy="175" r="2.6" fill="#4a7a9e"/>
          <ellipse cx="302" cy="181" rx="3.5" ry="2.2" fill="#ffb0c8" opacity="0.8"/>
          <ellipse cx="328" cy="181" rx="3.5" ry="2.2" fill="#ffb0c8" opacity="0.8"/>
          <path d="M309 182 Q315 187 321 182" fill="none" stroke="#4a7a9e" stroke-width="1.8" stroke-linecap="round"/>
        </g>
        <g font-family="Mali, sans-serif" font-size="8" font-weight="700" text-anchor="middle">
          <rect x="21" y="208" width="42" height="17" rx="8.5" fill="#ffd6de" stroke="#ff9cb4" stroke-width="1"/>
          <text x="42" y="220" fill="#b23a55">แดง</text>
          <rect x="67" y="208" width="42" height="17" rx="8.5" fill="#ffe0c2" stroke="#ffb98a" stroke-width="1"/>
          <text x="88" y="220" fill="#a55a1e">ส้ม</text>
          <rect x="113" y="208" width="42" height="17" rx="8.5" fill="#fff4b8" stroke="#f2d45c" stroke-width="1"/>
          <text x="134" y="220" fill="#8a6d1e">เหลือง</text>
          <rect x="159" y="208" width="42" height="17" rx="8.5" fill="#d3f5d9" stroke="#8bdc9c" stroke-width="1"/>
          <text x="180" y="220" fill="#2f7a45">เขียว</text>
          <rect x="205" y="208" width="42" height="17" rx="8.5" fill="#cdefff" stroke="#86d2f2" stroke-width="1"/>
          <text x="226" y="220" fill="#1f6f99">ฟ้า</text>
          <rect x="251" y="208" width="42" height="17" rx="8.5" fill="#d5ddff" stroke="#96a8f0" stroke-width="1"/>
          <text x="272" y="220" fill="#3449a8">น้ำเงิน</text>
          <rect x="297" y="208" width="42" height="17" rx="8.5" fill="#e8d9ff" stroke="#b795e8" stroke-width="1"/>
          <text x="318" y="220" fill="#6d3fb0">ม่วง</text>
        </g>
        <text x="180" y="238" font-family="Mali, sans-serif" font-size="7.5" fill="#7a6b93" text-anchor="middle">แสงแดดผ่านหยดน้ำแล้วแยกเป็น 7 สี</text>
      </svg>`,
    },
    {
      name: "วงจรชีวิตผีเสื้อ",
      categories: ["สัตว์ต่างๆ"],
      fact: "ผีเสื้อเริ่มจากไข่ ฟักออกมาเป็นหนอนกินใบไม้จนโต แล้วเข้าดักแด้ ก่อนกลายเป็นผีเสื้อเต็มวัยและออกวางไข่ต่อ วนแบบนี้เรื่อยไป",
      svg: `<svg viewBox="0 0 360 240" preserveAspectRatio="none" role="img" aria-label="วงจรชีวิตผีเสื้อการ์ตูนน่ารัก ไข่ หนอน ดักแด้ ผีเสื้อ">
        <defs>
          <linearGradient id="bfBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#effff4"/>
            <stop offset="1" stop-color="#fff2fa"/>
          </linearGradient>
          <linearGradient id="bfLeaf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#b8f0c0"/>
            <stop offset="1" stop-color="#6fd486"/>
          </linearGradient>
          <linearGradient id="bfChrys" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#ffe1a8"/>
            <stop offset="1" stop-color="#d9a06b"/>
          </linearGradient>
          <linearGradient id="bfWingPink" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#ffd1e8"/>
            <stop offset="1" stop-color="#ff8fc4"/>
          </linearGradient>
        </defs>
        <rect width="360" height="240" fill="url(#bfBg)"/>
        <g fill="#ffffff" opacity="0.7">
          <circle cx="30" cy="30" r="12"/><circle cx="44" cy="34" r="9"/><circle cx="20" cy="38" r="8"/>
          <circle cx="330" cy="34" r="11"/><circle cx="344" cy="40" r="8"/>
        </g>
        <g fill="#ffe066">
          <path d="M170 26 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 z"/>
          <path d="M332 190 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 z"/>
        </g>
        <ellipse cx="80" cy="78" rx="36" ry="15" fill="url(#bfLeaf)" transform="rotate(-12 80 78)"/>
        <path d="M46 86 Q80 76 114 68" fill="none" stroke="#4fb86a" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
        <ellipse cx="80" cy="64" rx="13" ry="17" fill="#fffdf8" stroke="#e3d6ff" stroke-width="2"/>
        <g fill="#d9ccff">
          <circle cx="74" cy="55" r="2"/><circle cx="86" cy="60" r="1.8"/><circle cx="77" cy="70" r="1.8"/>
        </g>
        <circle cx="75" cy="63" r="1.6" fill="#5b4a7a"/><circle cx="85" cy="63" r="1.6" fill="#5b4a7a"/>
        <ellipse cx="71" cy="68" rx="2.5" ry="1.5" fill="#ffb0c8" opacity="0.8"/>
        <ellipse cx="89" cy="68" rx="2.5" ry="1.5" fill="#ffb0c8" opacity="0.8"/>
        <path d="M77 68 Q80 71 83 68" fill="none" stroke="#5b4a7a" stroke-width="1.2" stroke-linecap="round"/>
        <ellipse cx="262" cy="80" rx="40" ry="13" fill="url(#bfLeaf)" transform="rotate(6 262 80)"/>
        <g>
          <circle cx="226" cy="62" r="9.5" fill="#8edc8f"/>
          <circle cx="240" cy="58" r="10" fill="#6ccf7b"/>
          <circle cx="255" cy="58" r="10.5" fill="#8edc8f"/>
          <circle cx="269" cy="60" r="9.5" fill="#6ccf7b"/>
        </g>
        <path d="M284 46 Q278 36 272 34" fill="none" stroke="#4b9a5a" stroke-width="2" stroke-linecap="round"/>
        <path d="M292 46 Q298 36 304 34" fill="none" stroke="#4b9a5a" stroke-width="2" stroke-linecap="round"/>
        <circle cx="272" cy="34" r="2.5" fill="#ff9ec4"/><circle cx="304" cy="34" r="2.5" fill="#ff9ec4"/>
        <circle cx="286" cy="58" r="14" fill="#5fc472"/>
        <circle cx="281" cy="55" r="2.4" fill="#ffffff"/><circle cx="293" cy="55" r="2.4" fill="#ffffff"/>
        <circle cx="281" cy="55" r="1.2" fill="#254a2c"/><circle cx="293" cy="55" r="1.2" fill="#254a2c"/>
        <ellipse cx="276" cy="61" rx="3" ry="1.8" fill="#ffb0c8" opacity="0.75"/>
        <ellipse cx="298" cy="61" rx="3" ry="1.8" fill="#ffb0c8" opacity="0.75"/>
        <path d="M282 63 Q287 67 292 63" fill="none" stroke="#254a2c" stroke-width="1.5" stroke-linecap="round"/>
        <g stroke="#a97b4e" stroke-width="4" stroke-linecap="round" fill="none">
          <path d="M336 138 Q318 142 300 146"/>
          <path d="M318 142 Q326 134 332 128"/>
        </g>
        <ellipse cx="296" cy="170" rx="12" ry="24" fill="url(#bfChrys)" stroke="#a97b4e" stroke-width="1.5" transform="rotate(8 296 170)"/>
        <path d="M287 160 Q296 165 305 160" fill="none" stroke="#b98a5c" stroke-width="1.2" opacity="0.7"/>
        <path d="M287 178 Q296 183 305 178" fill="none" stroke="#b98a5c" stroke-width="1.2" opacity="0.7"/>
        <path d="M291 168 Q293 170 295 168" fill="none" stroke="#6b4a2a" stroke-width="1.3" stroke-linecap="round"/>
        <path d="M298 169 Q300 171 302 169" fill="none" stroke="#6b4a2a" stroke-width="1.3" stroke-linecap="round"/>
        <path d="M294 174 Q296.5 176.5 299 174" fill="none" stroke="#6b4a2a" stroke-width="1.2" stroke-linecap="round"/>
        <g>
          <ellipse cx="64" cy="152" rx="26" ry="22" fill="url(#bfWingPink)" transform="rotate(-20 64 152)"/>
          <ellipse cx="112" cy="152" rx="26" ry="22" fill="url(#bfWingPink)" transform="rotate(20 112 152)"/>
          <ellipse cx="70" cy="184" rx="18" ry="15" fill="#c9b6ff" transform="rotate(15 70 184)"/>
          <ellipse cx="106" cy="184" rx="18" ry="15" fill="#c9b6ff" transform="rotate(-15 106 184)"/>
          <circle cx="58" cy="146" r="4" fill="#fff7d6"/><circle cx="118" cy="146" r="4" fill="#fff7d6"/>
          <circle cx="68" cy="188" r="2.5" fill="#fff7d6"/><circle cx="108" cy="188" r="2.5" fill="#fff7d6"/>
        </g>
        <path d="M84 142 Q77 130 70 128" fill="none" stroke="#5b4a7a" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M92 142 Q99 130 106 128" fill="none" stroke="#5b4a7a" stroke-width="1.6" stroke-linecap="round"/>
        <circle cx="70" cy="128" r="2.2" fill="#ffb3d1"/><circle cx="106" cy="128" r="2.2" fill="#ffb3d1"/>
        <ellipse cx="88" cy="172" rx="5" ry="18" fill="#5b4a7a"/>
        <circle cx="88" cy="150" r="8.5" fill="#6d5a93"/>
        <circle cx="85" cy="149" r="1.5" fill="#ffffff"/><circle cx="91" cy="149" r="1.5" fill="#ffffff"/>
        <path d="M85 154 Q88 157 91 154" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round"/>
        <g fill="none" stroke="#7da2ff" stroke-width="3" stroke-linecap="round">
          <path d="M124 48 Q180 26 232 46"/>
          <path d="M324 92 Q344 128 322 154"/>
          <path d="M240 196 Q180 218 124 198"/>
          <path d="M34 164 Q14 128 36 96"/>
        </g>
        <g fill="#7da2ff">
          <polygon points="242,49 228,43 230,57"/>
          <polygon points="319,162 311,148 328,150"/>
          <polygon points="116,195 128,188 127,202"/>
          <polygon points="39,88 29,102 44,102"/>
        </g>
        <g font-family="Mali, sans-serif" font-size="8.5" font-weight="700" fill="#5b3a63" text-anchor="middle">
          <rect x="50" y="96" width="60" height="18" rx="9" fill="#ffffff" stroke="#d9ccff" stroke-width="1"/>
          <text x="80" y="109">1 ไข่</text>
          <rect x="224" y="96" width="72" height="18" rx="9" fill="#ffffff" stroke="#bfeccb" stroke-width="1"/>
          <text x="260" y="109">2 หนอน</text>
          <rect x="248" y="200" width="76" height="18" rx="9" fill="#ffffff" stroke="#f0cf9f" stroke-width="1"/>
          <text x="286" y="213">3 ดักแด้</text>
          <rect x="54" y="206" width="68" height="18" rx="9" fill="#ffffff" stroke="#e2d6ff" stroke-width="1"/>
          <text x="88" y="219">4 ผีเสื้อ</text>
        </g>
      </svg>`,
    },
    {
      name: "สามสถานะของน้ำ",
      categories: ["วิทยาศาสตร์"],
      fact: "น้ำมี 3 สถานะ คือ ของแข็ง (น้ำแข็ง) ของเหลว (น้ำ) และแก๊ส (ไอน้ำ) อุ่นขึ้นน้ำจะหลอมเหลวและระเหยเป็นไอ เย็นลงไอน้ำจะกลั่นตัวและแข็งตัวเป็นน้ำแข็งได้",
      svg: `<svg viewBox="0 0 360 240" preserveAspectRatio="none" role="img" aria-label="สามสถานะของน้ำการ์ตูนน่ารัก น้ำแข็ง น้ำ และไอน้ำ">
        <defs>
          <linearGradient id="swBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#dff4ff"/>
            <stop offset="1" stop-color="#f7fdff"/>
          </linearGradient>
          <linearGradient id="swIce" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#e8faff"/>
            <stop offset="1" stop-color="#8ed8ff"/>
          </linearGradient>
          <linearGradient id="swWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#8fdcff"/>
            <stop offset="1" stop-color="#3aa8ef"/>
          </linearGradient>
          <linearGradient id="swSteam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#ffffff"/>
            <stop offset="1" stop-color="#dff3ff"/>
          </linearGradient>
        </defs>
        <rect width="360" height="240" fill="url(#swBg)"/>
        <g fill="#c9ecff" opacity="0.55">
          <circle cx="20" cy="42" r="14"/><circle cx="34" cy="48" r="9"/>
          <circle cx="342" cy="190" r="16"/><circle cx="324" cy="198" r="10"/>
        </g>
        <g stroke="#8fd6fa" stroke-width="1.6" stroke-linecap="round">
          <line x1="28" y1="62" x2="28" y2="74"/><line x1="22" y1="68" x2="34" y2="68"/>
          <line x1="24" y1="64" x2="32" y2="72"/><line x1="32" y1="64" x2="24" y2="72"/>
        </g>
        <g fill="#ffe066">
          <path d="M96 96 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 z"/>
          <path d="M338 60 l1.2 3.5 3.5 1.2 -3.5 1.2 -1.2 3.5 -1.2 -3.5 -3.5 -1.2 3.5 -1.2 z"/>
        </g>
        <rect x="118" y="12" width="124" height="22" rx="11" fill="#ffffff" opacity="0.86"/>
        <text x="180" y="27" font-family="Mali, sans-serif" font-size="11" font-weight="700" fill="#175b85" text-anchor="middle">สามสถานะของน้ำ</text>
        <g>
          <polygon points="36,108 48,96 102,96 90,108" fill="#eafaff"/>
          <polygon points="90,108 102,96 102,144 90,158" fill="#a7e3ff"/>
          <rect x="36" y="108" width="54" height="50" rx="10" fill="url(#swIce)" stroke="#ffffff" stroke-width="1.5"/>
          <path d="M44 119 Q50 114 58 115" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.85"/>
          <circle cx="52" cy="132" r="2.6" fill="#175b85"/><circle cx="74" cy="132" r="2.6" fill="#175b85"/>
          <circle cx="51" cy="131" r="0.9" fill="#ffffff"/><circle cx="73" cy="131" r="0.9" fill="#ffffff"/>
          <ellipse cx="45" cy="140" rx="4" ry="2.3" fill="#ff9ec4" opacity="0.75"/>
          <ellipse cx="81" cy="140" rx="4" ry="2.3" fill="#ff9ec4" opacity="0.75"/>
          <path d="M57 140 Q63 146 69 140" fill="none" stroke="#175b85" stroke-width="2" stroke-linecap="round"/>
        </g>
        <g>
          <path d="M156 100 L156 150 Q156 162 168 162 L192 162 Q204 162 204 150 L204 100 Z" fill="#ffffff" opacity="0.55" stroke="#8fd4f5" stroke-width="2.5"/>
          <path d="M159 122 Q170 114 180 118 Q192 122 201 118 L201 150 Q201 159 192 159 L168 159 Q159 159 159 150 Z" fill="url(#swWater)"/>
          <path d="M164 125 Q172 120 180 124 T198 123" fill="none" stroke="#c9efff" stroke-width="2" stroke-linecap="round" opacity="0.85"/>
          <line x1="164" y1="108" x2="164" y2="115" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.85"/>
          <circle cx="173" cy="137" r="2.4" fill="#0c5a8a"/><circle cx="187" cy="137" r="2.4" fill="#0c5a8a"/>
          <circle cx="172" cy="136" r="0.8" fill="#ffffff"/><circle cx="186" cy="136" r="0.8" fill="#ffffff"/>
          <ellipse cx="166" cy="144" rx="3.5" ry="2" fill="#ffb0c8" opacity="0.8"/>
          <ellipse cx="194" cy="144" rx="3.5" ry="2" fill="#ffb0c8" opacity="0.8"/>
          <path d="M175 143 Q180 148 185 143" fill="none" stroke="#0c5a8a" stroke-width="1.8" stroke-linecap="round"/>
        </g>
        <g>
          <circle cx="300" cy="132" r="32" fill="#ffffff" opacity="0.35"/>
          <g fill="url(#swSteam)" stroke="#d6f0ff" stroke-width="1">
            <ellipse cx="300" cy="138" rx="24" ry="16"/>
            <circle cx="282" cy="132" r="14"/>
            <circle cx="302" cy="122" r="18"/>
            <circle cx="320" cy="134" r="13"/>
          </g>
          <circle cx="293" cy="133" r="2.4" fill="#5b6b8c"/><circle cx="307" cy="133" r="2.4" fill="#5b6b8c"/>
          <circle cx="292" cy="132" r="0.8" fill="#ffffff"/><circle cx="306" cy="132" r="0.8" fill="#ffffff"/>
          <ellipse cx="286" cy="140" rx="3.2" ry="2" fill="#ffb3d1" opacity="0.75"/>
          <ellipse cx="314" cy="140" rx="3.2" ry="2" fill="#ffb3d1" opacity="0.75"/>
          <path d="M296 139 Q300 143 304 139" fill="none" stroke="#5b6b8c" stroke-width="1.8" stroke-linecap="round"/>
          <g fill="none" stroke="#9fdcff" stroke-width="2.4" stroke-linecap="round">
            <path d="M288 96 Q284 88 289 82 Q294 76 290 68"/>
            <path d="M301 96 Q297 86 302 80 Q307 74 303 66"/>
            <path d="M314 96 Q310 88 315 82 Q320 76 316 70"/>
          </g>
        </g>
        <g stroke="#3a9fe0" stroke-width="3" stroke-linecap="round">
          <line x1="98" y1="112" x2="136" y2="112"/>
          <line x1="148" y1="142" x2="110" y2="142"/>
          <line x1="212" y1="112" x2="252" y2="112"/>
          <line x1="264" y1="142" x2="224" y2="142"/>
        </g>
        <g fill="#3a9fe0">
          <polygon points="148,112 137,106 137,118"/>
          <polygon points="98,142 109,136 109,148"/>
          <polygon points="264,112 253,106 253,118"/>
          <polygon points="212,142 223,136 223,148"/>
        </g>
        <g font-family="Mali, sans-serif" font-size="7.5" font-weight="700" fill="#175b85" text-anchor="middle">
          <rect x="94" y="78" width="58" height="16" rx="8" fill="#ffffff" opacity="0.92" stroke="#bfe4fa" stroke-width="1"/>
          <text x="123" y="90">หลอมเหลว</text>
          <rect x="94" y="150" width="58" height="16" rx="8" fill="#ffffff" opacity="0.92" stroke="#bfe4fa" stroke-width="1"/>
          <text x="123" y="162">แข็งตัว</text>
          <rect x="209" y="78" width="60" height="16" rx="8" fill="#ffffff" opacity="0.92" stroke="#bfe4fa" stroke-width="1"/>
          <text x="239" y="90">ระเหย</text>
          <rect x="209" y="150" width="60" height="16" rx="8" fill="#ffffff" opacity="0.92" stroke="#bfe4fa" stroke-width="1"/>
          <text x="239" y="162">กลั่นตัว</text>
        </g>
        <g font-family="Mali, sans-serif" text-anchor="middle">
          <rect x="20" y="178" width="84" height="34" rx="14" fill="#ffffff" opacity="0.88" stroke="#b8e2ff" stroke-width="1"/>
          <text x="62" y="194" font-size="10.5" font-weight="700" fill="#175b85">น้ำแข็ง</text>
          <text x="62" y="207" font-size="8" fill="#5a7d99">ของแข็ง</text>
          <rect x="138" y="178" width="84" height="34" rx="14" fill="#ffffff" opacity="0.88" stroke="#b8e2ff" stroke-width="1"/>
          <text x="180" y="194" font-size="10.5" font-weight="700" fill="#175b85">น้ำ</text>
          <text x="180" y="207" font-size="8" fill="#5a7d99">ของเหลว</text>
          <rect x="256" y="178" width="84" height="34" rx="14" fill="#ffffff" opacity="0.88" stroke="#b8e2ff" stroke-width="1"/>
          <text x="298" y="194" font-size="10.5" font-weight="700" fill="#175b85">ไอน้ำ</text>
          <text x="298" y="207" font-size="8" fill="#5a7d99">แก๊ส</text>
        </g>
        <text x="180" y="232" font-family="Mali, sans-serif" font-size="8" fill="#5a7d99" text-anchor="middle">ความร้อนและความเย็นทำให้น้ำเปลี่ยนสถานะได้</text>
      </svg>`,
    },
    {
      name: "กิจวัตรประจำวัน",
      categories: ["กิจวัตรประจำวัน"],
      fact: "ตื่นนอนแต่เช้า แปรงฟัน รับประทานอาหารเช้า ไปเรียน อ่านหนังสือ และนอนให้ตรงเวลา ช่วยให้ร่างกายสดชื่นและมีสมาธิดี",
      svg: `<svg viewBox="0 0 360 240" preserveAspectRatio="none" role="img" aria-label="กิจวัตรประจำวันการ์ตูนน่ารัก ตื่นเช้า แปรงฟัน อ่านหนังสือ นอนหลับ">
        <defs>
          <linearGradient id="drBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#fff0e1"/>
            <stop offset="1" stop-color="#eae4ff"/>
          </linearGradient>
          <linearGradient id="drClock" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#ffffff"/>
            <stop offset="1" stop-color="#e4f1ff"/>
          </linearGradient>
        </defs>
        <rect width="360" height="240" fill="url(#drBg)"/>
        <g fill="#ffe066">
          <path d="M22 42 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 z"/>
          <path d="M332 34 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 z"/>
          <path d="M180 196 l1.2 3.5 3.5 1.2 -3.5 1.2 -1.2 3.5 -1.2 -3.5 -3.5 -1.2 3.5 -1.2 z"/>
        </g>
        <rect x="104" y="10" width="152" height="24" rx="12" fill="#ffffff" opacity="0.88"/>
        <text x="180" y="26" font-family="Mali, sans-serif" font-size="12" font-weight="700" fill="#6b4c8a" text-anchor="middle">กิจวัตรประจำวัน</text>
        <circle cx="62" cy="112" r="34" fill="#c9f2dd" stroke="#ffffff" stroke-width="3"/>
        <g>
          <circle cx="44" cy="86" r="7" fill="#ffb3c9" stroke="#d98aa4" stroke-width="1.5"/>
          <circle cx="80" cy="86" r="7" fill="#ffb3c9" stroke="#d98aa4" stroke-width="1.5"/>
          <line x1="48" y1="148" x2="42" y2="156" stroke="#7fb8a4" stroke-width="4" stroke-linecap="round"/>
          <line x1="76" y1="148" x2="82" y2="156" stroke="#7fb8a4" stroke-width="4" stroke-linecap="round"/>
          <circle cx="62" cy="112" r="21" fill="url(#drClock)" stroke="#7fb8a4" stroke-width="2.5"/>
          <line x1="62" y1="112" x2="62" y2="99" stroke="#4a6b63" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="62" y1="112" x2="72" y2="117" stroke="#4a6b63" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="55" cy="118" r="1.6" fill="#4a6b63"/><circle cx="69" cy="118" r="1.6" fill="#4a6b63"/>
          <path d="M58 122 Q62 125 66 122" fill="none" stroke="#4a6b63" stroke-width="1.3" stroke-linecap="round"/>
        </g>
        <circle cx="146" cy="112" r="34" fill="#ffd6e8" stroke="#ffffff" stroke-width="3"/>
        <g transform="rotate(-16 146 112)">
          <rect x="138" y="90" width="16" height="14" rx="5" fill="#ffffff" stroke="#f08db5" stroke-width="1.5"/>
          <rect x="141" y="101" width="10" height="44" rx="5" fill="#ffffff" stroke="#f08db5" stroke-width="1.5"/>
          <line x1="141" y1="95" x2="151" y2="95" stroke="#8fd0ff" stroke-width="2"/>
          <line x1="141" y1="99" x2="151" y2="99" stroke="#8fd0ff" stroke-width="2"/>
          <circle cx="146" cy="128" r="1.5" fill="#b5658a"/>
          <path d="M143 132 Q146 135 149 132" fill="none" stroke="#b5658a" stroke-width="1.2" stroke-linecap="round"/>
        </g>
        <circle cx="230" cy="112" r="34" fill="#fff0b8" stroke="#ffffff" stroke-width="3"/>
        <g>
          <path d="M212 100 Q222 93 230 100 L230 130 Q222 123 212 130 Z" fill="#ffffff" stroke="#d9a441" stroke-width="1.5"/>
          <path d="M230 100 Q238 93 248 100 L248 130 Q238 123 230 130 Z" fill="#fffdf5" stroke="#d9a441" stroke-width="1.5"/>
          <line x1="230" y1="100" x2="230" y2="130" stroke="#d9a441" stroke-width="1.5"/>
          <circle cx="222" cy="111" r="1.6" fill="#7a5a1e"/><circle cx="238" cy="111" r="1.6" fill="#7a5a1e"/>
          <path d="M226 116 Q230 119 234 116" fill="none" stroke="#7a5a1e" stroke-width="1.3" stroke-linecap="round"/>
          <line x1="216" y1="106" x2="224" y2="106" stroke="#f0c9a8" stroke-width="1.2"/>
          <line x1="236" y1="106" x2="244" y2="106" stroke="#f0c9a8" stroke-width="1.2"/>
        </g>
        <circle cx="314" cy="112" r="34" fill="#dcd4ff" stroke="#ffffff" stroke-width="3"/>
        <g>
          <circle cx="314" cy="112" r="21" fill="#ffe066"/>
          <circle cx="324" cy="102" r="17" fill="#dcd4ff"/>
          <path d="M302 111 Q306 114 310 111" fill="none" stroke="#7a6b3a" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M304 120 Q309 124 314 120" fill="none" stroke="#7a6b3a" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M332 92 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 z" fill="#ffffff"/>
        </g>
        <g font-family="Mali, sans-serif" font-size="8.5" font-weight="700" fill="#6b4c8a" text-anchor="middle">
          <rect x="32" y="158" width="60" height="18" rx="9" fill="#ffffff" opacity="0.92" stroke="#bfe8d5" stroke-width="1"/>
          <text x="62" y="171">ตื่นเช้า</text>
          <rect x="110" y="158" width="72" height="18" rx="9" fill="#ffffff" opacity="0.92" stroke="#ffc7df" stroke-width="1"/>
          <text x="146" y="171">แปรงฟัน</text>
          <rect x="193" y="158" width="74" height="18" rx="9" fill="#ffffff" opacity="0.92" stroke="#f5df9a" stroke-width="1"/>
          <text x="230" y="171">อ่านหนังสือ</text>
          <rect x="280" y="158" width="68" height="18" rx="9" fill="#ffffff" opacity="0.92" stroke="#cfc4ff" stroke-width="1"/>
          <text x="314" y="171">นอนหลับ</text>
        </g>
        <text x="180" y="218" font-family="Mali, sans-serif" font-size="8.5" fill="#7a6b93" text-anchor="middle">ทำทุกวันให้เป็นนิสัย สุขภาพดีและมีสมาธิ</text>
      </svg>`,
    },
    {
      name: "อาหาร",
      categories: ["อาหาร"],
      fact: "อาหารหลัก 5 หมู่ช่วยให้ร่างกายแข็งแรง ควรกินผักผลไม้ เลือกอาหารที่สะอาด และดื่มน้ำสะอาดให้เพียงพอ",
      svg: `<svg viewBox="0 0 360 240" preserveAspectRatio="none" role="img" aria-label="อาหารการ์ตูนน่ารัก ข้าวปั้น ราเมน และชานมไข่มุก">
        <defs>
          <linearGradient id="fdBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#fff7db"/>
            <stop offset="1" stop-color="#ffeef4"/>
          </linearGradient>
          <linearGradient id="fdBowl" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#ffb3b3"/>
            <stop offset="1" stop-color="#ff7f7f"/>
          </linearGradient>
        </defs>
        <rect width="360" height="240" fill="url(#fdBg)"/>
        <ellipse cx="180" cy="206" rx="156" ry="24" fill="#ffffff" opacity="0.55"/>
        <g fill="#ffe066">
          <path d="M26 38 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 z"/>
          <path d="M332 58 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 z"/>
        </g>
        <rect x="112" y="10" width="136" height="24" rx="12" fill="#ffffff" opacity="0.88"/>
        <text x="180" y="26" font-family="Mali, sans-serif" font-size="12" font-weight="700" fill="#a05a2c" text-anchor="middle">อาหารน่าอร่อย</text>
        <g>
          <path d="M82 104 Q88 98 94 104 L122 158 Q126 168 114 168 L50 168 Q38 168 42 158 Z" fill="#ffffff" stroke="#e6d5c3" stroke-width="2"/>
          <path d="M68 142 Q82 137 96 142 L96 164 Q96 168 92 168 L56 168 Q52 168 52 164 Z" fill="#4b5b4a"/>
          <circle cx="74" cy="131" r="2.4" fill="#5a4a3a"/><circle cx="90" cy="131" r="2.4" fill="#5a4a3a"/>
          <ellipse cx="67" cy="138" rx="3.2" ry="2" fill="#ffb0c8" opacity="0.8"/>
          <ellipse cx="97" cy="138" rx="3.2" ry="2" fill="#ffb0c8" opacity="0.8"/>
          <path d="M77 138 Q82 143 87 138" fill="none" stroke="#5a4a3a" stroke-width="1.5" stroke-linecap="round"/>
        </g>
        <g>
          <path d="M172 126 Q170 112 182 112 Q186 100 198 104 Q210 102 214 114 Q226 116 222 126 Z" fill="#fff0e0" stroke="#ff8a8a" stroke-width="2"/>
          <g fill="#ffd166">
            <path d="M184 126 Q180 136 188 138 Q194 140 194 130" fill="none" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>
            <path d="M198 126 Q194 136 202 138 Q208 140 208 130" fill="none" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>
          </g>
          <ellipse cx="212" cy="122" rx="10" ry="7" fill="#ffffff" stroke="#f0d7c0" stroke-width="1"/>
          <circle cx="212" cy="122" r="4" fill="#ffc23d"/>
          <path d="M160 132 Q205 152 250 132 Q246 184 205 186 Q164 184 160 132 Z" fill="url(#fdBowl)" stroke="#f26f6f" stroke-width="1.5"/>
          <ellipse cx="205" cy="132" rx="45" ry="9" fill="#fff3e6" stroke="#f26f6f" stroke-width="1.5"/>
          <circle cx="191" cy="158" r="2.6" fill="#7a3333"/><circle cx="215" cy="158" r="2.6" fill="#7a3333"/>
          <ellipse cx="185" cy="165" rx="3.5" ry="2" fill="#ffc2d4" opacity="0.8"/>
          <ellipse cx="221" cy="165" rx="3.5" ry="2" fill="#ffc2d4" opacity="0.8"/>
          <path d="M196 164 Q203 170 210 164" fill="none" stroke="#7a3333" stroke-width="2" stroke-linecap="round"/>
          <g fill="none" stroke="#d9c7ff" stroke-width="2.4" stroke-linecap="round">
            <path d="M184 98 Q180 90 185 84 Q190 78 186 70"/>
            <path d="M204 98 Q200 90 205 84 Q210 78 206 70"/>
          </g>
          <line x1="224" y1="106" x2="266" y2="82" stroke="#b07a45" stroke-width="4" stroke-linecap="round"/>
          <line x1="232" y1="110" x2="274" y2="88" stroke="#c98f57" stroke-width="4" stroke-linecap="round"/>
        </g>
        <g>
          <path d="M292 114 L334 114 L326 178 Q320 186 313 186 Q306 186 300 178 Z" fill="#f8dcc8" stroke="#cf9d7d" stroke-width="1.5"/>
          <path d="M296 130 L330 130 L325 170 Q319 178 313 178 Q307 178 301 170 Z" fill="#f0c19a" opacity="0.8"/>
          <ellipse cx="313" cy="114" rx="22" ry="6" fill="#fff5eb" stroke="#cf9d7d" stroke-width="1.5"/>
          <line x1="318" y1="92" x2="309" y2="116" stroke="#ff8fb0" stroke-width="5" stroke-linecap="round"/>
          <g fill="#6b4a3a">
            <circle cx="302" cy="168" r="4"/><circle cx="313" cy="172" r="4"/><circle cx="323" cy="166" r="4"/>
          </g>
          <circle cx="306" cy="146" r="2" fill="#6b4a3a"/><circle cx="320" cy="146" r="2" fill="#6b4a3a"/>
          <path d="M309 152 Q313 156 317 152" fill="none" stroke="#6b4a3a" stroke-width="1.5" stroke-linecap="round"/>
        </g>
        <g fill="#ff9ec4">
          <path d="M140 186 q-6 -8 0 -12 q6 4 0 12"/>
          <circle cx="152" cy="196" r="2.5"/>
        </g>
        <text x="180" y="232" font-family="Mali, sans-serif" font-size="8" fill="#a06a4a" text-anchor="middle">กินครบ 5 หมู่ ดื่มน้ำสะอาดให้เพียงพอ</text>
      </svg>`,
    },
    {
      name: "ธรรมชาติ",
      categories: ["ธรรมชาติ"],
      fact: "ธรรมชาติรอบตัวเรามีภูเขา ป่าไม้ แม่น้ำ และอากาศบริสุทธิ์ ช่วยให้โลกน่าอยู่ และเราควรร่วมกันดูแลรักษา",
      svg: `<svg viewBox="0 0 360 240" preserveAspectRatio="none" role="img" aria-label="ธรรมชาติการ์ตูนน่ารัก ภูเขา ต้นไม้ แม่น้ำ ดอกไม้ และดวงอาทิตย์">
        <defs>
          <linearGradient id="ntSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#cdefff"/>
            <stop offset="1" stop-color="#eafff4"/>
          </linearGradient>
          <linearGradient id="ntHill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#a8ecb5"/>
            <stop offset="1" stop-color="#79d992"/>
          </linearGradient>
          <linearGradient id="ntMt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#b8e6d2"/>
            <stop offset="1" stop-color="#7fcbb0"/>
          </linearGradient>
        </defs>
        <rect width="360" height="240" fill="url(#ntSky)"/>
        <rect x="100" y="10" width="160" height="24" rx="12" fill="#ffffff" opacity="0.86"/>
        <text x="180" y="26" font-family="Mali, sans-serif" font-size="12" font-weight="700" fill="#2f7a55" text-anchor="middle">ธรรมชาติสวยงาม</text>
        <g>
          <circle cx="50" cy="58" r="20" fill="#ffe066"/>
          <g stroke="#ffd43b" stroke-width="3" stroke-linecap="round">
            <line x1="50" y1="27" x2="50" y2="33"/>
            <line x1="50" y1="83" x2="50" y2="89"/>
            <line x1="19" y1="58" x2="25" y2="58"/>
            <line x1="75" y1="58" x2="81" y2="58"/>
            <line x1="28" y1="36" x2="33" y2="41"/>
            <line x1="67" y1="75" x2="72" y2="80"/>
            <line x1="72" y1="36" x2="67" y2="41"/>
            <line x1="33" y1="75" x2="28" y2="80"/>
          </g>
          <circle cx="43" cy="56" r="2.4" fill="#a06a00"/><circle cx="57" cy="56" r="2.4" fill="#a06a00"/>
          <ellipse cx="38" cy="62" rx="3.5" ry="2.2" fill="#ffb0c8" opacity="0.8"/>
          <ellipse cx="62" cy="62" rx="3.5" ry="2.2" fill="#ffb0c8" opacity="0.8"/>
          <path d="M45 63 Q50 68 55 63" fill="none" stroke="#a06a00" stroke-width="2" stroke-linecap="round"/>
        </g>
        <g fill="#ffffff" opacity="0.9">
          <ellipse cx="140" cy="66" rx="22" ry="12"/><ellipse cx="124" cy="71" rx="13" ry="9"/><ellipse cx="157" cy="71" rx="14" ry="9"/>
          <ellipse cx="282" cy="64" rx="20" ry="11"/><ellipse cx="267" cy="69" rx="12" ry="8"/><ellipse cx="297" cy="69" rx="13" ry="8"/>
        </g>
        <polygon points="188,170 268,82 348,170" fill="url(#ntMt)"/>
        <polygon points="244,108 268,82 292,108 280,103 270,115 258,103" fill="#ffffff"/>
        <polygon points="292,154 332,112 360,146 360,170 292,170" fill="#95d8c3"/>
        <polygon points="318,128 332,112 346,128 338,125 331,134 323,125" fill="#ffffff"/>
        <path d="M0 196 Q90 176 180 190 T360 186 L360 240 L0 240 Z" fill="url(#ntHill)"/>
        <path d="M244 164 Q226 182 240 200 Q254 216 222 240 L258 240 Q286 214 268 196 Q252 180 266 164 Z" fill="#7cd6f5"/>
        <path d="M252 178 Q242 190 250 200" fill="none" stroke="#c9efff" stroke-width="2" stroke-linecap="round"/>
        <g>
          <rect x="84" y="148" width="12" height="42" rx="6" fill="#b07a50"/>
          <circle cx="68" cy="144" r="19" fill="#6fd486"/>
          <circle cx="102" cy="144" r="19" fill="#6fd486"/>
          <circle cx="85" cy="126" r="24" fill="#7fdd90"/>
          <circle cx="77" cy="124" r="2.6" fill="#2e6b3d"/><circle cx="93" cy="124" r="2.6" fill="#2e6b3d"/>
          <ellipse cx="70" cy="131" rx="3.5" ry="2.2" fill="#ffb0c8" opacity="0.8"/>
          <ellipse cx="100" cy="131" rx="3.5" ry="2.2" fill="#ffb0c8" opacity="0.8"/>
          <path d="M79 131 Q85 136 91 131" fill="none" stroke="#2e6b3d" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="117" cy="114" r="4" fill="#ff9ec4"/><circle cx="127" cy="120" r="3" fill="#ffe066"/><circle cx="111" cy="123" r="2.5" fill="#ffffff"/>
        </g>
        <g>
          <rect x="322" y="158" width="10" height="34" rx="5" fill="#b07a50"/>
          <circle cx="310" cy="154" r="16" fill="#6fd486"/>
          <circle cx="338" cy="152" r="14" fill="#6fd486"/>
          <circle cx="326" cy="138" r="20" fill="#7fdd90"/>
          <circle cx="319" cy="136" r="2.2" fill="#2e6b3d"/><circle cx="333" cy="136" r="2.2" fill="#2e6b3d"/>
          <path d="M321 142 Q326 146 331 142" fill="none" stroke="#2e6b3d" stroke-width="1.4" stroke-linecap="round"/>
        </g>
        <g>
          <circle cx="40" cy="210" r="6" fill="#ff9ec4"/><circle cx="29" cy="214" r="4" fill="#ffb3d1"/><circle cx="51" cy="214" r="4" fill="#ffb3d1"/>
          <line x1="40" y1="216" x2="40" y2="230" stroke="#4b9a5a" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="286" cy="216" r="6" fill="#ffe066"/><circle cx="275" cy="220" r="4" fill="#fff0a8"/><circle cx="297" cy="220" r="4" fill="#fff0a8"/>
          <line x1="286" y1="222" x2="286" y2="234" stroke="#4b9a5a" stroke-width="2.5" stroke-linecap="round"/>
        </g>
        <text x="180" y="232" font-family="Mali, sans-serif" font-size="8" fill="#2f7a55" text-anchor="middle">ช่วยกันดูแลธรรมชาติรอบตัวเรา</text>
      </svg>`,
    },
    {
      name: "ปริศนา",
      categories: ["ปริศนา"],
      fact: "เกมปริศนาช่วยฝึกการสังเกต การคิดอย่างมีเหตุผล และความอดทน ลองมองหารูปแบบที่ซ่อนอยู่แล้วค่อย ๆ แก้ทีละขั้น",
      svg: `<svg viewBox="0 0 360 240" preserveAspectRatio="none" role="img" aria-label="ปริศนาการ์ตูนน่ารัก จิ๊กซอว์ แว่นขยาย และหลอดไฟ">
        <defs>
          <linearGradient id="pzBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#e9e4ff"/>
            <stop offset="1" stop-color="#e2f7ff"/>
          </linearGradient>
        </defs>
        <rect width="360" height="240" fill="url(#pzBg)"/>
        <g fill="#ffe066">
          <path d="M34 44 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 z"/>
          <path d="M336 42 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 z"/>
          <path d="M176 68 l1.2 3.5 3.5 1.2 -3.5 1.2 -1.2 3.5 -1.2 -3.5 -3.5 -1.2 3.5 -1.2 z"/>
        </g>
        <rect x="110" y="10" width="140" height="24" rx="12" fill="#ffffff" opacity="0.88"/>
        <text x="180" y="26" font-family="Mali, sans-serif" font-size="12" font-weight="700" fill="#5b4bb0" text-anchor="middle">ปริศนาน่าคิด</text>
        <g>
          <rect x="47" y="88" width="46" height="46" rx="12" fill="#ffb3d1"/>
          <circle cx="93" cy="111" r="8" fill="#ffb3d1"/>
          <rect x="97" y="88" width="46" height="46" rx="12" fill="#9bd9ff"/>
          <circle cx="120" cy="134" r="8" fill="#9bd9ff"/>
          <rect x="47" y="138" width="46" height="46" rx="12" fill="#b8f0c0"/>
          <rect x="97" y="138" width="46" height="46" rx="12" fill="#ffffff" opacity="0.45" stroke="#7a6bd9" stroke-width="2" stroke-dasharray="6 5"/>
          <circle cx="62" cy="106" r="2.4" fill="#8a3b62"/><circle cx="78" cy="106" r="2.4" fill="#8a3b62"/>
          <ellipse cx="56" cy="113" rx="3.2" ry="2" fill="#ff7fae" opacity="0.75"/>
          <ellipse cx="84" cy="113" rx="3.2" ry="2" fill="#ff7fae" opacity="0.75"/>
          <path d="M64 113 Q70 118 76 113" fill="none" stroke="#8a3b62" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="66" cy="160" r="2.2" fill="#2f7a45"/><circle cx="78" cy="160" r="2.2" fill="#2f7a45"/>
          <path d="M68 166 Q72 169 76 166" fill="none" stroke="#2f7a45" stroke-width="1.4" stroke-linecap="round"/>
          <text x="120" y="172" font-family="Mali, sans-serif" font-size="26" font-weight="700" fill="#7a6bd9" text-anchor="middle">?</text>
        </g>
        <g>
          <line x1="282" y1="126" x2="310" y2="154" stroke="#7a8cff" stroke-width="9" stroke-linecap="round"/>
          <circle cx="260" cy="104" r="30" fill="#ffffff" opacity="0.7" stroke="#8aa4ff" stroke-width="5"/>
          <path d="M242 94 Q248 84 258 82" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.9"/>
          <text x="260" y="115" font-family="Mali, sans-serif" font-size="26" font-weight="700" fill="#5b6bd9" text-anchor="middle">?</text>
        </g>
        <g>
          <g stroke="#ffd166" stroke-width="2.5" stroke-linecap="round">
            <line x1="300" y1="146" x2="300" y2="152"/>
            <line x1="300" y1="204" x2="300" y2="210"/>
            <line x1="270" y1="178" x2="276" y2="178"/>
            <line x1="324" y1="178" x2="330" y2="178"/>
            <line x1="278" y1="156" x2="282" y2="160"/>
            <line x1="318" y1="196" x2="322" y2="200"/>
            <line x1="322" y1="156" x2="318" y2="160"/>
            <line x1="282" y1="196" x2="278" y2="200"/>
          </g>
          <circle cx="300" cy="178" r="19" fill="#ffe066" stroke="#f0b94a" stroke-width="2"/>
          <rect x="291" y="195" width="18" height="9" rx="4" fill="#b8b0d9"/>
          <circle cx="294" cy="175" r="2" fill="#7a5a1e"/><circle cx="306" cy="175" r="2" fill="#7a5a1e"/>
          <ellipse cx="289" cy="181" rx="2.8" ry="1.8" fill="#ffb0c8" opacity="0.8"/>
          <ellipse cx="311" cy="181" rx="2.8" ry="1.8" fill="#ffb0c8" opacity="0.8"/>
          <path d="M295 181 Q300 185 305 181" fill="none" stroke="#7a5a1e" stroke-width="1.4" stroke-linecap="round"/>
        </g>
        <text x="180" y="232" font-family="Mali, sans-serif" font-size="8" fill="#6b5b9a" text-anchor="middle">ลองสังเกตและคิดหาคำตอบนะ</text>
      </svg>`,
    },
    {
      name: "สัตว์ต่างๆ",
      categories: ["สัตว์ต่างๆ"],
      fact: "สัตว์มีหลายชนิด ทั้งสัตว์เลี้ยงลูกด้วยนม นก ปลา และแมลง แต่ละชนิดมีที่อยู่และอาหารต่างกัน เราควรดูแลสัตว์อย่างเมตตา",
      svg: `<svg viewBox="0 0 360 240" preserveAspectRatio="none" role="img" aria-label="สัตว์ต่างๆการ์ตูนน่ารัก แมว กระต่าย หมีแพนด้า และนก">
        <defs>
          <linearGradient id="anBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#e6fff1"/>
            <stop offset="1" stop-color="#fff9e2"/>
          </linearGradient>
          <linearGradient id="anHill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#b3efbf"/>
            <stop offset="1" stop-color="#8fe0a2"/>
          </linearGradient>
        </defs>
        <rect width="360" height="240" fill="url(#anBg)"/>
        <g fill="#ffe066">
          <path d="M28 48 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 z"/>
          <path d="M336 132 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 z"/>
        </g>
        <rect x="112" y="10" width="136" height="24" rx="12" fill="#ffffff" opacity="0.88"/>
        <text x="180" y="26" font-family="Mali, sans-serif" font-size="12" font-weight="700" fill="#3d7a52" text-anchor="middle">สัตว์ต่างๆ</text>
        <path d="M0 194 Q90 178 180 192 T360 188 L360 240 L0 240 Z" fill="url(#anHill)"/>
        <g>
          <polygon points="56,120 64,92 84,110" fill="#ffd59a"/>
          <polygon points="108,120 100,92 80,110" fill="#ffd59a"/>
          <polygon points="63,114 67,100 77,110" fill="#ffb3c8"/>
          <polygon points="101,114 97,100 87,110" fill="#ffb3c8"/>
          <ellipse cx="66" cy="176" rx="13" ry="9" fill="#ffd59a"/>
          <ellipse cx="98" cy="176" rx="13" ry="9" fill="#ffd59a"/>
          <circle cx="82" cy="142" r="31" fill="#ffd59a"/>
          <path d="M74 116 L78 124 M82 114 L82 123 M90 116 L86 124" stroke="#d99a5b" stroke-width="3" stroke-linecap="round"/>
          <circle cx="71" cy="138" r="3.2" fill="#5b3a2a"/><circle cx="93" cy="138" r="3.2" fill="#5b3a2a"/>
          <circle cx="70" cy="137" r="1" fill="#ffffff"/><circle cx="92" cy="137" r="1" fill="#ffffff"/>
          <ellipse cx="82" cy="147" rx="2.8" ry="2" fill="#ff8fb0"/>
          <path d="M76 151 Q79 154 82 150 Q85 154 88 151" fill="none" stroke="#5b3a2a" stroke-width="1.5" stroke-linecap="round"/>
          <g stroke="#b07a50" stroke-width="1.2" stroke-linecap="round">
            <line x1="50" y1="140" x2="62" y2="143"/>
            <line x1="50" y1="148" x2="61" y2="147"/>
            <line x1="114" y1="140" x2="102" y2="143"/>
            <line x1="114" y1="148" x2="103" y2="147"/>
          </g>
          <ellipse cx="64" cy="148" rx="4" ry="2.4" fill="#ffb0c8" opacity="0.75"/>
          <ellipse cx="100" cy="148" rx="4" ry="2.4" fill="#ffb0c8" opacity="0.75"/>
        </g>
        <g>
          <ellipse cx="169" cy="92" rx="9" ry="28" fill="#ffffff" stroke="#f0e6f5" stroke-width="1.5" transform="rotate(-8 169 92)"/>
          <ellipse cx="191" cy="92" rx="9" ry="28" fill="#ffffff" stroke="#f0e6f5" stroke-width="1.5" transform="rotate(8 191 92)"/>
          <ellipse cx="169" cy="92" rx="4" ry="19" fill="#ffc2d9" transform="rotate(-8 169 92)"/>
          <ellipse cx="191" cy="92" rx="4" ry="19" fill="#ffc2d9" transform="rotate(8 191 92)"/>
          <circle cx="180" cy="142" r="30" fill="#ffffff" stroke="#f0e6f5" stroke-width="1.5"/>
          <circle cx="170" cy="138" r="3" fill="#5b3a63"/><circle cx="190" cy="138" r="3" fill="#5b3a63"/>
          <circle cx="169" cy="137" r="1" fill="#ffffff"/><circle cx="189" cy="137" r="1" fill="#ffffff"/>
          <ellipse cx="180" cy="146" rx="2.8" ry="2" fill="#ff8fb0"/>
          <path d="M175 151 Q180 155 185 151" fill="none" stroke="#5b3a63" stroke-width="1.5" stroke-linecap="round"/>
          <ellipse cx="162" cy="146" rx="4" ry="2.4" fill="#ffb0c8" opacity="0.8"/>
          <ellipse cx="198" cy="146" rx="4" ry="2.4" fill="#ffb0c8" opacity="0.8"/>
        </g>
        <g>
          <circle cx="251" cy="118" r="12" fill="#3f3a52"/><circle cx="305" cy="118" r="12" fill="#3f3a52"/>
          <circle cx="278" cy="146" r="31" fill="#ffffff"/>
          <ellipse cx="267" cy="140" rx="9" ry="11" fill="#3f3a52" transform="rotate(-15 267 140)"/>
          <ellipse cx="289" cy="140" rx="9" ry="11" fill="#3f3a52" transform="rotate(15 289 140)"/>
          <circle cx="267" cy="140" r="3" fill="#ffffff"/><circle cx="289" cy="140" r="3" fill="#ffffff"/>
          <circle cx="267" cy="140" r="1.4" fill="#3f3a52"/><circle cx="289" cy="140" r="1.4" fill="#3f3a52"/>
          <ellipse cx="278" cy="151" rx="3.2" ry="2.2" fill="#3f3a52"/>
          <path d="M272 155 Q278 160 284 155" fill="none" stroke="#3f3a52" stroke-width="1.5" stroke-linecap="round"/>
          <ellipse cx="259" cy="152" rx="3.8" ry="2.2" fill="#ffb0c8" opacity="0.75"/>
          <ellipse cx="297" cy="152" rx="3.8" ry="2.2" fill="#ffb0c8" opacity="0.75"/>
        </g>
        <g>
          <circle cx="132" cy="204" r="12" fill="#ffe066"/>
          <circle cx="128" cy="201" r="1.8" fill="#7a5a1e"/><circle cx="136" cy="201" r="1.8" fill="#7a5a1e"/>
          <polygon points="132,204 143,207 132,211" fill="#ffb07c"/>
          <path d="M125 212 Q132 216 139 212" fill="none" stroke="#7a5a1e" stroke-width="1.3" stroke-linecap="round"/>
          <ellipse cx="124" cy="208" rx="3" ry="1.8" fill="#ffb07c" opacity="0.8"/>
        </g>
        <g>
          <ellipse cx="324" cy="66" rx="12" ry="9" fill="#9bd9ff"/>
          <circle cx="316" cy="58" r="9" fill="#9bd9ff"/>
          <polygon points="307,58 298,61 307,64" fill="#ffb07c"/>
          <circle cx="314" cy="56" r="1.8" fill="#2f557a"/>
          <path d="M316 62 Q320 64 323 61" fill="none" stroke="#2f557a" stroke-width="1.2" stroke-linecap="round"/>
          <polygon points="330,60 342,54 338,66" fill="#7fc4ee"/>
        </g>
        <text x="180" y="232" font-family="Mali, sans-serif" font-size="8" fill="#3d7a52" text-anchor="middle">ดูแลสัตว์อย่างเมตตา</text>
      </svg>`,
    },
  ];

  let puzzlePic = 0;
  let puzzleCategory = "ทั้งหมด";
  let puzzleCols = 4;
  let puzzleRows = 3;
  let puzzleOrder = [];
  let puzzlePicked = null;
  let puzzleMoves = 0;
  let puzzleDone = false;
  let puzzleStarted = false;
  let puzzleTime = 30 * 60;
  let puzzleHintsLeft = 3;
  let puzzleTimerId = null;
  let puzzleTimeUp = false;

  const puzzleBoard = document.getElementById("puzzle-board");
  const puzzlePicker = document.getElementById("puzzle-picker");
  const puzzleCategories = document.getElementById("puzzle-categories");
  const puzzleLevels = document.getElementById("puzzle-levels");
  const puzzleProgress = document.getElementById("puzzle-progress");
  const puzzleMovesEl = document.getElementById("puzzle-moves");
  const puzzleTimeEl = document.getElementById("puzzle-time");
  const puzzleScoreEl = document.getElementById("puzzle-score");
  const puzzleWin = document.getElementById("puzzle-win");
  const puzzleFact = document.getElementById("puzzle-fact");
  const puzzleStars = document.getElementById("puzzle-stars");
  const puzzleWinStats = document.getElementById("puzzle-win-stats");
  const puzzleOverlay = document.getElementById("puzzle-overlay");
  const puzzleStartBtn = document.getElementById("puzzle-start");
  const puzzleHintBtn = document.getElementById("puzzle-hint");
  const puzzleOverlayText = puzzleOverlay.innerHTML;
  const puzzleHistory = document.getElementById("puzzle-history");

  function puzzleList() {
    return puzzlePictures
      .map((pic, index) => ({ pic, index }))
      .filter(
        (entry) =>
          puzzleCategory === "ทั้งหมด" || entry.pic.categories.includes(puzzleCategory)
      );
  }

  function puzzleScoreValue() {
    const value = Number(puzzleScoreEl.value);
    return Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
  }

  function formatPuzzleTime(totalSeconds) {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function puzzleCorrectCount() {
    return puzzleOrder.filter((art, pos) => art === pos).length;
  }

  function pickRandomPicture(excludeIndex) {
    const list = puzzleList();
    const pool = list.filter((entry) => entry.index !== excludeIndex);
    const choices = pool.length > 0 ? pool : list;
    return choices[Math.floor(Math.random() * choices.length)].index;
  }

  function renderPuzzleCategories() {
    puzzleCategories.innerHTML = "";
    const names = ["ทั้งหมด"];
    puzzlePictures.forEach((pic) => {
      pic.categories.forEach((name) => {
        if (!names.includes(name)) names.push(name);
      });
    });
    names.forEach((name) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "cat-btn" + (name === puzzleCategory ? " active" : "");
      button.textContent = name;
      button.addEventListener("click", () => {
        puzzleCategory = name;
        puzzlePic = pickRandomPicture();
        renderPuzzleCategories();
        renderPuzzlePicker();
        startPuzzle();
      });
      puzzleCategories.appendChild(button);
    });
  }

  function renderPuzzlePicker() {
    if (!puzzlePicker) return;
    puzzlePicker.innerHTML = "";
    puzzleList().forEach((entry) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "picker-btn" + (entry.index === puzzlePic ? " active" : "");
      button.textContent = entry.pic.name;
      button.addEventListener("click", () => {
        puzzlePic = entry.index;
        renderPuzzlePicker();
        startPuzzle();
      });
      puzzlePicker.appendChild(button);
    });
  }

  function renderPuzzleBoard() {
    puzzleBoard.innerHTML = "";
    puzzleBoard.classList.toggle("waiting", !puzzleStarted && !puzzleDone);
    puzzleBoard.style.setProperty("--cols", puzzleCols);
    puzzleBoard.style.setProperty("--rows", puzzleRows);
    const total = puzzleCols * puzzleRows;
    for (let pos = 0; pos < total; pos++) {
      const artIndex = puzzleOrder[pos];
      const col = artIndex % puzzleCols;
      const row = Math.floor(artIndex / puzzleCols);
      const piece = document.createElement("div");
      piece.className = "jig-piece" + (artIndex === pos ? " correct" : "");
      piece.dataset.pos = pos;
      piece.setAttribute("role", "button");
      piece.setAttribute("aria-label", "ชิ้นจิ๊กซอว์ที่ " + (pos + 1));
      const art = document.createElement("div");
      art.className = "jig-art";
      art.innerHTML = puzzlePictures[puzzlePic].svg;
      art.style.width = puzzleCols * 100 + "%";
      art.style.height = puzzleRows * 100 + "%";
      art.style.left = -col * 100 + "%";
      art.style.top = -row * 100 + "%";
      piece.appendChild(art);
      puzzleBoard.appendChild(piece);
    }
  }

  function renderPuzzleSide() {
    const total = puzzleCols * puzzleRows;
    puzzleTimeEl.textContent = formatPuzzleTime(puzzleTime);
    puzzleProgress.textContent = puzzleCorrectCount() + "/" + total + " ชิ้น";
    puzzleMovesEl.textContent = puzzleMoves + " ครั้ง";
  }

  function renderPuzzleControls() {
    puzzleStartBtn.disabled = puzzleStarted || puzzleDone || puzzleTimeUp;
    puzzleHintBtn.disabled = !puzzleStarted || puzzleDone || puzzleTimeUp || puzzleHintsLeft <= 0;
    puzzleHintBtn.textContent = "คำใบ้ (เหลือ " + puzzleHintsLeft + ")";
    puzzleOverlay.classList.toggle("hidden", puzzleStarted || puzzleDone);
    puzzleBoard.classList.toggle("waiting", !puzzleStarted && !puzzleDone);
  }

  function startPuzzle() {
    const total = puzzleCols * puzzleRows;
    puzzleOrder = [];
    for (let i = 0; i < total; i++) puzzleOrder.push(i);
    do {
      for (let i = puzzleOrder.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const swap = puzzleOrder[i];
        puzzleOrder[i] = puzzleOrder[j];
        puzzleOrder[j] = swap;
      }
    } while (puzzleCorrectCount() === total);
    puzzlePicked = null;
    puzzleMoves = 0;
    puzzleTime = 30 * 60;
    puzzleHintsLeft = 3;
    puzzleDone = false;
    puzzleStarted = false;
    puzzleTimeUp = false;
    puzzleScoreEl.value = "0";
    stopPuzzleTimer();
    puzzleOverlay.innerHTML = puzzleOverlayText;
    puzzleWin.classList.remove("show");
    renderPuzzleBoard();
    renderPuzzleSide();
    renderPuzzleControls();
  }

  function stopPuzzleTimer() {
    if (puzzleTimerId) {
      clearInterval(puzzleTimerId);
      puzzleTimerId = null;
    }
  }

  function startPuzzleGame() {
    if (puzzleStarted || puzzleDone || puzzleTimeUp) return;
    puzzleStarted = true;
    puzzleTimerId = setInterval(() => {
      puzzleTime--;
      if (puzzleTime <= 0) {
        puzzleTime = 0;
        puzzleTimeUp = true;
        puzzleStarted = false;
        stopPuzzleTimer();
        puzzleOverlay.innerHTML = "หมดเวลา!<br>กดปุ่ม \"สลับชิ้นใหม่\" เพื่อเริ่มเกมใหม่";
        renderPuzzleSide();
        renderPuzzleControls();
        return;
      }
      renderPuzzleSide();
    }, 1000);
    renderPuzzleControls();
  }

  function usePuzzleHint() {
    if (!puzzleStarted || puzzleDone || puzzleHintsLeft <= 0) return;
    const total = puzzleCols * puzzleRows;
    let pos = -1;
    for (let i = 0; i < total; i++) {
      if (puzzleOrder[i] !== i) {
        pos = i;
        break;
      }
    }
    if (pos === -1) return;
    const at = puzzleOrder.indexOf(pos);
    puzzleOrder[at] = puzzleOrder[pos];
    puzzleOrder[pos] = pos;
    puzzleHintsLeft--;
    renderPuzzleBoard();
    renderPuzzleSide();
    renderPuzzleControls();
    checkPuzzleWin();
  }

  function checkPuzzleWin() {
    if (puzzleCorrectCount() !== puzzleCols * puzzleRows) return;
    puzzleDone = true;
    stopPuzzleTimer();
    const score = puzzleScoreValue();
    const stars = score >= 800 ? "★★★" : score >= 500 ? "★★" : "★";
    puzzleStars.textContent = stars;
    puzzleWinStats.textContent =
      "ใช้เวลา " + formatPuzzleTime(30 * 60 - puzzleTime) +
      " · สลับ " + puzzleMoves + " ครั้ง" +
      " · ใช้คำใบ้ " + (3 - puzzleHintsLeft) + " ครั้ง" +
      " · ได้ " + score + " คะแนน";
    puzzleFact.textContent =
      "ความรู้จากภาพ " + puzzlePictures[puzzlePic].name + ": " + puzzlePictures[puzzlePic].fact;
    puzzleWin.classList.remove("show");
    void puzzleWin.offsetWidth;
    puzzleWin.classList.add("show");
    renderPuzzleSide();
    renderPuzzleControls();
    api("/api/puzzle-results", {
      method: "POST",
      body: {
        picture: puzzlePictures[puzzlePic].name,
        category: puzzlePictures[puzzlePic].categories.join(", "),
        cols: puzzleCols,
        rows: puzzleRows,
        seconds: 30 * 60 - puzzleTime,
        moves: puzzleMoves,
        hints: 3 - puzzleHintsLeft,
        score,
        stars,
        at: new Date().toISOString(),
      },
    })
      .then(loadPuzzleHistory)
      .catch(() => {});
  }

  function formatHistoryTime(totalSeconds) {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  async function loadPuzzleHistory() {
    if (!puzzleHistory) return;
    const rows = await api("/api/puzzle-results");
    puzzleHistory.innerHTML = "";
    if (rows.length === 0) {
      const empty = document.createElement("p");
      empty.className = "puzzle-history-empty";
      empty.textContent = "ยังไม่มีประวัติการเล่น";
      puzzleHistory.appendChild(empty);
      return;
    }
    rows.slice(0, 10).forEach((record) => {
      const row = document.createElement("div");
      row.className = "puzzle-history-row";
      row.textContent =
        record.picture + " · " + record.cols + "×" + record.rows +
        " · " + formatHistoryTime(record.seconds) +
        " · สลับ " + record.moves + " ครั้ง" +
        " · " + record.score + " คะแนน · " + record.stars;
      puzzleHistory.appendChild(row);
    });
  }

  puzzleBoard.addEventListener("click", (event) => {
    if (!puzzleStarted || puzzleDone) return;
    const piece = event.target.closest(".jig-piece");
    if (!piece || piece.classList.contains("correct")) return;
    const pos = Number(piece.dataset.pos);
    if (puzzlePicked === null) {
      puzzlePicked = pos;
      piece.classList.add("picked");
      return;
    }
    if (pos === puzzlePicked) {
      piece.classList.remove("picked");
      puzzlePicked = null;
      return;
    }
    const firstPiece = puzzleBoard.querySelector('.jig-piece[data-pos="' + puzzlePicked + '"]');
    if (firstPiece) firstPiece.classList.remove("picked");
    const swap = puzzleOrder[puzzlePicked];
    puzzleOrder[puzzlePicked] = puzzleOrder[pos];
    puzzleOrder[pos] = swap;
    puzzleMoves++;
    puzzlePicked = null;
    renderPuzzleBoard();
    renderPuzzleSide();
    checkPuzzleWin();
  });

  puzzleLevels.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      puzzleLevels.querySelectorAll("button").forEach((other) => other.classList.remove("active"));
      button.classList.add("active");
      puzzleCols = Number(button.dataset.cols);
      puzzleRows = Number(button.dataset.rows);
      startPuzzle();
    });
  });

  puzzleStartBtn.addEventListener("click", startPuzzleGame);
  puzzleOverlay.addEventListener("click", startPuzzleGame);
  puzzleHintBtn.addEventListener("click", usePuzzleHint);
  document.getElementById("puzzle-restart").addEventListener("click", () => startPuzzle());
  document.getElementById("puzzle-again").addEventListener("click", () => {
    puzzlePic = pickRandomPicture(puzzlePic);
    renderPuzzlePicker();
    startPuzzle();
  });

  document.getElementById("puzzle-next").addEventListener("click", () => {
    puzzlePic = pickRandomPicture(puzzlePic);
    renderPuzzlePicker();
    startPuzzle();
  });

  renderPuzzleCategories();
  renderPuzzlePicker();
  puzzlePic = pickRandomPicture();
  startPuzzle();
  loadPuzzleHistory();
}

// ---------- ไอคอนประกอบเมนูและหัวข้อทุกหน้า ----------

const pageIcons = {
  "ตาราง & การบ้าน": "house",
  "ห้องอ่านหนังสือ": "star",
  "โน้ตกำลังใจ": "heart",
  "งานกลุ่ม": "people",
  "เกมต่างๆ": "puzzle",
  "Mini Cafe": "star",
  "Dream My Garden": "heart",
  "Homework & Exam Calendar": "calendar",
  "ตารางเรียนประจำสัปดาห์": "table",
  "Focus Room": "book",
  "กองไฟความขยัน (วันละ 30 นาที)": "fire",
  "สรุปเวลาอ่านในสัปดาห์": "chart",
  "Goal Achievement": "trophy",
  "งานกลุ่มของเรา": "people",
  "เกมต่อภาพความรู้": "puzzle",
  "วิธีเล่นเกมจิ๊กซอว์": "book",
  "ประวัติการเล่นล่าสุด": "chart",
};

const iconShapes = {
  house: '<path d="M12 2.5 L2.8 10.4 H5.2 V21 H10.5 V15.4 H13.5 V21 H18.8 V10.4 H21.2 Z"/>',
  star: '<path d="M12 2.6 L14.7 8.4 21 9.2 16.4 13.5 17.6 19.8 12 16.7 6.4 19.8 7.6 13.5 3 9.2 9.3 8.4 Z"/>',
  heart: '<path d="M12 20.8 C7.2 16.9 2.5 13.4 2.5 9 C2.5 6 4.8 3.8 7.4 3.8 C9.3 3.8 11 4.9 12 6.7 C13 4.9 14.7 3.8 16.6 3.8 C19.2 3.8 21.5 6 21.5 9 C21.5 13.4 16.8 16.9 12 20.8 Z"/>',
  people: '<circle cx="9" cy="7.5" r="3.5"/><path d="M2.8 20.5 c0-3.4 2.8-6.2 6.2-6.2 s6.2 2.8 6.2 6.2 Z"/><circle cx="17" cy="8.5" r="3"/><path d="M16.2 14.6 c.3 0 .5-.1.8-.1 2.6 0 4.7 2.4 4.7 5.3 0 .4-.3.7-.7.7 h-3.9 c.1-.6.1-1.3 0-1.9 -.2-1.7-.9-3.1-1.6-4 Z"/>',
  puzzle: '<rect x="4.5" y="9" width="13" height="12" rx="2.5"/><circle cx="12" cy="6.5" r="3.4"/><circle cx="19.5" cy="15" r="3.4"/><circle cx="4.5" cy="15" r="2.2" fill="#fff"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2.5"/><rect x="6.8" y="2.6" width="2.4" height="4.6" rx="1.2"/><rect x="14.8" y="2.6" width="2.4" height="4.6" rx="1.2"/><g fill="#fff"><rect x="6.2" y="9.4" width="2.6" height="2.6" rx="0.6"/><rect x="10.7" y="9.4" width="2.6" height="2.6" rx="0.6"/><rect x="15.2" y="9.4" width="2.6" height="2.6" rx="0.6"/><rect x="6.2" y="13.8" width="2.6" height="2.6" rx="0.6"/><rect x="10.7" y="13.8" width="2.6" height="2.6" rx="0.6"/></g>',
  table: '<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><g fill="#fff"><rect x="3" y="9.5" width="18" height="1.6"/><rect x="9.3" y="9.5" width="1.6" height="10"/><rect x="15.3" y="9.5" width="1.6" height="10"/></g>',
  book: '<path d="M12 7.2 C10 5.2 6.8 4.6 3.8 5.2 3.4 5.3 3.1 5.7 3.1 6.1 v12.6 c0 .5.5.9 1 .8 2.5-.5 5.3.1 7.2 1.8 .4.4 1.1.4 1.5 0 1.9-1.7 4.7-2.3 7.2-1.8 .5.1 1-.3 1-.8 V6.1 c0-.4-.3-.8-.7-.9 -3-.6-6.2 0-8.2 2 Z"/>',
  fire: '<path d="M12 22 c-3.9 0-6.8-2.9-6.8-6.5 0-3.2 1.9-5 3.3-6.9 .4-.5 1.2-.2 1.2.5 .1 1.7.7 2.8 1.7 3.5 .3-2.6 1-5.4 2.7-7.6 .3-.4 1-.2 1.1.3 .5 2.6 2.2 4 3.4 6 .7 1.2 1.1 2.5 1.1 4 0 3.7-2.9 6.7-7.7 6.7 Z"/>',
  chart: '<rect x="3.5" y="11" width="3.6" height="9" rx="1.2"/><rect x="10.2" y="6.5" width="3.6" height="13.5" rx="1.2"/><rect x="16.9" y="9" width="3.6" height="11" rx="1.2"/>',
  trophy: '<path d="M7 3 h10 v6.5 c0 2.5-2 4.5-4.5 4.5 S8 12 8 9.5 Z"/><path d="M7 4.5 H3.5 v1.5 c0 2.8 2 5 4.7 5.4 C7.4 10 7 8.6 7 7.2 Z"/><path d="M17 4.5 h3.5 v1.5 c0 2.8-2 5-4.7 5.4 .8-1.4 1.2-2.8 1.2-4.2 Z"/><rect x="10.9" y="13.5" width="2.2" height="4"/><rect x="7.5" y="17.5" width="9" height="3" rx="1.2"/>',
};

(function setupPageIcons() {
  let symbols = "";
  Object.keys(iconShapes).forEach((name) => {
    symbols += '<symbol id="ic-' + name + '" viewBox="0 0 24 24">' + iconShapes[name] + "</symbol>";
  });
  const sprite = document.createElement("div");
  sprite.innerHTML =
    '<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">' +
    symbols +
    "</svg>";
  document.body.appendChild(sprite);

  function makeIcon(name, className) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", className);
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    use.setAttribute("href", "#ic-" + name);
    svg.appendChild(use);
    return svg;
  }

  document.querySelectorAll(".site-nav a").forEach((link) => {
    const name = pageIcons[link.textContent.trim()];
    if (!name) return;
    link.prepend(makeIcon(name, "nav-icon"));
  });

  document.querySelectorAll("main h2, main h3, main summary").forEach((heading) => {
    const name = pageIcons[heading.textContent.trim()];
    if (!name) return;
    const className =
      heading.tagName === "H2" ? "h2-icon" : heading.tagName === "H3" ? "h3-icon" : "summary-icon";
    heading.prepend(makeIcon(name, className));
  });
})();

// ---------- หน้าเกม Mini Cafe (legacy) ----------

if (false && document.getElementById("cafe-game")) {
  const CAFE_MENU = [
    { id: "thaiTea", name: "ชาไทย", kind: "drink", icon: "🧋", price: 22, unlock: 0, desc: "หวานมันกลมกล่อม" },
    { id: "latte", name: "ลาเต้", kind: "drink", icon: "☕", price: 24, unlock: 0, desc: "กาแฟนมละมุน" },
    { id: "cookie", name: "คุกกี้เนย", kind: "dessert", icon: "🍪", price: 18, unlock: 0, desc: "กรอบหอมเนย" },
    { id: "matcha", name: "ชาเขียว", kind: "drink", icon: "🍵", price: 26, unlock: 28, desc: "ชาเขียวมัทฉะ" },
    { id: "lemonTea", name: "ชามะนาว", kind: "drink", icon: "🍋", price: 24, unlock: 24, desc: "เปรี้ยวสดชื่น" },
    { id: "americano", name: "อเมริกาโน่", kind: "drink", icon: "☕", price: 25, unlock: 32, desc: "กาแฟดำเข้ม" },
    { id: "croissant", name: "ครัวซองต์", kind: "dessert", icon: "🥐", price: 24, unlock: 26, desc: "กรอบนอกนุ่มใน" },
    { id: "pudding", name: "พุดดิ้งนม", kind: "dessert", icon: "🍮", price: 26, unlock: 32, desc: "นุ่มละมุน" },
    { id: "brownie", name: "บราวนี่", kind: "dessert", icon: "🍫", price: 28, unlock: 36, desc: "ช็อกโกแลตเข้มข้น" },
    { id: "cupcake", name: "คัพเค้ก", kind: "dessert", icon: "🧁", price: 30, unlock: 40, desc: "ครีมนุ่มหวาน" },
  ];
  const CAFE_DECOR = [
    { id: "plant", name: "กระถางต้นไม้", icon: "🪴", cost: 35, desc: "เพิ่มความสดชื่น" },
    { id: "rug", name: "พรมขนฟู", icon: "🧶", cost: 40, desc: "นุ่มสบายตา" },
    { id: "lamp", name: "โคมไฟอุ่น ๆ", icon: "💡", cost: 45, desc: "บรรยากาศอบอุ่น" },
    { id: "art", name: "ภาพวาดผนัง", icon: "🖼️", cost: 50, desc: "มุมถ่ายรูปน่ารัก" },
    { id: "cushion", name: "หมอนนุ่ม ๆ", icon: "🧸", cost: 35, desc: "มุมนั่งชิล" },
    { id: "cakeStand", name: "ชั้นวางขนม", icon: "🍰", cost: 55, desc: "โชว์ขนมหวาน" },
  ];
  const CAFE_STAFF = [
    { id: "barista", name: "น้องฟอง", role: "บาริสต้า", icon: "🧑‍🍳", cost: 70, bonus: 2 },
    { id: "cashier", name: "น้องยิ้ม", role: "แคชเชียร์", icon: "🧑‍💼", cost: 85, bonus: 3 },
    { id: "baker", name: "น้องขนม", role: "คนทำขนม", icon: "👩‍🍳", cost: 95, bonus: 3 },
    { id: "cleaner", name: "น้องสะอาด", role: "ดูแลร้าน", icon: "🧹", cost: 65, bonus: 1 },
  ];
  const CAFE_CUSTOMERS = [
    { name: "น้องมะนาว", face: "🐰" },
    { name: "น้องส้ม", face: "🐱" },
    { name: "น้องฟ้า", face: "🐻" },
    { name: "น้องมิ้นท์", face: "🐼" },
    { name: "น้องพีช", face: "🦊" },
  ];
  const cafeRoot = document.getElementById("cafe-game");
  const cafeMenuById = new Map(CAFE_MENU.map((item) => [item.id, item]));
  const cafeDecorById = new Map(CAFE_DECOR.map((item) => [item.id, item]));
  const cafeStaffById = new Map(CAFE_STAFF.map((item) => [item.id, item]));
  const cafeStarterMenu = ["thaiTea", "latte", "cookie"];
  let cafeState = defaultCafeState();
  let cafeOrder = null;
  let cafeTray = { drink: null, dessert: null };

  function defaultCafeState() {
    return { coins: 120, served: 0, unlocked: cafeStarterMenu.slice(), decor: [], staff: [] };
  }

  function normalizeCafeState(raw) {
    const base = defaultCafeState();
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return base;
    base.coins = Number.isFinite(Number(raw.coins)) ? Math.max(0, Math.floor(Number(raw.coins))) : base.coins;
    base.served = Number.isFinite(Number(raw.served)) ? Math.max(0, Math.floor(Number(raw.served))) : 0;
    const unlocked = Array.isArray(raw.unlocked) ? raw.unlocked.filter((id) => cafeMenuById.has(id)) : [];
    base.unlocked = Array.from(new Set([...cafeStarterMenu, ...unlocked]));
    base.decor = Array.isArray(raw.decor)
      ? Array.from(new Set(raw.decor.filter((id) => cafeDecorById.has(id))))
      : [];
    base.staff = Array.isArray(raw.staff)
      ? Array.from(new Set(raw.staff.filter((id) => cafeStaffById.has(id))))
      : [];
    return base;
  }

  function cafeStaffBonus() {
    return cafeState.staff.reduce((sum, id) => sum + (cafeStaffById.get(id)?.bonus || 0), 0);
  }

  function createCafeOrder() {
    const drinks = cafeState.unlocked.filter((id) => cafeMenuById.get(id)?.kind === "drink");
    const desserts = cafeState.unlocked.filter((id) => cafeMenuById.get(id)?.kind === "dessert");
    if (!drinks.length || !desserts.length) return null;
    const customer = CAFE_CUSTOMERS[Math.floor(Math.random() * CAFE_CUSTOMERS.length)];
    return {
      customer,
      drink: drinks[Math.floor(Math.random() * drinks.length)],
      dessert: desserts[Math.floor(Math.random() * desserts.length)],
      tip: Math.floor(Math.random() * 7),
    };
  }

  function showCafeMessage(text, success = false) {
    const box = document.getElementById("cafe-message");
    if (!box) return;
    box.textContent = text;
    box.className = "cafe-message" + (success ? " success" : "");
  }

  async function saveCafeState() {
    try {
      await api("/api/cafe-state", { method: "PUT", body: { state: cafeState } });
    } catch (error) {
      showCafeMessage(error.message || "บันทึกข้อมูลร้านไม่สำเร็จ");
    }
  }

  function renderCafeStats() {
    document.getElementById("cafe-coins").textContent = cafeState.coins.toLocaleString("th-TH");
    document.getElementById("cafe-served").textContent = cafeState.served.toLocaleString("th-TH");
    document.getElementById("cafe-staff-count").textContent = String(cafeState.staff.length);
  }

  function renderCafeOrder() {
    const box = document.getElementById("cafe-order");
    if (!cafeOrder) {
      box.innerHTML = `<div class="cafe-customer"><span class="cafe-customer-face">🔔</span>ยังไม่มีออเดอร์ กด "ออเดอร์ใหม่" ได้เลย</div>`;
      return;
    }
    const drink = cafeMenuById.get(cafeOrder.drink);
    const dessert = cafeMenuById.get(cafeOrder.dessert);
    const reward = drink.price + dessert.price + cafeOrder.tip + cafeStaffBonus();
    box.innerHTML = `<div class="cafe-customer"><span class="cafe-customer-face">${cafeOrder.customer.face}</span>${cafeOrder.customer.name}</div>
      <div class="cafe-order-items">
        <span class="cafe-order-chip">${drink.icon} ${drink.name}</span>
        <span class="cafe-order-chip">${dessert.icon} ${dessert.name}</span>
      </div>
      <span class="cafe-order-reward">รางวัล +${reward} เหรียญ</span>`;
  }

  function renderCafeTray() {
    const tray = document.getElementById("cafe-tray");
    const serve = document.getElementById("cafe-serve");
    const items = [];
    if (cafeTray.drink) {
      const item = cafeMenuById.get(cafeTray.drink);
      items.push(`<span class="cafe-tray-chip">${item.icon} ${item.name}</span>`);
    }
    if (cafeTray.dessert) {
      const item = cafeMenuById.get(cafeTray.dessert);
      items.push(`<span class="cafe-tray-chip">${item.icon} ${item.name}</span>`);
    }
    tray.innerHTML = items.length
      ? items.join("")
      : `<span class="cafe-tray-empty">ยังไม่ได้เลือกเครื่องดื่มและขนม</span>`;
    serve.disabled = !(cafeTray.drink && cafeTray.dessert && cafeOrder);
  }

  function renderCafeStations() {
    const drinks = cafeState.unlocked.filter((id) => cafeMenuById.get(id)?.kind === "drink");
    const desserts = cafeState.unlocked.filter((id) => cafeMenuById.get(id)?.kind === "dessert");
    const group = (title, kind, ids) => `<div class="cafe-station-group"><p class="cafe-station-title">${title}</p><div class="cafe-station-list">${ids
      .map((id) => {
        const item = cafeMenuById.get(id);
        const selected = cafeTray[kind] === id ? " selected" : "";
        return `<button type="button" class="cafe-item-btn${selected}" data-cafe-action="station" data-kind="${kind}" data-id="${id}">${item.icon} ${item.name}</button>`;
      })
      .join("")}</div></div>`;
    document.getElementById("cafe-stations").innerHTML =
      group("เครื่องดื่ม", "drink", drinks) + group("ขนม", "dessert", desserts);
  }

  function renderCafeShop() {
    const decor = cafeState.decor
      .map((id) => {
        const item = cafeDecorById.get(id);
        return item ? `<span class="cafe-decor-item ${item.id}">${item.icon}</span>` : "";
      })
      .join("");
    const staff = cafeState.staff
      .map((id) => {
        const item = cafeStaffById.get(id);
        return item ? `<span class="cafe-staff-avatar">${item.icon}<span>${item.name}</span></span>` : "";
      })
      .join("");
    document.getElementById("cafe-shop").innerHTML = `
      <div class="cafe-decor-layer">${decor}</div>
      <div class="cafe-shop-window"></div>
      <div class="cafe-shop-sign">Mini Cafe</div>
      <div class="cafe-staff-layer">${staff}</div>
      <div class="cafe-shop-counter"><span class="cafe-shop-machine">☕</span></div>`;
  }

  function renderCafeMenu() {
    const box = document.getElementById("cafe-menu");
    box.innerHTML = CAFE_MENU.map((item) => {
      const unlocked = cafeState.unlocked.includes(item.id);
      const action = unlocked
        ? `<span class="cafe-owned">${item.unlock === 0 ? "เมนูพื้นฐาน" : "ปลดล็อกแล้ว"}</span>`
        : `<button type="button" class="cafe-buy-btn" data-cafe-action="unlock" data-id="${item.id}">ปลดล็อก ${item.unlock} เหรียญ</button>`;
      return `<div class="cafe-menu-item${unlocked ? "" : " locked"}">
        <span class="cafe-menu-icon">${item.icon}</span>
        <span class="cafe-menu-name">${item.name}</span>
        <span class="cafe-menu-meta">${item.desc}<br>ราคาขาย ${item.price} เหรียญ</span>
        ${action}
      </div>`;
    }).join("");
  }

  function renderCafeDecorShop() {
    const box = document.getElementById("cafe-decor-shop");
    box.innerHTML = CAFE_DECOR.map((item) => {
      const owned = cafeState.decor.includes(item.id);
      const action = owned
        ? `<span class="cafe-owned">ตกแต่งแล้ว</span>`
        : `<button type="button" class="cafe-buy-btn" data-cafe-action="buy-decor" data-id="${item.id}">ซื้อ ${item.cost} เหรียญ</button>`;
      return `<div class="cafe-decor-card">
        <span class="cafe-decor-icon">${item.icon}</span>
        <span class="cafe-decor-name">${item.name}</span>
        <span class="cafe-decor-meta">${item.desc}</span>
        ${action}
      </div>`;
    }).join("");
  }

  function renderCafeStaffShop() {
    const box = document.getElementById("cafe-staff-shop");
    box.innerHTML = CAFE_STAFF.map((item) => {
      const hired = cafeState.staff.includes(item.id);
      const action = hired
        ? `<span class="cafe-owned">จ้างแล้ว</span>`
        : `<button type="button" class="cafe-buy-btn" data-cafe-action="hire" data-id="${item.id}">จ้าง ${item.cost} เหรียญ</button>`;
      return `<div class="cafe-staff-card">
        <span class="cafe-staff-icon">${item.icon}</span>
        <span class="cafe-staff-name">${item.name}</span>
        <span class="cafe-staff-meta">${item.role}<br>ช่วยเพิ่ม +${item.bonus} เหรียญ/ออเดอร์</span>
        ${action}
      </div>`;
    }).join("");
  }

  function renderCafe() {
    renderCafeStats();
    renderCafeOrder();
    renderCafeTray();
    renderCafeStations();
    renderCafeShop();
    renderCafeMenu();
    renderCafeDecorShop();
    renderCafeStaffShop();
  }

  cafeRoot.addEventListener("click", (event) => {
    const button = event.target.closest("[data-cafe-action]");
    if (!button) return;
    const action = button.dataset.cafeAction;
    const id = button.dataset.id;
    if (action === "station") {
      const kind = button.dataset.kind;
      cafeTray[kind] = cafeTray[kind] === id ? null : id;
      renderCafeStations();
      renderCafeTray();
      return;
    }
    if (action === "unlock") {
      const item = cafeMenuById.get(id);
      if (!item || cafeState.unlocked.includes(id)) return;
      if (cafeState.coins < item.unlock) {
        showCafeMessage(`เงินไม่พอ ต้องใช้ ${item.unlock} เหรียญ`);
        return;
      }
      cafeState.coins -= item.unlock;
      cafeState.unlocked.push(id);
      showCafeMessage(`ปลดล็อกเมนู ${item.name} แล้ว!`, true);
      saveCafeState();
      renderCafe();
      return;
    }
    if (action === "buy-decor") {
      const item = cafeDecorById.get(id);
      if (!item || cafeState.decor.includes(id)) return;
      if (cafeState.coins < item.cost) {
        showCafeMessage(`เงินไม่พอ ต้องใช้ ${item.cost} เหรียญ`);
        return;
      }
      cafeState.coins -= item.cost;
      cafeState.decor.push(id);
      showCafeMessage(`ซื้อ ${item.name} มาตกแต่งร้านแล้ว!`, true);
      saveCafeState();
      renderCafe();
      return;
    }
    if (action === "hire") {
      const item = cafeStaffById.get(id);
      if (!item || cafeState.staff.includes(id)) return;
      if (cafeState.coins < item.cost) {
        showCafeMessage(`เงินไม่พอ ต้องใช้ ${item.cost} เหรียญ`);
        return;
      }
      cafeState.coins -= item.cost;
      cafeState.staff.push(id);
      showCafeMessage(`จ้าง ${item.name} (${item.role}) แล้ว!`, true);
      saveCafeState();
      renderCafe();
    }
  });

  document.getElementById("cafe-new-order").addEventListener("click", () => {
    cafeOrder = createCafeOrder();
    cafeTray = { drink: null, dessert: null };
    showCafeMessage("รับออเดอร์ใหม่แล้ว");
    renderCafe();
  });

  document.getElementById("cafe-serve").addEventListener("click", () => {
    if (!cafeOrder || !cafeTray.drink || !cafeTray.dessert) return;
    if (cafeTray.drink !== cafeOrder.drink || cafeTray.dessert !== cafeOrder.dessert) {
      showCafeMessage("ยังไม่ตรงกับออเดอร์ลูกค้า ลองเลือกใหม่อีกครั้งนะ");
      return;
    }
    const drink = cafeMenuById.get(cafeOrder.drink);
    const dessert = cafeMenuById.get(cafeOrder.dessert);
    const reward = drink.price + dessert.price + cafeOrder.tip + cafeStaffBonus();
    cafeState.coins += reward;
    cafeState.served += 1;
    showCafeMessage(`เสิร์ฟถูกต้อง! ได้รับ ${reward} เหรียญ`, true);
    cafeTray = { drink: null, dessert: null };
    cafeOrder = createCafeOrder();
    saveCafeState();
    renderCafe();
  });

  async function loadCafeState() {
    try {
      const result = await api("/api/cafe-state");
      cafeState = normalizeCafeState(result?.state);
    } catch {
      cafeState = defaultCafeState();
    }
    cafeOrder = createCafeOrder();
    renderCafe();
  }

  loadCafeState();
}

// ---------- หน้าเกม Mini Cafe ----------

if (document.getElementById("cafe-game")) {
  const CAFE_ORDER_TIME_SECONDS = 120;
  const CAFE_MENU = [
    { id: "thaiTea", name: "ชาไทย", kind: "drink", icon: "🧋", price: 22, unlock: 0, level: 1, desc: "หวานมันกลมกล่อม", recipe: { container: "cold", ingredients: ["ชาไทย", "นมข้น"], quantity: "normal", topping: "pearl" } },
    { id: "latte", name: "ลาเต้", kind: "drink", icon: "☕", price: 24, unlock: 0, level: 1, desc: "กาแฟนมละมุน", recipe: { container: "hot", ingredients: ["กาแฟ", "นมสด"], quantity: "normal", topping: "cream" } },
    { id: "cookie", name: "คุกกี้เนย", kind: "dessert", icon: "🍪", price: 18, unlock: 0, level: 1, desc: "กรอบหอมเนย", recipe: { container: "plate", ingredients: ["แป้งคุกกี้", "เนย"], quantity: "normal", topping: "none" } },
    { id: "matcha", name: "ชาเขียว", kind: "drink", icon: "🍵", price: 26, unlock: 28, level: 2, desc: "ชาเขียวมัทฉะ", recipe: { container: "cold", ingredients: ["ชาเขียว", "นมสด"], quantity: "less", topping: "pearl" } },
    { id: "lemonTea", name: "ชามะนาว", kind: "drink", icon: "🍋", price: 24, unlock: 24, level: 2, desc: "เปรี้ยวสดชื่น", recipe: { container: "glass", ingredients: ["ชาไทย", "มะนาว"], quantity: "less", topping: "none" } },
    { id: "americano", name: "อเมริกาโน่", kind: "drink", icon: "☕", price: 25, unlock: 32, level: 3, desc: "กาแฟดำเข้ม", recipe: { container: "hot", ingredients: ["กาแฟ", "น้ำเชื่อม"], quantity: "less", topping: "none" } },
    { id: "croissant", name: "ครัวซองต์", kind: "dessert", icon: "🥐", price: 24, unlock: 26, level: 2, desc: "กรอบนอกนุ่มใน", recipe: { container: "plate", ingredients: ["แป้งครัวซองต์", "เนย"], quantity: "normal", topping: "none" } },
    { id: "pudding", name: "พุดดิ้งนม", kind: "dessert", icon: "🍮", price: 26, unlock: 32, level: 3, desc: "นุ่มละมุน", recipe: { container: "box", ingredients: ["นมสด", "ไข่"], quantity: "less", topping: "caramel" } },
    { id: "brownie", name: "บราวนี่", kind: "dessert", icon: "🍫", price: 28, unlock: 36, level: 4, desc: "ช็อกโกแลตเข้มข้น", recipe: { container: "tray", ingredients: ["ผงโกโก้", "เนย"], quantity: "more", topping: "choco" } },
    { id: "cupcake", name: "คัพเค้ก", kind: "dessert", icon: "🧁", price: 30, unlock: 40, level: 5, desc: "ครีมนุ่มหวาน", recipe: { container: "plate", ingredients: ["แป้งเค้ก", "วิปครีม"], quantity: "normal", topping: "fruit" } },
  ];
  const CAFE_INGREDIENT_POOL = {
    drink: ["ชาไทย", "กาแฟ", "นมสด", "นมข้น", "ชาเขียว", "มะนาว", "น้ำเชื่อม", "วิปครีม"],
    dessert: ["แป้งคุกกี้", "เนย", "นมสด", "ไข่", "ผงโกโก้", "แป้งครัวซองต์", "แป้งเค้ก", "วิปครีม"],
  };
  const CAFE_PREP_OPTIONS = {
    drink: {
      containers: [{ id: "hot", label: "แก้วร้อน", icon: "☕" }, { id: "cold", label: "แก้วเย็น", icon: "🥤" }, { id: "glass", label: "แก้วใส", icon: "🍹" }],
      quantities: [{ id: "less", label: "หวานน้อย", icon: "🍬" }, { id: "normal", label: "หวานปกติ", icon: "🍬" }, { id: "more", label: "หวานมาก", icon: "🍬" }],
      toppings: [{ id: "none", label: "ไม่ใส่ท็อปปิง", icon: "🚫" }, { id: "pearl", label: "ไข่มุก", icon: "🟤" }, { id: "cream", label: "วิปครีม", icon: "☁️" }, { id: "caramel", label: "ซอสคาราเมล", icon: "🍯" }],
    },
    dessert: {
      containers: [{ id: "plate", label: "จานหวาน", icon: "🍽️" }, { id: "box", label: "กล่องขนม", icon: "📦" }, { id: "tray", label: "ถาดไม้", icon: "🪵" }],
      quantities: [{ id: "less", label: "ชิ้นเล็ก", icon: "📏" }, { id: "normal", label: "ขนาดปกติ", icon: "📏" }, { id: "more", label: "ชิ้นใหญ่", icon: "📏" }],
      toppings: [{ id: "none", label: "ไม่ตกแต่งเพิ่ม", icon: "🚫" }, { id: "cream", label: "วิปครีม", icon: "☁️" }, { id: "caramel", label: "ซอสคาราเมล", icon: "🍯" }, { id: "choco", label: "ซอสช็อกโกแลต", icon: "🍫" }, { id: "fruit", label: "ผลไม้สด", icon: "🍓" }],
    },
  };
  const CAFE_DECOR_SLOTS = [
    { id: "wall-left", label: "ผนังซ้าย" },
    { id: "wall-right", label: "ผนังขวา" },
    { id: "corner", label: "มุมร้าน" },
    { id: "floor", label: "พื้นกลางร้าน" },
    { id: "table", label: "โต๊ะลูกค้า" },
    { id: "counter", label: "เคาน์เตอร์" },
  ];
  const CAFE_DECOR_DEFAULT_SLOT = { art: "wall-left", lamp: "wall-right", plant: "corner", rug: "floor", cushion: "table", cakeStand: "counter" };
  const CAFE_DECOR = [
    { id: "plant", name: "กระถางต้นไม้", icon: "🪴", cost: 35, level: 1, desc: "เพิ่มความสดชื่น" },
    { id: "rug", name: "พรมขนฟู", icon: "🧶", cost: 40, level: 1, desc: "นุ่มสบายตา" },
    { id: "lamp", name: "โคมไฟอุ่น ๆ", icon: "💡", cost: 45, level: 2, desc: "บรรยากาศอบอุ่น" },
    { id: "art", name: "ภาพวาดผนัง", icon: "🖼️", cost: 50, level: 3, desc: "มุมถ่ายรูปน่ารัก" },
    { id: "cushion", name: "หมอนนุ่ม ๆ", icon: "🧸", cost: 35, level: 2, desc: "มุมนั่งชิล" },
    { id: "cakeStand", name: "ชั้นวางขนม", icon: "🍰", cost: 55, level: 4, desc: "โชว์ขนมหวาน" },
  ];
  const CAFE_STAFF = [
    { id: "barista", name: "น้องฟอง", role: "บาริสต้า", icon: "🧑‍🍳", cost: 70, bonus: 2, level: 1 },
    { id: "cleaner", name: "น้องสะอาด", role: "ดูแลร้าน", icon: "🧹", cost: 65, bonus: 1, level: 1 },
    { id: "cashier", name: "น้องยิ้ม", role: "แคชเชียร์", icon: "🧑‍💼", cost: 85, bonus: 3, level: 2 },
    { id: "baker", name: "น้องขนม", role: "คนทำขนม", icon: "👩‍🍳", cost: 95, bonus: 3, level: 3 },
  ];
  const CAFE_CUSTOMERS = [
    { name: "น้องมะนาว", face: "🐰" },
    { name: "น้องส้ม", face: "🐱" },
    { name: "น้องฟ้า", face: "🐻" },
    { name: "น้องมิ้นท์", face: "🐼" },
    { name: "น้องพีช", face: "🦊" },
  ];
  const CAFE_THEMES = [
    { id: "cream", name: "ธีมครีม", level: 1 },
    { id: "pink", name: "ธีมชมพู", level: 1 },
    { id: "mint", name: "ธีมมิ้นต์", level: 2 },
    { id: "lavender", name: "ธีมลาเวนเดอร์", level: 3 },
  ];
  const CAFE_COLORS = [
    { id: "pink", name: "สีชมพู" },
    { id: "mint", name: "สีมิ้นต์" },
    { id: "sky", name: "สีฟ้า" },
    { id: "cream", name: "สีครีม" },
  ];
  const CAFE_AVATARS = ["☕", "🧋", "🍰", "🧁", "🐻", "🐰", "🌸", "⭐"];
  const CAFE_MISSION_DEFS = [
    { id: "nameSet", title: "ตั้งชื่อคาเฟ่ให้สำเร็จ", desc: "เปิดตั้งค่าแล้วตั้งชื่อร้านของตัวเอง", coins: 30, xp: 20, check: () => cafeState.cafeName.trim().length > 0 && cafeState.cafeName.trim() !== "Mini Cafe" },
    { id: "firstDrink", title: "ทำเครื่องดื่มเมนูแรก", desc: "ทำเครื่องดื่มและเสิร์ฟให้ลูกค้าคนแรก", coins: 25, xp: 15, check: () => cafeState.served >= 1 },
    { id: "serve3", title: "เสิร์ฟลูกค้าให้สำเร็จ 3 คน", desc: "ทำออเดอร์ให้ถูกต้องครบ 3 ออเดอร์", coins: 45, xp: 25, check: () => cafeState.served >= 3 },
    { id: "coinsGoal", title: "สะสมเหรียญให้ครบ 150 เหรียญ", desc: "มีเหรียญในร้านอย่างน้อย 150 เหรียญ", coins: 50, xp: 30, check: () => cafeState.coins >= 150 },
    { id: "decorBought", title: "ซื้อของตกแต่งร้าน 1 ชิ้น", desc: "ซื้อของตกแต่งอย่างน้อย 1 อย่าง", coins: 35, xp: 20, check: () => cafeState.decor.length >= 1 },
    { id: "friendAdded", title: "เพิ่มเพื่อน 1 คน", desc: "ส่งคำขอและเป็นเพื่อนกับผู้เล่นคนอื่นให้สำเร็จ", coins: 40, xp: 25, check: () => cafeFriends.friends.length >= 1 },
    { id: "visitFriend", title: "เยี่ยมชมคาเฟ่เพื่อน 1 ร้าน", desc: "กดเยี่ยมชมคาเฟ่ของเพื่อนจากหน้า Friends", coins: 40, xp: 25, check: () => cafeState.visitedFriends.length >= 1 },
  ];
  const CAFE_GUIDE_STEPS = [
    {
      art: { main: "🏪", left: "🎀", right: "✨" },
      title: "ขั้นตอนที่ 1: สร้างคาเฟ่ของตัวเอง",
      items: ["ตั้งชื่อร้านคาเฟ่", "เลือกธีมร้านและสีร้านที่ชอบ", "เลือกรูปโปรไฟล์ร้าน", "เริ่มต้นด้วยร้านขนาดเล็ก แล้วค่อย ๆ ต่อยอด"],
      note: "ในเกมนี้: เปิดปุ่มตั้งค่าเพื่อตั้งชื่อร้าน เลือกธีม สีร้าน และรูปโปรไฟล์ได้เลย",
    },
    {
      art: { main: "🐰", left: "🔔", right: "💬" },
      title: "ขั้นตอนที่ 2: รับออเดอร์ลูกค้า",
      items: ["ลูกค้าจะเดินเข้าทางประตูร้าน", "กล่องข้อความจะบอกสิ่งที่ลูกค้าต้องการ", "อ่านออเดอร์ให้ละเอียดทั้งเครื่องดื่มและขนม", "กดปุ่มเปิดรับลูกค้าเพื่อเริ่มทำ"],
      note: "ในเกมนี้: ลูกค้าจะเดินเข้าประตูด้านซ้ายมารอที่เคาน์เตอร์ แล้วมีเวลาจำกัดในการทำออเดอร์",
    },
    {
      art: { main: "🧋", left: "🍰", right: "✨" },
      title: "ขั้นตอนที่ 3: ทำเครื่องดื่มและขนม",
      items: ["เลือกแก้วหรือภาชนะ", "เลือกส่วนผสมตามสูตร", "เลือกปริมาณส่วนผสมให้ถูกต้อง", "เพิ่มท็อปปิง", "ตกแต่งเมนูให้สวยงาม", "กดเสิร์ฟเมื่อตรวจสอบเสร็จแล้ว"],
      note: "ในเกมนี้: แตะเมนูในโซนชง แล้วลงมือเลือกภาชนะ ส่วนผสม ปริมาณ และท็อปปิงในโซนทำอาหารให้ตรงสูตร قبلกดเสร็จ",
    },
    {
      art: { main: "🪙", left: "💖", right: "📈" },
      title: "ขั้นตอนที่ 4: รับเงินและ EXP",
      items: ["เมื่อทำออเดอร์ถูกต้อง ลูกค้าจะจ่ายเงิน", "ได้รับเหรียญและ EXP", "หากทำผิด ให้แสดงคำแนะนำว่าผิดตรงไหน", "ถ้าหมดเวลาลูกค้าจะเดินออกจากร้านทันที"],
      note: "ในเกมนี้: มีเวลาทำออเดอร์ 2 นาที ถ้าเลือกไม่ตรงระบบจะบอกให้ลองใหม่ก่อนเวลาหมด",
    },
    {
      art: { main: "⭐", left: "📈", right: "🎁" },
      title: "ขั้นตอนที่ 5: เพิ่มเลเวล",
      items: ["สะสม EXP จากการทำภารกิจและออเดอร์", "เมื่อ EXP เต็ม จะเลื่อนระดับ", "ปลดล็อกเมนูใหม่", "ปลดล็อกอุปกรณ์และเฟอร์นิเจอร์ใหม่", "ปลดล็อกพื้นที่ร้านและธีมใหม่ตามความก้าวหน้า"],
      note: "ในเกมนี้: ดูแถบ EXP ใต้ชื่อร้าน แล้วดูของที่ปลดล็อกใหม่ได้ในสถานีชงและร้านค้า",
    },
    {
      art: { main: "🛋️", left: "🪴", right: "🖼️" },
      title: "ขั้นตอนที่ 6: ตกแต่งร้าน",
      items: ["เข้าหน้า Shop (ปุ่มร้านค้า)", "เลือกเฟอร์นิเจอร์ที่ต้องการ", "ใช้เหรียญซื้อของตกแต่ง", "นำของไปจัดวางในร้าน", "กดบันทึกเพื่อเก็บรูปแบบร้าน"],
      note: "ในเกมนี้: กดปุ่มจัดโซนของตกแต่งที่มุมภายในร้าน เลือกของจากแถบด้านล่าง แล้วแตะช่องที่ต้องการวาง",
    },
    {
      art: { main: "👭", left: "💌", right: "➕" },
      title: "ขั้นตอนที่ 7: เพิ่มเพื่อน",
      items: ["เปิดหน้า Friends (ปุ่มเพื่อน)", "ค้นหา Username หรือ Friend ID", "ส่งคำขอเป็นเพื่อน", "รออีกฝ่ายตอบรับ", "เมื่อเป็นเพื่อนกันแล้ว สามารถเยี่ยมชมคาเฟ่ได้"],
      note: "ในเกมนี้: กดปุ่มเพื่อน แล้วค้นหาด้วยชื่อที่แสดงหรือ Friend ID ของเพื่อน",
    },
    {
      art: { main: "🏡", left: "❤️", right: "📖" },
      title: "ขั้นตอนที่ 8: เยี่ยมชมคาเฟ่เพื่อน",
      items: ["เข้าเมนู Friends", "เลือกชื่อเพื่อน", "กด Visit Café (เยี่ยมชมคาเฟ่)", "ชมการตกแต่งร้านของเพื่อน", "กดหัวใจและเขียนข้อความใน Guestbook ได้"],
      note: "ในเกมนี้: ปุ่มเยี่ยมชมคาเฟ่จะอยู่ข้างชื่อเพื่อนในรายการเพื่อนของฉัน",
    },
  ];
  const CAFE_GUIDE_CATEGORIES = [
    {
      id: "drinks", icon: "🧋", art: { main: "🧋", left: "🥛", right: "✨" }, title: "การทำเครื่องดื่ม",
      intro: "ชงเครื่องดื่มให้ตรงกับที่ลูกค้าสั่ง แล้วค่อยส่งพร้อมขนม",
      lines: ["ดูออเดอร์ว่าลูกค้าต้องการเครื่องดื่มอะไร", "แตะเมนูเครื่องดื่มที่ตรงกับออเดอร์ในโซนชงเครื่องดื่มและเบเกอรี่", "เลือกภาชนะ ส่วนผสม ปริมาณ และท็อปปิงตามสูตรในโซนทำอาหาร แล้วกดเสร็จ", "ตรวจสอบรายการในถาด แล้วกดเสิร์ฟก่อนเวลาหมด"],
      tip: "ดูสูตรได้จากปุ่ม 'ดูสูตรของเมนูนี้' ในโซนทำอาหาร",
    },
    {
      id: "desserts", icon: "🍰", art: { main: "🍰", left: "🍪", right: "🍓" }, title: "การทำขนม",
      intro: "ออเดอร์ทุกออเดอร์จะมีขนมคู่กับเครื่องดื่มเสมอ",
      lines: ["ออเดอร์ทุกอันจะมีขนมคู่กับเครื่องดื่ม", "แตะขนมที่ตรงกับออเดอร์ในกล่องออเดอร์ลูกค้า", "เลือกภาชนะ ส่วนผสม ปริมาณ และท็อปปิงให้ตรงสูตร", "ทั้งเครื่องดื่มและขนมต้องถูกต้องจึงจะเสิร์ฟสำเร็จ"],
      tip: "ทั้งเครื่องดื่มและขนมต้องตรงทั้งคู่ ปุ่มเสิร์ฟจึงจะทำงาน",
    },
    {
      id: "orders", icon: "📝", art: { main: "📝", left: "🔔", right: "🐰" }, title: "การรับออเดอร์",
      intro: "อ่านออเดอร์ให้ละเอียดก่อนเริ่มทำทุกครั้ง",
      lines: ["กดปุ่มเปิดรับลูกค้า ลูกค้าจะเดินเข้าทางประตูด้านซ้าย", "อ่านชื่อลูกค้าและรายการที่ต้องการในกล่องออเดอร์", "ทำออเดอร์ให้เสร็จภายในเวลาที่กำหนด ถ้าหมดเวลาลูกค้าจะออกจากร้านทันที"],
      tip: "อ่านชื่อลูกค้าและรายการให้ครบก่อนกดเสิร์ฟนะ",
    },
    {
      id: "level", icon: "⭐", art: { main: "⭐", left: "🪙", right: "📈" }, title: "ระบบเลเวลและ EXP",
      intro: "ยิ่งทำออเดอร์และภารกิจสำเร็จ ยิ่งเลเวลสูงขึ้น",
      lines: ["เสิร์ฟออเดอร์และทำภารกิจจะได้รับ EXP", "เมื่อแถบ EXP เต็ม เลเวลจะเพิ่มขึ้น", "เลเวลสูงขึ้นจะปลดล็อกเมนู พนักงาน เฟอร์นิเจอร์ และธีมร้านใหม่"],
      tip: "อย่าลืมเปิดหน้าภารกิจเพื่อรับเหรียญและ EXP เพิ่ม",
    },
    {
      id: "shop", icon: "🛒", art: { main: "🛒", left: "🪴", right: "🧸" }, title: "การซื้อของและตกแต่งร้าน",
      intro: "เปลี่ยนร้านเล็ก ๆ ให้เป็นคาเฟ่ในฝันด้วยของน่ารัก ๆ",
      lines: ["กดปุ่มร้านค้าเพื่อไปยังส่วนตกแต่งร้าน", "เลือกซื้อของตกแต่งด้วยเหรียญในร้าน", "กดปุ่มจัดโซนของตกแต่งที่มุมภายในร้าน เลือกของแล้วแตะช่องที่ต้องการวาง"],
      tip: "จัดวางของในมุมภายในร้านได้ตามใจ แล้วกดบันทึกร้านเพื่อเก็บรูปแบบ",
    },
    {
      id: "friends", icon: "👥", art: { main: "👥", left: "➕", right: "💌" }, title: "ระบบเพื่อน",
      intro: "ชวนเพื่อนมาเที่ยวร้านของเราได้ง่าย ๆ",
      lines: ["กดปุ่มเพื่อนในแถบเมนูด้านบนของเกม", "ค้นหาด้วยชื่อที่แสดงหรือ Friend ID ของอีกฝ่าย", "ส่งคำขอและรอให้อีกฝ่ายตอบรับ"],
      tip: "ค้นหาด้วย Friend ID จะเจอเพื่อนแน่นอน",
    },
    {
      id: "visit", icon: "🏡", art: { main: "🏡", left: "❤️", right: "📖" }, title: "การเยี่ยมชมคาเฟ่",
      intro: "ไปชมร้านเพื่อน แล้วฝากข้อความหวาน ๆ ไว้ได้",
      lines: ["เมื่อเป็นเพื่อนกันแล้ว กดเยี่ยมชมคาเฟ่จากรายชื่อเพื่อน", "ดูธีมร้าน ของตกแต่ง และพนักงานของเพื่อน", "กดหัวใจหรือส่งข้อความใน Guestbook ให้เพื่อน"],
      tip: "กดหัวใจหรือเขียน Guestbook ให้เพื่อนได้ทุกครั้งที่ไปเยี่ยม",
    },
    {
      id: "settings", icon: "⚙️", art: { main: "⚙️", left: "🎀", right: "💾" }, title: "การตั้งค่าและบันทึกเกม",
      intro: "ปรับร้านและข้อมูลเกมให้เป็นแบบที่ชอบได้ตลอดเวลา",
      lines: ["ตั้งชื่อคาเฟ่ เลือกธีม สีร้าน และรูปโปรไฟล์ได้ในหน้าตั้งค่า", "เปิดหรือปิดเสียงได้ตลอดเวลา", "ความคืบหน้าจะบันทึกอัตโนมัติ และไม่รีเซ็ตข้อมูลเดิมของผู้เล่น"],
      tip: "ความคืบหน้าบันทึกอัตโนมัติ ไม่รีเซ็ตข้อมูลเดิมของผู้เล่น",
    },
  ];
  const CAFE_GUIDE_SPEECH = {
    steps: "สวัสดี! ฉันจะพาดูวิธีเล่น Mini Café ทั้ง 8 ขั้นตอนแบบเข้าใจง่าย ๆ นะ",
    drinks: "เวลาเลือกเครื่องดื่ม ดูที่กล่องออเดอร์ลูกค้าก่อนนะ อย่าลืมตรวจในถาดก่อนเสิร์ฟ",
    desserts: "ออเดอร์ทุกอันมีขนมคู่กับเครื่องดื่ม เลือกให้ตรงทั้งคู่เลย",
    orders: "ค่อย ๆ อ่านออเดอร์ให้ละเอียด แล้วค่อยเริ่มทำนะ",
    level: "สะสม EXP ไปเรื่อย ๆ แล้วร้านเราจะเก่งขึ้นเอง!",
    shop: "ของตกแต่งน่ารัก ๆ รออยู่ที่ร้านค้า ลองซื้อมาประดับร้านสิ",
    friends: "ชวนเพื่อนมาเที่ยวร้านกันเถอะ ค้นหาด้วย Friend ID ได้เลย",
    visit: "ไปเยี่ยมร้านเพื่อนแล้วอย่าลืมกดหัวใจหรือเขียน Guestbook นะ",
    settings: "ปรับธีม สีร้าน และเปิด-ปิดเสียงได้ในหน้าตั้งค่าเลย",
  };
  const CAFE_TUTORIAL_STEPS = [
    { title: "กดตรงนี้เพื่อรับออเดอร์", text: "แตะปุ่มเปิดรับลูกค้า แล้วลูกค้าจะเดินเข้าทางประตูร้านมาเอง", selector: () => "#cafe-new-order", action: "click" },
    { title: "เลือกเมนูที่ลูกค้าต้องการ", text: () => { const item = cafeOrder ? cafeMenuById.get(cafeOrder.drink) : null; return item ? `ลูกค้าอยากได้เครื่องดื่ม ${item.name} แตะเมนูนั้นเพื่อเริ่มทำ` : "แตะเมนูเครื่องดื่มที่ลูกค้าต้องการ"; }, selector: () => cafeOrder ? `#cafe-stations [data-cafe-action="station"][data-kind="drink"][data-id="${cafeOrder.drink}"]` : null, action: "click" },
    { title: "ลงมือทำเครื่องดื่มเอง", text: "เลือกภาชนะ ส่วนผสม ปริมาณ และท็อปปิงให้ตรงสูตรในโซนทำอาหาร แล้วกด 'เสร็จแล้ว วางในถาด'", selector: () => "#cafe-prep:not([hidden])", action: "wait", waitFor: "drink-ready" },
    { title: "เลือกเบเกอรี่ที่ลูกค้าต้องการ", text: () => { const item = cafeOrder ? cafeMenuById.get(cafeOrder.dessert) : null; return item ? `ลูกค้าอยากได้ขนม ${item.name} แตะขนมนั้นเพื่อเริ่มทำ` : "แตะขนมที่ลูกค้าต้องการ"; }, selector: () => cafeOrder ? `#cafe-stations [data-cafe-action="station"][data-kind="dessert"][data-id="${cafeOrder.dessert}"]` : null, action: "click" },
    { title: "ลงมือทำเบเกอรี่เอง", text: "เลือกภาชนะ ส่วนผสม ปริมาณ และท็อปปิงให้ตรงสูตรให้ครบ แล้วกด 'เสร็จแล้ว วางในถาด'", selector: () => "#cafe-prep:not([hidden])", action: "wait", waitFor: "dessert-ready" },
    { title: "กดเสิร์ฟก่อนเวลาหมด", text: "ตรวจสอบเครื่องดื่มและขนมในถาด แล้วกดปุ่มเสิร์ฟออเดอร์ก่อนเวลาหมด!", selector: () => "#cafe-serve", action: "wait", waitFor: "served" },
    { title: "รับเหรียญและ EXP", text: "เมื่อเสิร์ฟถูกต้อง ลูกค้าจะจ่ายเหรียญและมอบ EXP ให้ร้านของเรา", selector: () => ".cafe-stats", action: "button" },
    { title: "เปิดร้านค้าเพื่อซื้อของตกแต่ง", text: "ลองกดปุ่มร้านค้าเพื่อไปดูของตกแต่งน่ารัก ๆ ของร้านเรา", selector: () => "#cafe-open-shop", action: "click" },
  ];
  let cafeMascotSeq = 0;
  function cafeMascotSvg() {
    cafeMascotSeq += 1;
    const uid = cafeMascotSeq;
    return `<svg class="cafe-mascot-svg" viewBox="0 0 140 140" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="cafeCup${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fffdf9"/>
          <stop offset="50%" stop-color="#ffe7f1"/>
          <stop offset="100%" stop-color="#ffc3da"/>
        </linearGradient>
        <linearGradient id="cafeCoffee${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e3a883"/>
          <stop offset="100%" stop-color="#b8734f"/>
        </linearGradient>
      </defs>
      <ellipse cx="70" cy="125" rx="43" ry="9" fill="#c986a5" opacity="0.22"/>
      <g class="cafe-steam">
        <path d="M50 35c-6-8 5-12 0-21" fill="none" stroke="#ffd3e5" stroke-width="5" stroke-linecap="round"/>
        <path d="M70 31c-6-9 6-13 0-23" fill="none" stroke="#fff0c2" stroke-width="5" stroke-linecap="round"/>
        <path d="M90 35c-6-8 5-12 0-21" fill="none" stroke="#c8f0df" stroke-width="5" stroke-linecap="round"/>
      </g>
      <ellipse cx="70" cy="114" rx="51" ry="11" fill="#fff8fc" stroke="#f4c2d8" stroke-width="3"/>
      <circle cx="108" cy="78" r="17" fill="none" stroke="#ffc6dd" stroke-width="9"/>
      <path d="M27 52c0 34 12 56 43 58 31-2 43-24 43-58H27Z" fill="url(#cafeCup${uid})" stroke="#ffffff" stroke-width="4" stroke-linejoin="round"/>
      <path d="M32 72c8 24 25 33 38 34 13-1 30-10 38-34" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="70" cy="52" rx="45" ry="13" fill="#fffdfb" stroke="#f3bdd5" stroke-width="3"/>
      <ellipse cx="70" cy="52" rx="36" ry="8.5" fill="url(#cafeCoffee${uid})"/>
      <path d="M51 51c8-5 22-5 31 0" fill="none" stroke="#f8ddc7" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
      <g class="cafe-face">
        <ellipse cx="53" cy="78" rx="6" ry="7.5" fill="#5a3448"/>
        <ellipse cx="87" cy="78" rx="6" ry="7.5" fill="#5a3448"/>
        <circle cx="55" cy="75.5" r="2.2" fill="#ffffff"/>
        <circle cx="89" cy="75.5" r="2.2" fill="#ffffff"/>
        <ellipse cx="39" cy="89" rx="8" ry="4.5" fill="#ff9ec2" opacity="0.55"/>
        <ellipse cx="101" cy="89" rx="8" ry="4.5" fill="#ff9ec2" opacity="0.55"/>
        <path d="M62 88c4 7 12 7 16 0" fill="none" stroke="#75455f" stroke-width="3.5" stroke-linecap="round"/>
      </g>
      <g class="cafe-sparkles">
        <path d="M18 38l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" fill="#ffd166"/>
        <path d="M121 46l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5 1.5-4Z" fill="#ff9ec2"/>
      </g>
    </svg>`;
  }
  function cafeApplyMascots() {
    document.querySelectorAll(".cafe-mascot").forEach((el) => {
      el.innerHTML = cafeMascotSvg();
    });
  }
  const cafeRoot = document.getElementById("cafe-game");
  const cafeMenuById = new Map(CAFE_MENU.map((item) => [item.id, item]));
  const cafeDecorById = new Map(CAFE_DECOR.map((item) => [item.id, item]));
  const cafeStaffById = new Map(CAFE_STAFF.map((item) => [item.id, item]));
  const cafeStarterMenu = ["thaiTea", "latte", "cookie"];
  const cafeDefaultMissions = () => ({
    nameSet: false,
    firstDrink: false,
    serve3: false,
    coinsGoal: false,
    decorBought: false,
    friendAdded: false,
    visitFriend: false,
  });

  let cafeState = defaultCafeState();
  let cafeOrder = null;
  let cafeTray = { drink: null, dessert: null };
  let cafePrep = null;
  let cafeDecorMode = false;
  let cafeSelectedDecor = null;
  let cafeCustomerWalkTimer = null;
  let cafeCustomerBubbleTimer = null;
  let cafeFriends = { friends: [], incoming: [], sent: [] };
  let cafeSearchResults = [];
  let cafeVisitData = null;
  let cafeVisitFriendId = null;
  let cafeSettingsDraft = null;
  let cafeAudioCtx = null;
  let cafeGuideTab = "steps";
  let cafeTutorialActive = false;
  let cafeTutorialIndex = 0;
  let cafeTutorialTimer = null;
  let cafeSaveTimer = null;
  cafeApplyMascots();

  function cafeEsc(value) {
    return String(value ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  function defaultCafeState() {
    return {
      coins: 120,
      served: 0,
      unlocked: cafeStarterMenu.slice(),
      decor: [],
      decorLayout: {},
      staff: [],
      level: 1,
      xp: 0,
      cafeName: "Mini Cafe",
      cafeTheme: "cream",
      cafeColor: "pink",
      cafeAvatar: "☕",
      soundOn: true,
      tutorialVersion: 2,
      tutorialStep: 0,
      tutorialRewardGiven: false,
      missions: cafeDefaultMissions(),
      visitedFriends: [],
    };
  }

  function cafeXpNeeded(level) {
    return 60 + (level - 1) * 50;
  }

  function normalizeCafeState(raw) {
    const base = defaultCafeState();
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return base;
    base.coins = Number.isFinite(Number(raw.coins)) ? Math.max(0, Math.floor(Number(raw.coins))) : base.coins;
    base.served = Number.isFinite(Number(raw.served)) ? Math.max(0, Math.floor(Number(raw.served))) : 0;
    base.level = Number.isFinite(Number(raw.level)) ? Math.max(1, Math.min(50, Math.floor(Number(raw.level)))) : 1;
    base.xp = Number.isFinite(Number(raw.xp)) ? Math.max(0, Math.floor(Number(raw.xp))) : 0;
    const unlocked = Array.isArray(raw.unlocked) ? raw.unlocked.filter((id) => cafeMenuById.has(id)) : [];
    base.unlocked = Array.from(new Set([...cafeStarterMenu, ...unlocked]));
    base.decor = Array.isArray(raw.decor) ? Array.from(new Set(raw.decor.filter((id) => cafeDecorById.has(id)))) : [];
    base.decorLayout = {};
    const slotIds = new Set(CAFE_DECOR_SLOTS.map((slot) => slot.id));
    const placedDecor = new Set();
    if (raw.decorLayout && typeof raw.decorLayout === "object" && !Array.isArray(raw.decorLayout)) {
      CAFE_DECOR_SLOTS.forEach((slot) => {
        const decorId = raw.decorLayout[slot.id];
        if (slotIds.has(slot.id) && base.decor.includes(decorId) && !placedDecor.has(decorId)) {
          base.decorLayout[slot.id] = decorId;
          placedDecor.add(decorId);
        }
      });
    } else {
      base.decor.forEach((decorId) => {
        const slotId = CAFE_DECOR_DEFAULT_SLOT[decorId];
        if (slotId && slotIds.has(slotId) && !base.decorLayout[slotId] && !placedDecor.has(decorId)) {
          base.decorLayout[slotId] = decorId;
          placedDecor.add(decorId);
        }
      });
    }
    base.staff = Array.isArray(raw.staff) ? Array.from(new Set(raw.staff.filter((id) => cafeStaffById.has(id)))) : [];
    base.cafeName = typeof raw.cafeName === "string" && raw.cafeName.trim() ? raw.cafeName.trim().slice(0, 30) : base.cafeName;
    base.cafeTheme = CAFE_THEMES.some((theme) => theme.id === raw.cafeTheme) ? raw.cafeTheme : base.cafeTheme;
    base.cafeColor = CAFE_COLORS.some((color) => color.id === raw.cafeColor) ? raw.cafeColor : base.cafeColor;
    base.cafeAvatar = CAFE_AVATARS.includes(raw.cafeAvatar) ? raw.cafeAvatar : base.cafeAvatar;
    if (typeof raw.soundOn === "boolean") base.soundOn = raw.soundOn;
    if (raw.missions && typeof raw.missions === "object") {
      Object.keys(base.missions).forEach((key) => {
        if (raw.missions[key]) base.missions[key] = true;
      });
    }
    base.visitedFriends = Array.isArray(raw.visitedFriends)
      ? Array.from(new Set(raw.visitedFriends.map(Number).filter((id) => Number.isInteger(id) && id > 0)))
      : [];
    const hasSavedTutorialStep = raw.tutorialStep !== undefined && raw.tutorialStep !== null && Number.isFinite(Number(raw.tutorialStep));
    if (hasSavedTutorialStep) {
      base.tutorialStep = Math.max(0, Math.min(CAFE_TUTORIAL_STEPS.length, Math.floor(Number(raw.tutorialStep))));
      base.tutorialRewardGiven = Boolean(raw.tutorialRewardGiven);
    } else {
      const hasProgress =
        base.served > 0 ||
        base.level > 1 ||
        base.xp > 0 ||
        base.decor.length > 0 ||
        base.staff.length > 0 ||
        base.visitedFriends.length > 0 ||
        Object.values(base.missions).some(Boolean) ||
        (base.cafeName && base.cafeName !== "Mini Cafe");
      base.tutorialStep = hasProgress ? CAFE_TUTORIAL_STEPS.length : 0;
      base.tutorialRewardGiven = hasProgress ? true : Boolean(raw.tutorialRewardGiven);
    }
    const savedTutorialVersion = Number(raw.tutorialVersion);
    if (!Number.isFinite(savedTutorialVersion) || savedTutorialVersion < 2) {
      const oldStep = raw.tutorialStep;
      if (oldStep !== undefined && oldStep !== null && Number.isFinite(Number(oldStep))) {
        base.tutorialStep = Number(oldStep) >= 4 ? CAFE_TUTORIAL_STEPS.length : 0;
      }
    }
    base.tutorialVersion = 2;
    return base;
  }

  function cafeShowMessage(text, success = false) {
    const box = document.getElementById("cafe-message");
    if (!box) return;
    box.textContent = text;
    box.className = "cafe-message" + (success ? " success" : "");
  }

  function cafeEnsureAudio() {
    if (!cafeAudioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) cafeAudioCtx = new Ctx();
    }
    if (cafeAudioCtx && cafeAudioCtx.state === "suspended") {
      cafeAudioCtx.resume().catch(() => {});
    }
  }

  function cafePlaySound(kind) {
    if (!cafeState.soundOn) return;
    cafeEnsureAudio();
    if (!cafeAudioCtx) return;
    const now = cafeAudioCtx.currentTime;
    const tones =
      kind === "serve"
        ? [[784, 0, 0.12], [988, 0.09, 0.16]]
        : kind === "buy"
          ? [[660, 0, 0.09], [880, 0.07, 0.11]]
          : kind === "fail"
            ? [[330, 0, 0.13], [247, 0.13, 0.2]]
            : [[520, 0, 0.07]];
    tones.forEach(([freq, offset, dur]) => {
      const osc = cafeAudioCtx.createOscillator();
      const gain = cafeAudioCtx.createGain();
      osc.type = kind === "serve" ? "sine" : "triangle";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.08, now + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);
      osc.connect(gain);
      gain.connect(cafeAudioCtx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + dur + 0.03);
    });
  }

  function saveCafeState() {
    clearTimeout(cafeSaveTimer);
    cafeSaveTimer = setTimeout(async () => {
      try {
        await api("/api/cafe-state", { method: "PUT", body: { state: cafeState } });
      } catch (error) {
        cafeShowMessage(error.message || "บันทึกข้อมูลร้านไม่สำเร็จ");
      }
    }, 180);
  }

  function cafeAddXp(amount) {
    cafeState.xp += amount;
    let leveled = false;
    while (cafeState.level < 50 && cafeState.xp >= cafeXpNeeded(cafeState.level)) {
      cafeState.xp -= cafeXpNeeded(cafeState.level);
      cafeState.level += 1;
      leveled = true;
    }
    if (leveled) {
      cafeShowMessage(`เลเวลอัป! ตอนนี้เลเวล ${cafeState.level} ปลดล็อกเมนูและของใหม่แล้ว`, true);
    }
    return leveled;
  }

  function cafeUpdateMissions() {
    let changed = false;
    let guard = 0;
    let newlyDone = [];
    do {
      newlyDone = [];
      CAFE_MISSION_DEFS.forEach((mission) => {
        if (!cafeState.missions[mission.id] && mission.check()) {
          cafeState.missions[mission.id] = true;
          cafeState.coins += mission.coins;
          cafeAddXp(mission.xp);
          newlyDone.push(mission);
          changed = true;
        }
      });
      guard++;
    } while (newlyDone.length > 0 && guard < 3);
    if (changed) {
      saveCafeState();
      renderCafe();
      renderCafeMissions();
      cafeShowMessage(
        `ทำภารกิจสำเร็จ: ${newlyDone.map((m) => m.title).join(", ")}! รับรางวัลแล้ว`,
        true
      );
    }
  }

  function createCafeOrder() {
    const drinks = cafeState.unlocked.filter((id) => cafeMenuById.get(id)?.kind === "drink");
    const desserts = cafeState.unlocked.filter((id) => cafeMenuById.get(id)?.kind === "dessert");
    if (!drinks.length || !desserts.length) return null;
    const customer = CAFE_CUSTOMERS[Math.floor(Math.random() * CAFE_CUSTOMERS.length)];
    return {
      customer,
      drink: drinks[Math.floor(Math.random() * drinks.length)],
      dessert: desserts[Math.floor(Math.random() * desserts.length)],
      tip: Math.floor(Math.random() * 7),
    };
  }

  function cafeStaffBonus() {
    return cafeState.staff.reduce((sum, id) => sum + (cafeStaffById.get(id)?.bonus || 0), 0);
  }

  function cafeShopInner(theme, color, avatar, name, decor, staff) {
    const decorHtml = decor
      .map((id) => {
        const item = cafeDecorById.get(id);
        return item ? `<span class="cafe-decor-item ${item.id}">${item.icon}</span>` : "";
      })
      .join("");
    const staffHtml = staff
      .map((id) => {
        const item = cafeStaffById.get(id);
        return item ? `<span class="cafe-staff-avatar">${item.icon}<span>${cafeEsc(item.name)}</span></span>` : "";
      })
      .join("");
    return `<div class="cafe-decor-layer">${decorHtml}</div>
      <div class="cafe-shop-window"></div>
      <div class="cafe-shop-sign">${cafeEsc(avatar)} ${cafeEsc(name)}</div>
      <div class="cafe-staff-layer">${staffHtml}</div>
      <div class="cafe-shop-counter"><span class="cafe-shop-machine">☕</span></div>`;
  }

  function renderCafeHeading() {
    document.getElementById("cafe-heading").textContent = cafeState.cafeName;
    document.getElementById("cafe-heading-avatar").textContent = cafeState.cafeAvatar;
    document.title = "StudyMate · " + cafeState.cafeName;
  }

  function renderCafeStats() {
    document.getElementById("cafe-level").textContent = String(cafeState.level);
    document.getElementById("cafe-coins").textContent = cafeState.coins.toLocaleString("th-TH");
    document.getElementById("cafe-served").textContent = cafeState.served.toLocaleString("th-TH");
    document.getElementById("cafe-staff-count").textContent = String(cafeState.staff.length);
    const need = cafeXpNeeded(cafeState.level);
    document.getElementById("cafe-xp-text").textContent = `${cafeState.xp} / ${need} EXP`;
    document.getElementById("cafe-xp-fill").style.width = Math.min(100, Math.round((cafeState.xp / need) * 100)) + "%";
  }

  function cafeRecipe(item) {
    return item && item.recipe ? item.recipe : { container: "hot", ingredients: ["กาแฟ", "นมสด"], quantity: "normal", topping: "none" };
  }

  function cafeIngredientOptions(item) {
    const recipe = cafeRecipe(item);
    const pool = CAFE_INGREDIENT_POOL[item.kind] || CAFE_INGREDIENT_POOL.drink;
    const options = recipe.ingredients.slice();
    pool.forEach((name) => {
      if (options.length < 4 && !options.includes(name)) options.push(name);
    });
    return options.slice(0, 4);
  }

  function cafePrepOptionLabel(kind, category, optionId) {
    const list = CAFE_PREP_OPTIONS[kind]?.[category] || [];
    return list.find((option) => option.id === optionId)?.label || optionId;
  }

  function renderCafeOrder() {
    const box = document.getElementById("cafe-order");
    const newBtn = document.getElementById("cafe-new-order");
    if (newBtn) {
      newBtn.disabled = Boolean(cafeOrder);
      newBtn.textContent = cafeOrder ? "กำลังรับออเดอร์..." : "เปิดรับลูกค้า";
    }
    if (!cafeOrder) {
      box.innerHTML = `<div class="cafe-customer"><span class="cafe-customer-face">🔔</span>ยังไม่มีลูกค้า กด "เปิดรับลูกค้า" เพื่อให้ลูกค้าเดินเข้าประตูร้าน</div>`;
      return;
    }
    const drink = cafeMenuById.get(cafeOrder.drink);
    const dessert = cafeMenuById.get(cafeOrder.dessert);
    const reward = drink.price + dessert.price + cafeOrder.tip + cafeStaffBonus();
    const total = CAFE_ORDER_TIME_SECONDS * 1000;
    const left = Math.max(0, (cafeOrder.deadline || Date.now() + total) - Date.now());
    const pct = Math.max(0, Math.min(100, (left / total) * 100));
    const secs = Math.ceil(left / 1000);
    const timeText = `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;
    box.innerHTML = `<div class="cafe-customer">
        <span class="cafe-customer-face">${cafeOrder.customer.face}</span>
        <span class="cafe-customer-name">${cafeEsc(cafeOrder.customer.name)}</span>
        <span class="cafe-order-timer" id="cafe-order-timer">⏳ ${timeText}</span>
      </div>
      <div class="cafe-timer-bar"><div id="cafe-timer-fill" class="cafe-timer-fill${left <= 20000 ? " is-low" : ""}" style="width:${pct}%"></div></div>
      <div class="cafe-order-items">
        <span class="cafe-order-chip">${drink.icon} ${cafeEsc(drink.name)}</span>
        <span class="cafe-order-chip">${dessert.icon} ${cafeEsc(dessert.name)}</span>
      </div>
      <span class="cafe-order-reward">รางวัล +${reward} เหรียญ</span>`;
  }

  function renderCafeTray() {
    const tray = document.getElementById("cafe-tray");
    const serve = document.getElementById("cafe-serve");
    const items = [];
    if (cafeTray.drink) {
      const item = cafeMenuById.get(cafeTray.drink);
      items.push(`<span class="cafe-tray-chip">${item.icon} ${cafeEsc(item.name)}</span>`);
    }
    if (cafeTray.dessert) {
      const item = cafeMenuById.get(cafeTray.dessert);
      items.push(`<span class="cafe-tray-chip">${item.icon} ${cafeEsc(item.name)}</span>`);
    }
    tray.innerHTML = items.length
      ? items.join("")
      : `<span class="cafe-tray-empty">ยังไม่ได้ทำเครื่องดื่มและเบเกอรี่</span>`;
    serve.disabled = !(cafeTray.drink && cafeTray.dessert && cafeOrder);
  }

  function renderCafeStations() {
    const drinks = cafeState.unlocked.filter((id) => cafeMenuById.get(id)?.kind === "drink");
    const desserts = cafeState.unlocked.filter((id) => cafeMenuById.get(id)?.kind === "dessert");
    const group = (title, kind, ids) => `<div class="cafe-station-group"><p class="cafe-station-title">${title}</p><div class="cafe-station-list">${ids
      .map((id) => {
        const item = cafeMenuById.get(id);
        const inTray = cafeTray[kind] === id;
        const preparing = cafePrep && cafePrep.kind === kind && cafePrep.id === id;
        const classes = (inTray ? " selected" : "") + (preparing ? " preparing" : "");
        const mark = inTray ? " ✓" : preparing ? " …" : "";
        return `<button type="button" class="cafe-item-btn${classes}" data-cafe-action="station" data-kind="${kind}" data-id="${id}">${item.icon} ${cafeEsc(item.name)}${mark}</button>`;
      })
      .join("")}</div></div>`;
    document.getElementById("cafe-stations").innerHTML =
      group("เครื่องดื่ม", "drink", drinks) + group("เบเกอรี่", "dessert", desserts);
  }

  function renderCafePrep() {
    const panel = document.getElementById("cafe-prep");
    if (!panel) return;
    if (!cafePrep || !cafeOrder) {
      panel.hidden = true;
      return;
    }
    const item = cafeMenuById.get(cafePrep.id);
    if (!item) {
      cafePrep = null;
      panel.hidden = true;
      return;
    }
    panel.hidden = false;
    document.getElementById("cafe-prep-title").textContent = `กำลังทำ: ${item.icon} ${item.name}`;
    const drink = cafeMenuById.get(cafeOrder.drink);
    const dessert = cafeMenuById.get(cafeOrder.dessert);
    const wrongOrderItem = cafePrep.id !== (cafePrep.kind === "drink" ? cafeOrder.drink : cafeOrder.dessert);
    document.getElementById("cafe-prep-order-hint").innerHTML =
      `ลูกค้าสั่ง: ${drink.icon} ${cafeEsc(drink.name)} + ${dessert.icon} ${cafeEsc(dessert.name)}` +
      (wrongOrderItem ? ` <span class="cafe-prep-wrong">⚠️ เมนูนี้ไม่ตรงกับออเดอร์ลูกค้า</span>` : "");
    const recipe = cafeRecipe(item);
    const opts = CAFE_PREP_OPTIONS[item.kind] || CAFE_PREP_OPTIONS.drink;
    const optionButtons = (list, action, isSelected) =>
      list.map((option) => {
        const selected = isSelected(option) ? " selected" : "";
        return `<button type="button" class="cafe-prep-option${selected}" data-cafe-action="${action}" data-value="${cafeEsc(option.id)}">${option.icon || ""} ${cafeEsc(option.label)}</button>`;
      }).join("");
    document.getElementById("cafe-prep-container").innerHTML =
      optionButtons(opts.containers, "prep-container", (option) => cafePrep.container === option.id);
    const ingredients = cafeIngredientOptions(item);
    document.getElementById("cafe-prep-ingredients").innerHTML = ingredients
      .map((name) => {
        const selected = cafePrep.ingredients.includes(name) ? " selected" : "";
        return `<button type="button" class="cafe-prep-option${selected}" data-cafe-action="prep-ingredient" data-value="${cafeEsc(name)}">🥄 ${cafeEsc(name)}</button>`;
      })
      .join("");
    document.getElementById("cafe-prep-quantity").innerHTML =
      optionButtons(opts.quantities, "prep-quantity", (option) => cafePrep.quantity === option.id);
    document.getElementById("cafe-prep-topping").innerHTML =
      optionButtons(opts.toppings, "prep-topping", (option) => cafePrep.topping === option.id);
    document.getElementById("cafe-recipe-text").textContent =
      `${cafePrepOptionLabel(item.kind, "containers", recipe.container)} + ` +
      recipe.ingredients.map((name) => `🥄 ${name}`).join(" + ") +
      ` + ${cafePrepOptionLabel(item.kind, "quantities", recipe.quantity)}` +
      ` + ${cafePrepOptionLabel(item.kind, "toppings", recipe.topping)}`;
    const markStep = (id, done) => {
      const box = document.getElementById(id);
      if (box) box.parentElement.classList.toggle("done", Boolean(done));
    };
    const ingredientsDone =
      cafePrep.ingredients.length === recipe.ingredients.length &&
      recipe.ingredients.every((name) => cafePrep.ingredients.includes(name));
    markStep("cafe-prep-container", cafePrep.container === recipe.container);
    markStep("cafe-prep-ingredients", ingredientsDone);
    markStep("cafe-prep-quantity", cafePrep.quantity === recipe.quantity);
    markStep("cafe-prep-topping", cafePrep.topping === recipe.topping);
  }

  function renderCafeInterior() {
    const interior = document.getElementById("cafe-interior");
    if (!interior) return;
    interior.className = `cafe-interior cafe-theme-${cafeState.cafeTheme} cafe-color-${cafeState.cafeColor}${cafeDecorMode ? " is-decorating" : ""}`;
    const toggleBtn = document.getElementById("cafe-toggle-decor");
    if (toggleBtn) toggleBtn.textContent = cafeDecorMode ? "✅ เสร็จแล้ว บันทึกร้าน" : "🛠️ จัดโซนของตกแต่ง";
    const slotsBox = document.getElementById("cafe-interior-slots");
    if (slotsBox) {
      slotsBox.innerHTML = CAFE_DECOR_SLOTS.map((slot) => {
        const decorId = cafeState.decorLayout[slot.id];
        const item = decorId ? cafeDecorById.get(decorId) : null;
        const classes = `cafe-interior-slot slot-${slot.id}${item ? "" : " empty"}${cafeSelectedDecor && decorId === cafeSelectedDecor ? " selected" : ""}`;
        return `<button type="button" class="${classes}" data-cafe-action="decor-slot" data-slot="${slot.id}" ${cafeDecorMode ? "" : 'tabindex="-1"'} aria-label="${cafeEsc(item ? item.name : slot.label)}">
          <span class="cafe-slot-icon">${item ? item.icon : ""}</span>
          <span class="cafe-slot-label">${cafeDecorMode ? cafeEsc(slot.label) : ""}</span>
        </button>`;
      }).join("");
    }
    const staffBox = document.getElementById("cafe-interior-staff");
    if (staffBox) {
      staffBox.innerHTML = cafeState.staff
        .map((id) => {
          const item = cafeStaffById.get(id);
          return item ? `<span class="cafe-int-staff" title="${cafeEsc(item.name)} ${cafeEsc(item.role)}">${item.icon}</span>` : "";
        })
        .join("");
    }
    const tray = document.getElementById("cafe-decor-tray");
    if (tray) {
      tray.hidden = !cafeDecorMode;
      if (cafeDecorMode) {
        const placedIds = new Set(Object.values(cafeState.decorLayout));
        tray.innerHTML = cafeState.decor.length
          ? cafeState.decor
              .map((id) => {
                const item = cafeDecorById.get(id);
                if (!item) return "";
                const placed = placedIds.has(id);
                const selected = cafeSelectedDecor === id ? " selected" : "";
                return `<button type="button" class="cafe-decor-pick${selected}${placed ? " is-placed" : ""}" data-cafe-action="decor-pick" data-id="${id}">${item.icon} ${cafeEsc(item.name)}<small>${placed ? "วางในร้านแล้ว" : "ยังไม่วาง"}</small></button>`;
              })
              .join("")
          : `<span class="cafe-tray-empty">ยังไม่มีของตกแต่ง ซื้อได้ที่ร้านค้าด้านล่าง</span>`;
      }
    }
    const hint = document.getElementById("cafe-interior-hint");
    if (hint) {
      const selectedItem = cafeSelectedDecor ? cafeDecorById.get(cafeSelectedDecor) : null;
      hint.textContent = cafeDecorMode
        ? selectedItem
          ? `เลือก ${selectedItem.name} แล้วแตะช่องในร้านที่ต้องการวาง`
          : "แตะของในแถบด้านล่างเพื่อเลือก แล้วแตะช่องในร้านเพื่อจัดวาง (แตะช่องที่วางอยู่เพื่อเก็บของ)"
        : "ลูกค้าจะเดินเข้าทางประตูด้านซ้าย แล้วมายืนรอที่เคาน์เตอร์";
    }
  }

  function renderCafeShop() {
    const shop = document.getElementById("cafe-shop");
    shop.className = `cafe-shop cafe-theme-${cafeState.cafeTheme} cafe-color-${cafeState.cafeColor}`;
    shop.innerHTML = cafeShopInner(
      cafeState.cafeTheme,
      cafeState.cafeColor,
      cafeState.cafeAvatar,
      cafeState.cafeName,
      Object.values(cafeState.decorLayout).filter(Boolean),
      cafeState.staff
    );
  }

  function renderCafeMenu() {
    const box = document.getElementById("cafe-menu");
    box.innerHTML = CAFE_MENU.map((item) => {
      const unlocked = cafeState.unlocked.includes(item.id);
      let action;
      if (unlocked) {
        action = `<span class="cafe-owned">${item.unlock === 0 ? "เมนูพื้นฐาน" : "ปลดล็อกแล้ว"}</span>`;
      } else if (cafeState.level < item.level) {
        action = `<span class="cafe-locked-text">ต้องเลเวล ${item.level}</span>`;
      } else {
        action = `<button type="button" class="cafe-buy-btn" data-cafe-action="unlock" data-id="${item.id}">ปลดล็อก ${item.unlock} เหรียญ</button>`;
      }
      return `<div class="cafe-menu-item${unlocked ? "" : " locked"}">
        <span class="cafe-menu-icon">${item.icon}</span>
        <span class="cafe-menu-name">${cafeEsc(item.name)}</span>
        <span class="cafe-menu-meta">${cafeEsc(item.desc)}<br>ราคาขาย ${item.price} เหรียญ · เลเวล ${item.level}</span>
        ${action}
      </div>`;
    }).join("");
  }

  function renderCafeDecorShop() {
    const box = document.getElementById("cafe-decor-shop");
    box.innerHTML = CAFE_DECOR.map((item) => {
      const owned = cafeState.decor.includes(item.id);
      let action;
      if (owned) {
        const placedSlot = CAFE_DECOR_SLOTS.find((slot) => cafeState.decorLayout[slot.id] === item.id);
        action = `<span class="cafe-owned">${placedSlot ? "วางที่: " + placedSlot.label : "ยังไม่ได้วาง"}</span>`;
      } else if (cafeState.level < item.level) action = `<span class="cafe-locked-text">ต้องเลเวล ${item.level}</span>`;
      else action = `<button type="button" class="cafe-buy-btn" data-cafe-action="buy-decor" data-id="${item.id}">ซื้อ ${item.cost} เหรียญ</button>`;
      return `<div class="cafe-decor-card">
        <span class="cafe-decor-icon">${item.icon}</span>
        <span class="cafe-decor-name">${cafeEsc(item.name)}</span>
        <span class="cafe-decor-meta">${cafeEsc(item.desc)} · เลเวล ${item.level}</span>
        ${action}
      </div>`;
    }).join("");
  }

  function renderCafeStaffShop() {
    const box = document.getElementById("cafe-staff-shop");
    box.innerHTML = CAFE_STAFF.map((item) => {
      const hired = cafeState.staff.includes(item.id);
      let action;
      if (hired) action = `<span class="cafe-owned">จ้างแล้ว</span>`;
      else if (cafeState.level < item.level) action = `<span class="cafe-locked-text">ต้องเลเวล ${item.level}</span>`;
      else action = `<button type="button" class="cafe-buy-btn" data-cafe-action="hire" data-id="${item.id}">จ้าง ${item.cost} เหรียญ</button>`;
      return `<div class="cafe-staff-card">
        <span class="cafe-staff-icon">${item.icon}</span>
        <span class="cafe-staff-name">${cafeEsc(item.name)}</span>
        <span class="cafe-staff-meta">${cafeEsc(item.role)}<br>ช่วยเพิ่ม +${item.bonus} เหรียญ/ออเดอร์ · เลเวล ${item.level}</span>
        ${action}
      </div>`;
    }).join("");
  }

  function renderCafeMissions() {
    const box = document.getElementById("cafe-missions-list");
    if (!box) return;
    box.innerHTML = CAFE_MISSION_DEFS.map((mission) => {
      const done = Boolean(cafeState.missions[mission.id]);
      return `<div class="cafe-mission-item${done ? " done" : ""}">
        <span class="cafe-mission-check">✓</span>
        <span class="cafe-mission-text">${cafeEsc(mission.title)}<small>${cafeEsc(mission.desc)}</small></span>
        <span class="cafe-mission-reward">+${mission.coins}🪙 +${mission.xp} EXP</span>
      </div>`;
    }).join("");
  }

  function cafeUpdateOrderTimer() {
    if (!cafeOrder) return;
    if (!Number.isFinite(cafeOrder.deadline)) {
      cafeOrder.deadline = Date.now() + CAFE_ORDER_TIME_SECONDS * 1000;
    }
    const total = CAFE_ORDER_TIME_SECONDS * 1000;
    const left = Math.max(0, (cafeOrder.deadline || 0) - Date.now());
    const secs = Math.ceil(left / 1000);
    const timer = document.getElementById("cafe-order-timer");
    const fill = document.getElementById("cafe-timer-fill");
    if (timer) {
      timer.textContent = `⏳ ${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;
      timer.classList.toggle("is-low", left <= 20000);
    }
    if (fill) {
      fill.style.width = Math.max(0, Math.min(100, (left / total) * 100)) + "%";
      fill.classList.toggle("is-low", left <= 20000);
    }
    if (left <= 0) cafeCustomerLeaves("timeout");
  }

  function cafeShowCustomerEntering(order) {
    const avatar = document.getElementById("cafe-customer-avatar");
    const bubble = document.getElementById("cafe-customer-bubble");
    if (!avatar) return;
    clearTimeout(cafeCustomerWalkTimer);
    clearTimeout(cafeCustomerBubbleTimer);
    avatar.hidden = false;
    avatar.textContent = order.customer.face;
    avatar.className = "cafe-customer-avatar";
    if (bubble) {
      bubble.hidden = true;
      bubble.textContent = "";
    }
    void avatar.offsetWidth;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (cafeOrder === order) avatar.classList.add("is-inside");
      });
    });
    const drink = cafeMenuById.get(order.drink);
    const dessert = cafeMenuById.get(order.dessert);
    cafeCustomerBubbleTimer = setTimeout(() => {
      if (cafeOrder === order && bubble) {
        bubble.textContent = `อยากได้ ${drink.icon}${drink.name} + ${dessert.icon}${dessert.name}`;
        bubble.hidden = false;
      }
    }, 900);
  }

  function cafeAnimateCustomerOut() {
    const avatar = document.getElementById("cafe-customer-avatar");
    const bubble = document.getElementById("cafe-customer-bubble");
    if (bubble) bubble.hidden = true;
    if (!avatar || avatar.hidden) return;
    avatar.classList.remove("is-inside");
    avatar.classList.add("is-leaving");
    clearTimeout(cafeCustomerWalkTimer);
    cafeCustomerWalkTimer = setTimeout(() => {
      avatar.hidden = true;
      avatar.classList.remove("is-leaving", "is-inside");
    }, 700);
  }

  function cafeResetCustomerVisual() {
    clearTimeout(cafeCustomerWalkTimer);
    clearTimeout(cafeCustomerBubbleTimer);
    const avatar = document.getElementById("cafe-customer-avatar");
    const bubble = document.getElementById("cafe-customer-bubble");
    if (avatar) {
      avatar.hidden = true;
      avatar.className = "cafe-customer-avatar";
    }
    if (bubble) {
      bubble.hidden = true;
      bubble.textContent = "";
    }
  }

  function cafeCustomerLeaves(reason = "timeout") {
    if (!cafeOrder) return;
    const customer = cafeOrder.customer;
    cafeAnimateCustomerOut();
    cafeOrder = null;
    cafeTray = { drink: null, dessert: null };
    cafePrep = null;
    if (reason === "timeout") {
      cafePlaySound("fail");
      cafeShowMessage(`⏰ หมดเวลา! ${customer.name} รอไม่ไหวเลยเดินออกจากร้านไปแล้ว`);
    }
    renderCafe();
    if (reason === "timeout" && cafeTutorialActive && cafeTutorialIndex <= 5) {
      cafeTutorialIndex = 0;
      cafeState.tutorialStep = 0;
      saveCafeState();
      cafeRenderTutorialStep();
    }
  }

  function cafeValidatePrep() {
    if (!cafePrep) return { ok: false, message: "ยังไม่ได้เลือกเมนูที่จะทำ" };
    const item = cafeMenuById.get(cafePrep.id);
    if (!item) return { ok: false, message: "ไม่พบเมนูนี้ในร้าน" };
    const recipe = cafeRecipe(item);
    if (cafePrep.container !== recipe.container) {
      return { ok: false, message: "ภาชนะยังไม่ถูกต้อง ลองเปิดดูสูตรในโซนทำอาหารอีกครั้งนะ", item };
    }
    const selected = Array.from(new Set(cafePrep.ingredients)).sort();
    const target = Array.from(new Set(recipe.ingredients)).sort();
    if (selected.length !== target.length || selected.some((name, index) => name !== target[index])) {
      return { ok: false, message: "ส่วนผสมยังไม่ตรงกับสูตร ตรวจสอบให้ครบก่อนนะ", item };
    }
    if (cafePrep.quantity !== recipe.quantity) {
      return { ok: false, message: "ปริมาณส่วนผสมยังไม่ถูกต้อง ลองดูสูตรอีกครั้งนะ", item };
    }
    if (cafePrep.topping !== recipe.topping) {
      return { ok: false, message: "ท็อปปิงยังไม่ตรงกับสูตร ลองเลือกใหม่อีกครั้งนะ", item };
    }
    return { ok: true, item, recipe };
  }

  function cafeFinishPrep() {
    const check = cafeValidatePrep();
    if (!check.ok) {
      cafePlaySound("fail");
      cafeShowMessage(check.message);
      return;
    }
    const item = check.item;
    cafeTray[item.kind] = item.id;
    cafePrep = null;
    cafePlaySound("click");
    cafeShowMessage(
      `ทำ${item.kind === "drink" ? "เครื่องดื่ม" : "เบเกอรี่"} ${item.name} เสร็จแล้ว! วางในถาดให้ลูกค้า`,
      true
    );
    renderCafe();
    cafeTutorialFire(item.kind === "drink" ? "drink-ready" : "dessert-ready");
  }

  function renderCafe() {
    renderCafeHeading();
    renderCafeStats();
    renderCafeOrder();
    renderCafeTray();
    renderCafeStations();
    renderCafePrep();
    renderCafeInterior();
    renderCafeShop();
    renderCafeMenu();
    renderCafeDecorShop();
    renderCafeStaffShop();
    renderCafeMissions();
  }

  function cafeShowPlayArea() {
    document.getElementById("cafe-welcome").hidden = true;
    document.getElementById("cafe-play-area").hidden = false;
  }

  function cafeShowWelcome() {
    document.getElementById("cafe-welcome").hidden = false;
    document.getElementById("cafe-play-area").hidden = true;
  }

  function cafeOpenModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.hidden = false;
  }

  function cafeCloseModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.hidden = true;
  }

  cafeRoot.addEventListener("click", (event) => {
    const button = event.target.closest("[data-cafe-action]");
    if (!button) return;
    cafeEnsureAudio();
    const action = button.dataset.cafeAction;
    const id = button.dataset.id;
    if (action === "station") {
      const kind = button.dataset.kind;
      if (!cafeOrder) {
        cafeShowMessage("กดปุ่ม \"เปิดรับลูกค้า\" เพื่อให้ลูกค้าเดินเข้าร้านก่อนนะ");
        return;
      }
      cafePrep = { kind, id, container: null, ingredients: [], quantity: null, topping: null };
      cafePlaySound("click");
      renderCafeStations();
      renderCafePrep();
      const panel = document.getElementById("cafe-prep");
      if (panel && !panel.hidden && panel.scrollIntoView) {
        panel.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }
    if (action === "prep-close") {
      cafePrep = null;
      if (cafeTutorialActive) {
        const step = CAFE_TUTORIAL_STEPS[cafeTutorialIndex];
        if (step && step.action === "wait" && (step.waitFor === "drink-ready" || step.waitFor === "dessert-ready")) {
          cafeTutorialIndex = step.waitFor === "drink-ready" ? 1 : 3;
          cafeState.tutorialStep = cafeTutorialIndex;
          saveCafeState();
          cafeRenderTutorialStep();
        }
      }
      renderCafeStations();
      renderCafePrep();
      return;
    }
    if (action === "prep-container" || action === "prep-quantity" || action === "prep-topping") {
      if (!cafePrep) return;
      const field = action === "prep-container" ? "container" : action === "prep-quantity" ? "quantity" : "topping";
      cafePrep[field] = button.dataset.value;
      cafePlaySound("click");
      renderCafePrep();
      return;
    }
    if (action === "prep-ingredient") {
      if (!cafePrep) return;
      const name = button.dataset.value;
      if (cafePrep.ingredients.includes(name)) {
        cafePrep.ingredients = cafePrep.ingredients.filter((entry) => entry !== name);
      } else {
        cafePrep.ingredients.push(name);
      }
      cafePlaySound("click");
      renderCafePrep();
      return;
    }
    if (action === "prep-finish") {
      cafeFinishPrep();
      return;
    }
    if (action === "decor-pick") {
      if (!cafeDecorMode) return;
      cafeSelectedDecor = cafeSelectedDecor === id ? null : id;
      cafePlaySound("click");
      renderCafeInterior();
      return;
    }
    if (action === "decor-slot") {
      if (!cafeDecorMode) {
        cafeShowMessage("กดปุ่ม \"จัดโซนของตกแต่ง\" ก่อนนะ");
        return;
      }
      const slotId = button.dataset.slot;
      const slot = CAFE_DECOR_SLOTS.find((entry) => entry.id === slotId);
      if (!slot) return;
      if (cafeSelectedDecor) {
        const item = cafeDecorById.get(cafeSelectedDecor);
        Object.keys(cafeState.decorLayout).forEach((key) => {
          if (cafeState.decorLayout[key] === cafeSelectedDecor) delete cafeState.decorLayout[key];
        });
        cafeState.decorLayout[slotId] = cafeSelectedDecor;
        cafeSelectedDecor = null;
        cafeShowMessage(`วาง ${item ? item.name : "ของตกแต่ง"} ที่ ${slot.label} แล้ว`, true);
      } else if (cafeState.decorLayout[slotId]) {
        const removed = cafeDecorById.get(cafeState.decorLayout[slotId]);
        delete cafeState.decorLayout[slotId];
        cafeShowMessage(`เก็บ ${removed ? removed.name : "ของตกแต่ง"} ออกจาก ${slot.label} แล้ว`);
      } else {
        cafeShowMessage("เลือกของจากแถบด้านล่าง แล้วแตะช่องที่ต้องการวางนะ");
        return;
      }
      cafePlaySound("click");
      saveCafeState();
      renderCafeInterior();
      renderCafeDecorShop();
      return;
    }
    if (action === "unlock") {
      const item = cafeMenuById.get(id);
      if (!item || cafeState.unlocked.includes(id)) return;
      if (cafeState.level < item.level) {
        cafeShowMessage(`เมนูนี้ปลดล็อกที่เลเวล ${item.level}`);
        return;
      }
      if (cafeState.coins < item.unlock) {
        cafeShowMessage(`เงินไม่พอ ต้องใช้ ${item.unlock} เหรียญ`);
        return;
      }
      cafeState.coins -= item.unlock;
      cafeState.unlocked.push(id);
      cafePlaySound("buy");
      cafeShowMessage(`ปลดล็อกเมนู ${item.name} แล้ว!`, true);
      saveCafeState();
      renderCafe();
      cafeUpdateMissions();
      return;
    }
    if (action === "buy-decor") {
      const item = cafeDecorById.get(id);
      if (!item || cafeState.decor.includes(id)) return;
      if (cafeState.level < item.level) {
        cafeShowMessage(`ของตกแต่งนี้ปลดล็อกที่เลเวล ${item.level}`);
        return;
      }
      if (cafeState.coins < item.cost) {
        cafeShowMessage(`เงินไม่พอ ต้องใช้ ${item.cost} เหรียญ`);
        return;
      }
      cafeState.coins -= item.cost;
      cafeState.decor.push(id);
      cafeSelectedDecor = id;
      cafePlaySound("buy");
      cafeShowMessage(`ซื้อ ${item.name} แล้ว! กด "จัดโซนของตกแต่ง" ที่มุมภายในร้านเพื่อนำไปวาง`, true);
      saveCafeState();
      renderCafe();
      cafeUpdateMissions();
      return;
    }
    if (action === "hire") {
      const item = cafeStaffById.get(id);
      if (!item || cafeState.staff.includes(id)) return;
      if (cafeState.level < item.level) {
        cafeShowMessage(`พนักงานคนนี้ปลดล็อกที่เลเวล ${item.level}`);
        return;
      }
      if (cafeState.coins < item.cost) {
        cafeShowMessage(`เงินไม่พอ ต้องใช้ ${item.cost} เหรียญ`);
        return;
      }
      cafeState.coins -= item.cost;
      cafeState.staff.push(id);
      cafePlaySound("buy");
      cafeShowMessage(`จ้าง ${item.name} (${item.role}) แล้ว!`, true);
      saveCafeState();
      renderCafe();
    }
  });

  document.getElementById("cafe-new-order").addEventListener("click", () => {
    cafeEnsureAudio();
    if (cafeOrder) {
      cafeShowMessage("รับออเดอร์ลูกค้าคนนี้ให้เสร็จก่อนนะ");
      return;
    }
    const order = createCafeOrder();
    if (!order) {
      cafeShowMessage("ยังไม่มีเมนูให้ขาย ต้องปลดล็อกเมนูก่อนนะ");
      return;
    }
    order.deadline = Date.now() + CAFE_ORDER_TIME_SECONDS * 1000;
    cafeOrder = order;
    cafeTray = { drink: null, dessert: null };
    cafePrep = null;
    if (cafeDecorMode) {
      cafeDecorMode = false;
      cafeSelectedDecor = null;
    }
    cafePlaySound("click");
    cafeShowCustomerEntering(order);
    cafeShowMessage(`🔔 ${order.customer.name} เดินเข้าทางประตูร้านแล้ว! รีบทำออเดอร์ก่อนเวลาหมดนะ`);
    renderCafe();
  });

  document.getElementById("cafe-serve").addEventListener("click", () => {
    if (!cafeOrder) return;
    cafeEnsureAudio();
    if (!cafeTray.drink || !cafeTray.dessert) {
      cafeShowMessage("ต้องทำทั้งเครื่องดื่มและเบเกอรี่ให้ครบก่อนเสิร์ฟนะ");
      return;
    }
    if (cafeTray.drink !== cafeOrder.drink || cafeTray.dessert !== cafeOrder.dessert) {
      cafePlaySound("fail");
      cafeShowMessage("ยังไม่ตรงกับออเดอร์ลูกค้า ตรวจสอบเครื่องดื่มและเบเกอรี่อีกครั้งนะ");
      return;
    }
    const drink = cafeMenuById.get(cafeOrder.drink);
    const dessert = cafeMenuById.get(cafeOrder.dessert);
    const reward = drink.price + dessert.price + cafeOrder.tip + cafeStaffBonus();
    const xpGain = 8 + cafeState.staff.length;
    const customerName = cafeOrder.customer.name;
    cafeState.coins += reward;
    cafeState.served += 1;
    cafePlaySound("serve");
    const leveled = cafeAddXp(xpGain);
    cafeShowMessage(
      `เสิร์ฟถูกต้อง! ${customerName} ได้รับอาหารแล้ว จ่าย ${reward} เหรียญ +${xpGain} EXP${leveled ? " · เลเวลอัป!" : ""}`,
      true
    );
    cafeAnimateCustomerOut();
    cafeOrder = null;
    cafeTray = { drink: null, dessert: null };
    cafePrep = null;
    saveCafeState();
    renderCafe();
    cafeUpdateMissions();
    cafeTutorialFire("served");
  });

  document.getElementById("cafe-save-layout").addEventListener("click", () => {
    saveCafeState();
    cafePlaySound("click");
    cafeShowMessage("บันทึกรูปแบบร้านเรียบร้อยแล้ว", true);
  });

  document.getElementById("cafe-open-shop").addEventListener("click", () => {
    cafeEnsureAudio();
    const target = document.getElementById("cafe-decor-section");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
    cafePlaySound("click");
    cafeShowMessage("เลือกซื้อของตกแต่ง แล้วกด \"จัดโซนของตกแต่ง\" ที่มุมภายในร้านเพื่อวางของได้เลย");
  });

  document.getElementById("cafe-toggle-decor").addEventListener("click", () => {
    cafeEnsureAudio();
    cafeDecorMode = !cafeDecorMode;
    cafeSelectedDecor = null;
    cafePlaySound("click");
    renderCafeInterior();
    if (cafeDecorMode) {
      cafeShowMessage("โหมดจัดร้าน: แตะของในแถบด้านล่าง แล้วแตะช่องในร้านที่ต้องการวาง");
      const interior = document.getElementById("cafe-interior");
      if (interior && interior.scrollIntoView) interior.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      saveCafeState();
      cafeShowMessage("บันทึกรูปแบบร้านเรียบร้อยแล้ว", true);
    }
  });

  function renderSettingsOptions() {
    const themeBox = document.getElementById("cafe-theme-options");
    themeBox.innerHTML = CAFE_THEMES.map((theme) => {
      const locked = cafeState.level < theme.level;
      const selected = cafeSettingsDraft.theme === theme.id;
      return `<button type="button" class="cafe-choice-btn${selected ? " selected" : ""}${locked ? " locked" : ""}" data-cafe-theme-choice="${theme.id}">${locked ? "🔒 " : ""}${cafeEsc(theme.name)}${locked ? ` (Lv.${theme.level})` : ""}</button>`;
    }).join("");
    const colorBox = document.getElementById("cafe-color-options");
    colorBox.innerHTML = CAFE_COLORS.map((color) => {
      const selected = cafeSettingsDraft.color === color.id;
      return `<button type="button" class="cafe-choice-btn${selected ? " selected" : ""}" data-cafe-color-choice="${color.id}">${cafeEsc(color.name)}</button>`;
    }).join("");
    const avatarBox = document.getElementById("cafe-avatar-options");
    avatarBox.innerHTML = CAFE_AVATARS.map((avatar) => {
      const selected = cafeSettingsDraft.avatar === avatar;
      return `<button type="button" class="cafe-choice-btn cafe-avatar-choice${selected ? " selected" : ""}" data-cafe-avatar-choice="${avatar}">${avatar}</button>`;
    }).join("");
  }

  function cafeSettingsMessage(text, ok = true) {
    const box = document.getElementById("cafe-settings-message");
    box.textContent = text;
    box.style.color = ok ? "#3f8f68" : "#b45d60";
  }

  function cafeOpenSettings() {
    cafeSettingsDraft = {
      name: cafeState.cafeName,
      theme: cafeState.cafeTheme,
      color: cafeState.cafeColor,
      avatar: cafeState.cafeAvatar,
    };
    document.getElementById("cafe-name-input").value = cafeSettingsDraft.name;
    const soundBtn = document.getElementById("cafe-sound-toggle");
    soundBtn.textContent = cafeState.soundOn ? "🔊 เปิดเสียง" : "🔇 ปิดเสียง";
    soundBtn.setAttribute("aria-pressed", cafeState.soundOn ? "true" : "false");
    cafeSettingsMessage("");
    renderSettingsOptions();
    cafeOpenModal("cafe-settings-modal");
  }

  document.getElementById("cafe-settings-modal").addEventListener("click", (event) => {
    const themeBtn = event.target.closest("[data-cafe-theme-choice]");
    if (themeBtn) {
      const theme = CAFE_THEMES.find((item) => item.id === themeBtn.dataset.cafeThemeChoice);
      if (theme && cafeState.level < theme.level) {
        cafeSettingsMessage(`ธีมนี้ปลดล็อกที่เลเวล ${theme.level}`, false);
        return;
      }
      if (theme) {
        cafeSettingsDraft.theme = theme.id;
        renderSettingsOptions();
        cafeSettingsMessage("");
      }
      return;
    }
    const colorBtn = event.target.closest("[data-cafe-color-choice]");
    if (colorBtn) {
      cafeSettingsDraft.color = colorBtn.dataset.cafeColorChoice;
      renderSettingsOptions();
      return;
    }
    const avatarBtn = event.target.closest("[data-cafe-avatar-choice]");
    if (avatarBtn) {
      cafeSettingsDraft.avatar = avatarBtn.dataset.cafeAvatarChoice;
      renderSettingsOptions();
    }
  });

  document.getElementById("cafe-sound-toggle").addEventListener("click", () => {
    cafeState.soundOn = !cafeState.soundOn;
    const soundBtn = document.getElementById("cafe-sound-toggle");
    soundBtn.textContent = cafeState.soundOn ? "🔊 เปิดเสียง" : "🔇 ปิดเสียง";
    soundBtn.setAttribute("aria-pressed", cafeState.soundOn ? "true" : "false");
    if (cafeState.soundOn) cafePlaySound("click");
    saveCafeState();
  });

  document.getElementById("cafe-save-settings").addEventListener("click", () => {
    const name = document.getElementById("cafe-name-input").value.trim();
    if (!name) {
      cafeSettingsMessage("กรุณาตั้งชื่อคาเฟ่ก่อนบันทึก", false);
      return;
    }
    if (name.length > 30) {
      cafeSettingsMessage("ชื่อคาเฟ่ยาวเกินไป (ไม่เกิน 30 ตัวอักษร)", false);
      return;
    }
    const theme = CAFE_THEMES.find((item) => item.id === cafeSettingsDraft.theme);
    if (theme && cafeState.level < theme.level) {
      cafeSettingsMessage(`ธีมนี้ปลดล็อกที่เลเวล ${theme.level}`, false);
      return;
    }
    cafeState.cafeName = name;
    cafeState.cafeTheme = cafeSettingsDraft.theme;
    cafeState.cafeColor = cafeSettingsDraft.color;
    cafeState.cafeAvatar = cafeSettingsDraft.avatar;
    saveCafeState();
    cafePlaySound("click");
    renderCafe();
    cafeUpdateMissions();
    cafeSettingsMessage("บันทึกการตั้งค่าเรียบร้อยแล้ว", true);
  });

  function cafeRestartTutorial() {
    document.querySelectorAll(".cafe-modal").forEach((modal) => {
      modal.hidden = true;
    });
    cafeResetCustomerVisual();
    cafeOrder = null;
    cafeTray = { drink: null, dessert: null };
    cafePrep = null;
    cafeDecorMode = false;
    cafeSelectedDecor = null;
    cafeState.tutorialStep = 0;
    saveCafeState();
    cafeShowPlayArea();
    renderCafe();
    cafeStartTutorial();
  }

  document.getElementById("cafe-replay-tutorial").addEventListener("click", cafeRestartTutorial);
  document.getElementById("cafe-guide-replay-tutorial").addEventListener("click", cafeRestartTutorial);

  function cafeGuideArt(art, extraClass = "") {
    const item = art || {};
    return `<div class="cafe-guide-art${extraClass ? " " + extraClass : ""}" aria-hidden="true">
      <span class="cafe-art-orbit orbit-a">${cafeEsc(item.left || "✨")}</span>
      <span class="cafe-art-main">${cafeEsc(item.main || "☕")}</span>
      <span class="cafe-art-orbit orbit-b">${cafeEsc(item.right || "✨")}</span>
    </div>`;
  }

  function cafeUpdateGuideSpeech(tabId, animate = false) {
    const speech = document.getElementById("cafe-guide-speech");
    if (speech) speech.textContent = CAFE_GUIDE_SPEECH[tabId] || CAFE_GUIDE_SPEECH.steps;
    if (!animate) return;
    const bubble = speech ? speech.closest(".cafe-guide-bubble") : null;
    const mascot = document.querySelector(".cafe-mascot-guide");
    if (bubble) {
      bubble.classList.remove("cafe-bubble-pop");
      void bubble.offsetWidth;
      bubble.classList.add("cafe-bubble-pop");
    }
    if (mascot) {
      mascot.classList.remove("cafe-mascot-talk");
      void mascot.offsetWidth;
      mascot.classList.add("cafe-mascot-talk");
    }
  }

  function renderGuideTabs() {
    const box = document.getElementById("cafe-guide-tabs");
    const tabs = [
      { id: "steps", icon: "📖", label: "ภาพรวม 8 ขั้นตอน" },
      ...CAFE_GUIDE_CATEGORIES.map((category) => ({ id: category.id, icon: category.icon, label: category.title })),
    ];
    box.innerHTML = tabs
      .map((tab) => `<button type="button" class="cafe-guide-tab${cafeGuideTab === tab.id ? " active" : ""}" data-cafe-guide-tab="${tab.id}" role="tab" aria-selected="${cafeGuideTab === tab.id ? "true" : "false"}"><span class="cafe-guide-tab-icon" aria-hidden="true">${cafeEsc(tab.icon)}</span>${cafeEsc(tab.label)}</button>`)
      .join("");
  }

  function renderGuideContent() {
    const box = document.getElementById("cafe-guide-content");
    if (cafeGuideTab === "steps") {
      box.innerHTML = `<p class="cafe-guide-lead">นี่คือคู่มือ Mini Café แบบเข้าใจง่าย เริ่มจาก 8 ขั้นตอนหลัก แล้วค่อย ๆ ฝึกทำตามได้เลย</p>
        <div class="cafe-guide-steps">${CAFE_GUIDE_STEPS.map((step, index) => `<div class="cafe-guide-step">
          <div class="cafe-guide-art-wrap">${cafeGuideArt(step.art)}<span class="cafe-guide-step-num">${index + 1}</span></div>
          <div class="cafe-guide-step-body">
            <strong>${cafeEsc(step.title)}</strong>
            <ul>${step.items.map((item) => `<li>${cafeEsc(item)}</li>`).join("")}</ul>
            ${step.note ? `<p class="cafe-guide-step-note">${cafeEsc(step.note)}</p>` : ""}
          </div>
        </div>`).join("")}</div>`;
      return;
    }
    const category = CAFE_GUIDE_CATEGORIES.find((item) => item.id === cafeGuideTab) || CAFE_GUIDE_CATEGORIES[0];
    box.innerHTML = `<div class="cafe-guide-category-hero">
        ${cafeGuideArt(category.art, "cafe-guide-art-lg")}
        <div>
          <h4>${category.icon} ${cafeEsc(category.title)}</h4>
          <p>${cafeEsc(category.intro || "")}</p>
        </div>
      </div>
      <ol class="cafe-guide-howto">${category.lines.map((line) => `<li>${cafeEsc(line)}</li>`).join("")}</ol>
      ${category.tip ? `<div class="cafe-guide-tip"><span aria-hidden="true">💡</span><p>${cafeEsc(category.tip)}</p></div>` : ""}`;
  }

  function cafeOpenGuide(tab = "steps") {
    cafeGuideTab = tab;
    renderGuideTabs();
    renderGuideContent();
    cafeUpdateGuideSpeech(tab, true);
    cafeOpenModal("cafe-guide-modal");
  }

  document.getElementById("cafe-guide-tabs").addEventListener("click", (event) => {
    const tab = event.target.closest("[data-cafe-guide-tab]");
    if (!tab) return;
    cafeGuideTab = tab.dataset.cafeGuideTab;
    renderGuideTabs();
    renderGuideContent();
    cafeUpdateGuideSpeech(cafeGuideTab, true);
  });

  function cafeOpenMissions() {
    renderCafeMissions();
    cafeOpenModal("cafe-missions-modal");
  }

  document.getElementById("cafe-missions-open-guide").addEventListener("click", () => {
    cafeCloseModal("cafe-missions-modal");
    cafeOpenGuide("steps");
  });

  function renderFriendRows(list, actionLabel, actionName) {
    if (!list.length) return "";
    return list
      .map((friend) => `<div class="cafe-friend-row">
        <span class="cafe-friend-name">${cafeEsc(friend.display_name)}<br><span class="cafe-friend-id">Friend ID: ${friend.id}</span></span>
        ${actionLabel ? `<button type="button" class="cafe-primary-btn" data-cafe-friend-action="${actionName}" data-friend-id="${friend.id}">${actionLabel}</button>` : ""}
      </div>`)
      .join("");
  }

  function renderFriendsUI() {
    const friendsTitle = `<h4 class="cafe-friends-title">เพื่อนของฉัน (${cafeFriends.friends.length})</h4>`;
    document.getElementById("cafe-friend-list").innerHTML =
      friendsTitle +
      (cafeFriends.friends.length
        ? cafeFriends.friends
            .map((friend) => `<div class="cafe-friend-row">
              <span class="cafe-friend-name">${cafeEsc(friend.display_name)}<br><span class="cafe-friend-id">Friend ID: ${friend.id}</span></span>
              <button type="button" class="cafe-primary-btn" data-cafe-friend-action="visit" data-friend-id="${friend.id}" data-friend-name="${cafeEsc(friend.display_name)}">เยี่ยมชมคาเฟ่</button>
            </div>`)
            .join("")
        : `<p class="cafe-empty-note">ยังไม่มีเพื่อน ลองค้นหาเพื่อนใหม่ด้านบนได้เลย</p>`);
    document.getElementById("cafe-friend-incoming").innerHTML = cafeFriends.incoming.length
      ? `<h4 class="cafe-friends-title">คำขอที่รอเราตอบรับ</h4>` +
        renderFriendRows(cafeFriends.incoming, "ตอบรับ", "accept")
      : "";
    document.getElementById("cafe-friend-sent").innerHTML = cafeFriends.sent.length
      ? `<h4 class="cafe-friends-title">คำขอที่ส่งไปแล้ว</h4>` +
        cafeFriends.sent
          .map((friend) => `<div class="cafe-friend-row"><span class="cafe-friend-name">${cafeEsc(friend.display_name)}<br><span class="cafe-friend-id">รอตอบรับ · Friend ID: ${friend.id}</span></span></div>`)
          .join("")
      : "";
    const results = document.getElementById("cafe-friend-results");
    if (cafeSearchResults.length) {
      const friendIds = new Set(cafeFriends.friends.map((f) => f.id));
      const incomingIds = new Set(cafeFriends.incoming.map((f) => f.id));
      const sentIds = new Set(cafeFriends.sent.map((f) => f.id));
      results.innerHTML =
        `<h4 class="cafe-friends-title">ผลการค้นหา</h4>` +
        cafeSearchResults
          .map((user) => {
            let action = `<button type="button" class="cafe-primary-btn" data-cafe-friend-action="request" data-friend-id="${user.id}">เพิ่มเพื่อน</button>`;
            if (friendIds.has(user.id)) action = `<span class="cafe-owned">เป็นเพื่อนแล้ว</span>`;
            else if (incomingIds.has(user.id)) action = `<span class="cafe-owned">มีคำขอรอตอบรับ</span>`;
            else if (sentIds.has(user.id)) action = `<span class="cafe-owned">ส่งคำขอแล้ว</span>`;
            return `<div class="cafe-friend-row"><span class="cafe-friend-name">${cafeEsc(user.display_name)}<br><span class="cafe-friend-id">Friend ID: ${user.id}</span></span>${action}</div>`;
          })
          .join("");
    } else {
      results.innerHTML = "";
    }
  }

  function cafeFriendsMessage(text) {
    const box = document.getElementById("cafe-friends-message");
    if (box) box.textContent = text;
  }

  async function cafeLoadFriends(showError = false) {
    try {
      const data = await api("/api/cafe-friends");
      cafeFriends = {
        friends: Array.isArray(data?.friends) ? data.friends : [],
        incoming: Array.isArray(data?.incoming) ? data.incoming : [],
        sent: Array.isArray(data?.sent) ? data.sent : [],
      };
      renderFriendsUI();
      cafeUpdateMissions();
    } catch (error) {
      if (showError) cafeFriendsMessage(error.message || "โหลดรายชื่อเพื่อนไม่สำเร็จ");
    }
  }

  document.getElementById("cafe-open-friends").addEventListener("click", () => {
    cafeFriendsMessage("");
    cafeOpenModal("cafe-friends-modal");
    cafeLoadFriends(true);
  });

  document.getElementById("cafe-friend-search-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const q = document.getElementById("cafe-friend-search-input").value.trim();
    if (!q) {
      cafeFriendsMessage("พิมพ์ชื่อที่แสดงหรือ Friend ID ก่อนค้นหานะ");
      return;
    }
    try {
      const result = await api("/api/cafe-friends/search?q=" + encodeURIComponent(q));
      cafeSearchResults = Array.isArray(result?.results) ? result.results : [];
      cafeFriendsMessage(cafeSearchResults.length ? "" : "ไม่พบผู้ใช้นี้ ลองค้นหาด้วย Friend ID หรือชื่ออื่น");
      renderFriendsUI();
    } catch (error) {
      cafeFriendsMessage(error.message || "ค้นหาเพื่อนไม่สำเร็จ");
    }
  });

  document.getElementById("cafe-friends-modal").addEventListener("click", async (event) => {
    const button = event.target.closest("[data-cafe-friend-action]");
    if (!button) return;
    const action = button.dataset.cafeFriendAction;
    const friendId = Number(button.dataset.friendId);
    cafeEnsureAudio();
    try {
      if (action === "request") {
        const result = await api("/api/cafe-friends/request", { method: "POST", body: { friend_id: friendId } });
        cafeFriendsMessage(result?.status === "accepted" ? "เป็นเพื่อนกันเรียบร้อยแล้ว!" : "ส่งคำขอเป็นเพื่อนแล้ว รออีกฝ่ายตอบรับ");
        await cafeLoadFriends();
      } else if (action === "accept") {
        await api("/api/cafe-friends/accept", { method: "POST", body: { friend_id: friendId } });
        cafeFriendsMessage("ตอบรับคำขอเป็นเพื่อนแล้ว!");
        await cafeLoadFriends();
      } else if (action === "visit") {
        const name = button.dataset.friendName || "เพื่อน";
        cafeCloseModal("cafe-friends-modal");
        cafeOpenVisit(friendId, name);
      }
      cafePlaySound("click");
    } catch (error) {
      cafeFriendsMessage(error.message || "ทำรายการไม่สำเร็จ");
    }
  });

  function renderVisitCafe(data) {
    const friend = data.friend;
    const content = document.getElementById("cafe-visit-content");
    const guestbookBox = document.getElementById("cafe-visit-guestbook");
    content.innerHTML = `<p class="cafe-visit-name">${cafeEsc(friend.display_name)} · ${cafeEsc(friend.cafeName)} (Lv.${friend.level || 1})</p>
      <p class="cafe-visit-info">${cafeEsc(friend.cafeAvatar)} ร้านของเพื่อนตกแต่งด้วยของน่ารัก ๆ</p>
      <div class="cafe-shop cafe-visit-scene cafe-theme-${cafeEsc(friend.cafeTheme)} cafe-color-${cafeEsc(friend.cafeColor)}">${cafeShopInner(friend.cafeTheme, friend.cafeColor, friend.cafeAvatar, friend.cafeName, friend.decor || [], friend.staff || [])}</div>`;
    const entries = Array.isArray(data.guestbook) ? data.guestbook : [];
    guestbookBox.innerHTML = entries.length
      ? `<h4 class="cafe-friends-title">Guestbook</h4>` +
        entries
          .map((entry) => `<div class="cafe-guestbook-entry"><strong>${cafeEsc(entry.author_name)}</strong>${entry.hearts ? " ❤️" : ""}: ${cafeEsc(entry.message)}</div>`)
          .join("")
      : `<p class="cafe-empty-note">ยังไม่มีข้อความใน Guestbook มาเป็นคนแรกกันเลย</p>`;
  }

  function cafeVisitMessage(text) {
    const box = document.getElementById("cafe-visit-message");
    if (box) box.textContent = text;
  }

  async function cafeReloadVisit() {
    if (!cafeVisitFriendId) return;
    const data = await api(`/api/cafe-friends/${cafeVisitFriendId}/cafe`);
    cafeVisitData = data;
    renderVisitCafe(data);
  }

  async function cafeOpenVisit(friendId, name) {
    cafeVisitFriendId = friendId;
    cafeVisitData = null;
    document.getElementById("cafe-visit-title").textContent = "เยี่ยมชมคาเฟ่ของ " + name;
    document.getElementById("cafe-visit-content").innerHTML = "<p>กำลังโหลดร้านของเพื่อน...</p>";
    document.getElementById("cafe-visit-guestbook").innerHTML = "";
    document.getElementById("cafe-guestbook-input").value = "";
    cafeVisitMessage("");
    cafeOpenModal("cafe-visit-modal");
    try {
      await cafeReloadVisit();
      await api(`/api/cafe-friends/${friendId}/visit`, { method: "POST", body: { visit: true } });
      if (!cafeState.visitedFriends.includes(friendId)) {
        cafeState.visitedFriends.push(friendId);
        saveCafeState();
        cafeUpdateMissions();
      }
      cafeVisitMessage("เยี่ยมชมร้านเพื่อนแล้ว อย่าลืมกดหัวใจหรือเขียน Guestbook นะ");
    } catch (error) {
      document.getElementById("cafe-visit-content").innerHTML = `<p>${cafeEsc(error.message || "โหลดร้านเพื่อนไม่สำเร็จ")}</p>`;
    }
  }

  document.getElementById("cafe-visit-heart").addEventListener("click", async () => {
    if (!cafeVisitFriendId) return;
    try {
      await api(`/api/cafe-friends/${cafeVisitFriendId}/visit`, { method: "POST", body: { heart: true } });
      await cafeReloadVisit();
      cafePlaySound("serve");
      cafeVisitMessage("ส่งหัวใจให้เพื่อนแล้ว ❤️");
    } catch (error) {
      cafeVisitMessage(error.message || "ส่งหัวใจไม่สำเร็จ");
    }
  });

  document.getElementById("cafe-visit-send").addEventListener("click", async () => {
    if (!cafeVisitFriendId) return;
    const input = document.getElementById("cafe-guestbook-input");
    const message = input.value.trim();
    if (!message) {
      cafeVisitMessage("เขียนข้อความใน Guestbook ก่อนส่งนะ");
      return;
    }
    try {
      await api(`/api/cafe-friends/${cafeVisitFriendId}/visit`, { method: "POST", body: { message } });
      input.value = "";
      await cafeReloadVisit();
      cafePlaySound("click");
      cafeVisitMessage("ส่งข้อความใน Guestbook แล้ว!");
    } catch (error) {
      cafeVisitMessage(error.message || "ส่งข้อความไม่สำเร็จ");
    }
  });

  function cafeTutorialStepTarget(step) {
    if (!step) return null;
    const selector = typeof step.selector === "function" ? step.selector() : step.selector;
    if (!selector) return null;
    return document.querySelector(selector);
  }

  function cafeTutorialUpdatePosition() {
    if (!cafeTutorialActive) return;
    const step = CAFE_TUTORIAL_STEPS[cafeTutorialIndex];
    const layer = document.getElementById("cafe-tutorial-layer");
    const highlight = document.getElementById("cafe-tutorial-highlight");
    const arrow = document.getElementById("cafe-tutorial-arrow");
    const card = document.getElementById("cafe-tutorial-card");
    const target = cafeTutorialStepTarget(step);
    if (!step || !target) {
      highlight.style.display = "none";
      arrow.style.display = "none";
      card.style.left = "50%";
      card.style.top = "50%";
      card.style.transform = "translate(-50%, -50%)";
      return;
    }
    card.style.transform = "";
    const rect = target.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) {
      highlight.style.display = "none";
      arrow.style.display = "none";
      return;
    }
    highlight.style.display = "block";
    highlight.style.left = rect.left - 7 + "px";
    highlight.style.top = rect.top - 7 + "px";
    highlight.style.width = rect.width + 14 + "px";
    highlight.style.height = rect.height + 14 + "px";
    const cardRect = card.getBoundingClientRect();
    const margin = 12;
    const spaceBelow = window.innerHeight - rect.bottom;
    let top = spaceBelow > cardRect.height + 34 ? rect.bottom + 24 : rect.top - cardRect.height - 24;
    top = Math.max(margin, Math.min(window.innerHeight - cardRect.height - margin, top));
    let left = rect.left + rect.width / 2 - cardRect.width / 2;
    left = Math.max(margin, Math.min(window.innerWidth - cardRect.width - margin, left));
    card.style.left = left + "px";
    card.style.top = top + "px";
    const cardCx = left + cardRect.width / 2;
    const cardCy = top + cardRect.height / 2;
    const targetCx = Math.max(rect.left, Math.min(rect.right, cardCx));
    const targetCy = Math.max(rect.top, Math.min(rect.bottom, cardCy));
    const dx = targetCx - cardCx;
    const dy = targetCy - cardCy;
    const dist = Math.max(0, Math.hypot(dx, dy) - Math.min(cardRect.width, cardRect.height) * 0.42 - 12);
    const angle = Math.atan2(dy, dx);
    arrow.style.display = "block";
    arrow.style.left = cardCx + "px";
    arrow.style.top = cardCy + "px";
    arrow.style.width = dist + "px";
    arrow.style.transform = `rotate(${angle}rad)`;
    arrow.style.opacity = layer.hidden ? "0" : "1";
  }

  function cafeTutorialFire(eventName) {
    if (!cafeTutorialActive) return;
    const step = CAFE_TUTORIAL_STEPS[cafeTutorialIndex];
    if (step && step.action === "wait" && step.waitFor === eventName) cafeAdvanceTutorial();
  }

  function cafeRenderTutorialStep() {
    if (!cafeTutorialActive) return;
    const step = CAFE_TUTORIAL_STEPS[cafeTutorialIndex];
    if (!step) {
      cafeFinishTutorial();
      return;
    }
    document.getElementById("cafe-tutorial-progress").textContent = `ขั้นที่ ${cafeTutorialIndex + 1} / ${CAFE_TUTORIAL_STEPS.length}`;
    const dots = document.getElementById("cafe-tutorial-dots");
    if (dots) {
      dots.innerHTML = CAFE_TUTORIAL_STEPS.map((_, index) => `<span class="${index === cafeTutorialIndex ? "active" : index < cafeTutorialIndex ? "done" : ""}"></span>`).join("");
    }
    document.getElementById("cafe-tutorial-title").textContent = step.title;
    document.getElementById("cafe-tutorial-text").textContent = typeof step.text === "function" ? step.text() : step.text;
    const nextBtn = document.getElementById("cafe-tutorial-next");
    nextBtn.hidden = step.action !== "button";
    const target = cafeTutorialStepTarget(step);
    if (target && target.scrollIntoView) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    cafeTutorialUpdatePosition();
    setTimeout(cafeTutorialUpdatePosition, 120);
    setTimeout(cafeTutorialUpdatePosition, 380);
  }

  function cafeStartTutorial() {
    let step = cafeState.tutorialStep;
    if (step > 0 && step < 6) {
      step = 0;
      cafeState.tutorialStep = 0;
      saveCafeState();
    }
    if (step >= CAFE_TUTORIAL_STEPS.length) {
      cafeTutorialActive = false;
      document.getElementById("cafe-tutorial-layer").hidden = true;
      return;
    }
    cafeShowPlayArea();
    cafeTutorialIndex = step;
    cafeTutorialActive = true;
    document.getElementById("cafe-tutorial-layer").hidden = false;
    clearInterval(cafeTutorialTimer);
    cafeTutorialTimer = setInterval(cafeTutorialUpdatePosition, 140);
    cafeRenderTutorialStep();
  }

  function cafeAdvanceTutorial() {
    if (!cafeTutorialActive) return;
    cafeTutorialIndex += 1;
    cafeState.tutorialStep = cafeTutorialIndex;
    saveCafeState();
    if (cafeTutorialIndex >= CAFE_TUTORIAL_STEPS.length) {
      cafeFinishTutorial();
    } else {
      cafePlaySound("click");
      cafeRenderTutorialStep();
    }
  }

  function cafeFinishTutorial() {
    cafeTutorialActive = false;
    clearInterval(cafeTutorialTimer);
    document.getElementById("cafe-tutorial-layer").hidden = true;
    cafeState.tutorialStep = CAFE_TUTORIAL_STEPS.length;
    const gotReward = !cafeState.tutorialRewardGiven;
    if (gotReward) {
      cafeState.tutorialRewardGiven = true;
      cafeState.coins += 25;
      cafeAddXp(30);
    }
    cafeShowMessage(
      gotReward
        ? "ผ่านบทสอนแล้ว! รับรางวัล +25 เหรียญ +30 EXP และกดปุ่ม ? เพื่อดูวิธีเล่นได้ตลอด"
        : "ทบทวนบทสอนครบแล้ว! กดปุ่ม ? เพื่อเปิดคู่มือได้ตลอดเวลา",
      true
    );
    saveCafeState();
    renderCafe();
    cafeUpdateMissions();
  }

  document.getElementById("cafe-tutorial-skip").addEventListener("click", () => {
    cafeState.tutorialStep = CAFE_TUTORIAL_STEPS.length;
    cafeTutorialActive = false;
    clearInterval(cafeTutorialTimer);
    document.getElementById("cafe-tutorial-layer").hidden = true;
    saveCafeState();
    cafeShowMessage("ข้ามบทสอนแล้ว สามารถกดปุ่ม ? เพื่อเปิดคู่มือการเล่นได้ตลอดเวลา");
  });

  document.getElementById("cafe-tutorial-next").addEventListener("click", () => {
    const step = CAFE_TUTORIAL_STEPS[cafeTutorialIndex];
    if (cafeTutorialActive && step && step.action === "button") cafeAdvanceTutorial();
  });

  document.addEventListener("click", (event) => {
    if (!cafeTutorialActive) return;
    const step = CAFE_TUTORIAL_STEPS[cafeTutorialIndex];
    if (!step || step.action !== "click") return;
    const selector = typeof step.selector === "function" ? step.selector() : step.selector;
    if (!selector) return;
    if (event.target.closest(selector)) {
      const currentIndex = cafeTutorialIndex;
      setTimeout(() => {
        if (cafeTutorialActive && cafeTutorialIndex === currentIndex) cafeAdvanceTutorial();
      }, 70);
    }
  });

  document.getElementById("cafe-btn-start").addEventListener("click", () => {
    cafeEnsureAudio();
    cafePlaySound("click");
    cafeShowPlayArea();
    renderCafe();
    if (cafeState.tutorialStep < CAFE_TUTORIAL_STEPS.length) {
      cafeStartTutorial();
    } else {
      cafeShowMessage("ยินดีต้อนรับกลับมา! เล่นต่อจากร้านเดิมได้เลย");
    }
  });

  document.getElementById("cafe-btn-howto").addEventListener("click", () => {
    cafePlaySound("click");
    cafeOpenGuide("steps");
  });

  document.getElementById("cafe-btn-settings").addEventListener("click", () => {
    cafePlaySound("click");
    cafeOpenSettings();
  });

  document.getElementById("cafe-btn-missions").addEventListener("click", () => {
    cafePlaySound("click");
    cafeOpenMissions();
  });

  document.getElementById("cafe-open-missions").addEventListener("click", () => {
    cafePlaySound("click");
    cafeOpenMissions();
  });

  document.getElementById("cafe-open-settings").addEventListener("click", () => {
    cafePlaySound("click");
    cafeOpenSettings();
  });

  document.getElementById("cafe-help-btn").addEventListener("click", () => {
    cafePlaySound("click");
    cafeOpenGuide("steps");
  });

  document.querySelectorAll("[data-cafe-close]").forEach((button) => {
    button.addEventListener("click", () => {
      cafeCloseModal(button.dataset.cafeClose);
    });
  });

  document.querySelectorAll(".cafe-modal").forEach((modal) => {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) modal.hidden = true;
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    document.querySelectorAll(".cafe-modal:not([hidden])").forEach((modal) => {
      modal.hidden = true;
    });
  });

  async function loadCafeState() {
    try {
      const result = await api("/api/cafe-state");
      cafeState = normalizeCafeState(result?.state);
    } catch {
      cafeState = defaultCafeState();
    }
    renderCafe();
    cafeUpdateMissions();
    cafeLoadFriends();
  }

  setInterval(cafeUpdateOrderTimer, 250);
  loadCafeState();
}

// ---------- หน้าเกม Dream My Garden (legacy) ----------

if (false && document.getElementById("garden-game")) {
  const GARDEN_FLOWERS = [
    { id: "daisy", name: "เดซี่", icon: "🌼", growSeconds: 15, stars: 8, xp: 12, level: 1 },
    { id: "tulip", name: "ทิวลิป", icon: "🌷", growSeconds: 25, stars: 12, xp: 16, level: 1 },
    { id: "rose", name: "กุหลาบ", icon: "🌹", growSeconds: 35, stars: 16, xp: 20, level: 2 },
    { id: "sunflower", name: "ทานตะวัน", icon: "🌻", growSeconds: 45, stars: 22, xp: 26, level: 3 },
    { id: "hibiscus", name: "ชบา", icon: "🌺", growSeconds: 60, stars: 28, xp: 32, level: 4 },
    { id: "lotus", name: "บัว", icon: "🪷", growSeconds: 75, stars: 34, xp: 40, level: 5 },
    { id: "sakura", name: "ซากุระ", icon: "🌸", growSeconds: 90, stars: 42, xp: 48, level: 6 },
    { id: "orchid", name: "กล้วยไม้", icon: "🪻", growSeconds: 120, stars: 50, xp: 58, level: 8 },
  ];
  const GARDEN_BUTTERFLIES = [
    { id: "blue", name: "ผีเสื้อฟ้า", icon: "🦋", color: "#6bb8ff", hue: 0 },
    { id: "pink", name: "ผีเสื้อชมพู", icon: "🦋", color: "#ff8fb5", hue: 300 },
    { id: "yellow", name: "ผีเสื้อเหลือง", icon: "🦋", color: "#ffd166", hue: 80 },
    { id: "purple", name: "ผีเสื้อม่วง", icon: "🦋", color: "#b99cff", hue: 240 },
    { id: "mint", name: "ผีเสื้อมรกต", icon: "🦋", color: "#6fe0b0", hue: 130 },
  ];
  const GARDEN_DECOR = [
    { id: "fountain", name: "น้ำพุ", icon: "⛲", cost: 30, level: 1, desc: "น้ำพุกลางสวน" },
    { id: "bench", name: "ม้านั่งไม้", icon: "🪑", cost: 18, level: 1, desc: "มุมนั่งพัก" },
    { id: "mushroom", name: "เห็ดน่ารัก", icon: "🍄", cost: 20, level: 1, desc: "ของประดับจิ๋ว" },
    { id: "lantern", name: "โคมไฟสวน", icon: "🏮", cost: 25, level: 2, desc: "แสงอบอุ่นยามค่ำ" },
    { id: "teddy", name: "ตุ๊กตาหมี", icon: "🧸", cost: 28, level: 2, desc: "เพื่อนในสวน" },
    { id: "moon", name: "จันทรา", icon: "🌙", cost: 35, level: 3, desc: "พระจันทร์ประดับสวน" },
    { id: "arch", name: "ซุ้มประตูสวน", icon: "⛩️", cost: 45, level: 4, desc: "ทางเข้าสวนสวย ๆ" },
    { id: "carousel", name: "ม้าหมุน", icon: "🎠", cost: 60, level: 6, desc: "ของเล่นชิ้นโปรด" },
  ];
  const GARDEN_THEMES = [
    { id: "pastel", name: "สวนพาสเทล", icon: "☀️", cost: 0, level: 1, desc: "สวนดอกไม้สดใส" },
    { id: "sakura", name: "สวนซากุระ", icon: "🌸", cost: 35, level: 2, desc: "กลีบซากุระโปรยปราย" },
    { id: "starry", name: "สวนดวงดาว", icon: "🌙", cost: 55, level: 3, desc: "สวนยามค่ำคืน" },
    { id: "ocean", name: "สวนริมทะเล", icon: "🌊", cost: 80, level: 5, desc: "ลมทะเลเย็นสบาย" },
    { id: "moon", name: "สวนแสงจันทร์", icon: "✨", cost: 110, level: 7, desc: "ความฝันยามค่ำคืน" },
  ];
  const GARDEN_PLOT_COUNT = 6;
  const gardenRoot = document.getElementById("garden-game");
  const gardenFlowerById = new Map(GARDEN_FLOWERS.map((item) => [item.id, item]));
  const gardenButterflyById = new Map(GARDEN_BUTTERFLIES.map((item) => [item.id, item]));
  const gardenDecorById = new Map(GARDEN_DECOR.map((item) => [item.id, item]));
  const gardenThemeById = new Map(GARDEN_THEMES.map((item) => [item.id, item]));
  let gardenState = defaultGardenState();
  let selectedSeed = "daisy";
  let gardenSaveTimer = null;

  function defaultGardenState() {
    return {
      level: 1,
      xp: 0,
      stars: 25,
      totalStars: 25,
      butterflies: {},
      decor: [],
      unlockedGardens: ["pastel"],
      currentGarden: "pastel",
      gardenFlowers: { pastel: [] },
      startedAt: Date.now(),
    };
  }

  function gardenXpNeeded(level) {
    return 60 + (level - 1) * 45;
  }

  function normalizeGardenState(raw) {
    const base = defaultGardenState();
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return base;
    base.startedAt = Number.isFinite(Number(raw.startedAt)) ? Number(raw.startedAt) : base.startedAt;
    base.level = Number.isFinite(Number(raw.level)) ? Math.max(1, Math.min(30, Math.floor(Number(raw.level)))) : 1;
    base.xp = Number.isFinite(Number(raw.xp)) ? Math.max(0, Math.floor(Number(raw.xp))) : 0;
    base.stars = Number.isFinite(Number(raw.stars)) ? Math.max(0, Math.floor(Number(raw.stars))) : base.stars;
    base.totalStars = Number.isFinite(Number(raw.totalStars)) ? Math.max(base.stars, Math.floor(Number(raw.totalStars))) : base.totalStars;
    if (raw.butterflies && typeof raw.butterflies === "object" && !Array.isArray(raw.butterflies)) {
      Object.keys(raw.butterflies).forEach((id) => {
        if (gardenButterflyById.has(id)) {
          const count = Math.max(0, Math.floor(Number(raw.butterflies[id]) || 0));
          if (count > 0) base.butterflies[id] = count;
        }
      });
    }
    base.decor = Array.isArray(raw.decor)
      ? Array.from(new Set(raw.decor.filter((id) => gardenDecorById.has(id))))
      : [];
    const unlocked = Array.isArray(raw.unlockedGardens)
      ? raw.unlockedGardens.filter((id) => gardenThemeById.has(id))
      : [];
    base.unlockedGardens = Array.from(new Set(["pastel", ...unlocked]));
    base.currentGarden = base.unlockedGardens.includes(raw.currentGarden) ? raw.currentGarden : "pastel";
    base.unlockedGardens.forEach((gardenId) => {
      const list = raw.gardenFlowers?.[gardenId];
      if (!Array.isArray(list)) return;
      const flowers = [];
      list.forEach((flower) => {
        if (!flower || !gardenFlowerById.has(flower.kind)) return;
        const slot = Number(flower.slot);
        if (!Number.isInteger(slot) || slot < 0 || slot >= GARDEN_PLOT_COUNT) return;
        if (flowers.some((item) => item.slot === slot)) return;
        flowers.push({
          slot,
          kind: flower.kind,
          plantedAt: Number.isFinite(Number(flower.plantedAt)) ? Number(flower.plantedAt) : Date.now(),
          boost: Number.isFinite(Number(flower.boost)) ? Math.max(0, Math.min(0.8, Number(flower.boost))) : 0,
          lastWatered: Number.isFinite(Number(flower.lastWatered)) ? Number(flower.lastWatered) : 0,
        });
      });
      base.gardenFlowers[gardenId] = flowers;
    });
    base.unlockedGardens.forEach((gardenId) => {
      if (!Array.isArray(base.gardenFlowers[gardenId])) base.gardenFlowers[gardenId] = [];
    });
    return base;
  }

  function showGardenMessage(text, success = false) {
    const box = document.getElementById("garden-message");
    if (!box) return;
    box.textContent = text;
    box.className = "garden-message" + (success ? " success" : "");
  }

  function saveGardenState() {
    clearTimeout(gardenSaveTimer);
    gardenSaveTimer = setTimeout(async () => {
      try {
        await api("/api/garden-state", { method: "PUT", body: { state: gardenState } });
      } catch (error) {
        showGardenMessage(error.message || "บันทึกสวนไม่สำเร็จ");
      }
    }, 300);
  }

  function addGardenXp(amount) {
    gardenState.xp += amount;
    let leveled = false;
    while (gardenState.level < 30 && gardenState.xp >= gardenXpNeeded(gardenState.level)) {
      gardenState.xp -= gardenXpNeeded(gardenState.level);
      gardenState.level += 1;
      leveled = true;
    }
    return leveled;
  }

  function currentGardenFlowers() {
    const id = gardenState.currentGarden;
    if (!Array.isArray(gardenState.gardenFlowers[id])) gardenState.gardenFlowers[id] = [];
    return gardenState.gardenFlowers[id];
  }

  function flowerProgress(flower) {
    const kind = gardenFlowerById.get(flower.kind);
    if (!kind) return 1;
    const elapsed = Date.now() - flower.plantedAt;
    return Math.max(0, Math.min(1, elapsed / (kind.growSeconds * 1000) + (flower.boost || 0)));
  }

  function gardenAgeText() {
    const elapsed = Math.max(0, Date.now() - gardenState.startedAt);
    const days = Math.floor(elapsed / 86400000);
    const hours = Math.floor((elapsed % 86400000) / 3600000);
    const minutes = Math.floor((elapsed % 3600000) / 60000);
    if (days > 0) return "อายุสวน " + days + " วัน";
    if (hours > 0) return "อายุสวน " + hours + " ชั่วโมง";
    return "อายุสวน " + minutes + " นาที";
  }

  function gardenButterflyTotal() {
    return Object.values(gardenState.butterflies).reduce((sum, n) => sum + n, 0);
  }

  function renderGardenStats() {
    document.getElementById("garden-level").textContent = String(gardenState.level);
    document.getElementById("garden-stars").textContent = gardenState.stars.toLocaleString("th-TH");
    document.getElementById("garden-butterfly-count").textContent = String(gardenButterflyTotal());
    document.getElementById("garden-unlocked-count").textContent = String(gardenState.unlockedGardens.length);
    const need = gardenXpNeeded(gardenState.level);
    document.getElementById("garden-xp-text").textContent = `${gardenState.xp} / ${need} XP`;
    document.getElementById("garden-xp-fill").style.width = Math.min(100, Math.round((gardenState.xp / need) * 100)) + "%";
    const theme = gardenThemeById.get(gardenState.currentGarden) || GARDEN_THEMES[0];
    document.getElementById("garden-garden-name").textContent = `${theme.name} · ${gardenAgeText()}`;
  }

  function renderGardenSeeds() {
    const box = document.getElementById("garden-seeds");
    box.innerHTML = GARDEN_FLOWERS.map((flower) => {
      const unlocked = gardenState.level >= flower.level;
      const active = unlocked && selectedSeed === flower.id;
      const extra = unlocked
        ? `${flower.growSeconds} วิ · ${flower.stars} ดาว`
        : `เลเวล ${flower.level}`;
      return `<button type="button" class="garden-seed-btn${active ? " active" : ""}${unlocked ? "" : " locked"}" data-garden-seed="${flower.id}">
        <span class="garden-seed-icon">${unlocked ? flower.icon : "🔒"}</span>
        <span class="garden-seed-name">${flower.name}</span>
        <span class="garden-seed-meta">${extra}</span>
      </button>`;
    }).join("");
  }

  function renderGardenPlots() {
    const box = document.getElementById("garden-plots");
    const flowers = currentGardenFlowers();
    const seed = gardenFlowerById.get(selectedSeed) || GARDEN_FLOWERS[0];
    let html = "";
    for (let slot = 0; slot < GARDEN_PLOT_COUNT; slot++) {
      const flower = flowers.find((item) => item.slot === slot);
      if (!flower) {
        html += `<button type="button" class="garden-plot empty" data-garden-plot="${slot}">
          <span class="garden-plot-icon">🌱</span>
          <span class="garden-plot-label">ปลูก ${seed.name}</span>
        </button>`;
        continue;
      }
      const kind = gardenFlowerById.get(flower.kind);
      const progress = flowerProgress(flower);
      const ready = progress >= 1;
      const icon = progress < 0.25 ? "🌱" : progress < 0.75 ? "🌿" : kind.icon;
      const label = ready ? `เก็บเกี่ยว!` : progress < 0.25 ? "เพิ่งปลูก" : "รดน้ำ";
      const pct = Math.round(progress * 100);
      html += `<button type="button" class="garden-plot${ready ? " ready" : ""}" data-garden-plot="${slot}">
        <span class="garden-plot-icon">${icon}</span>
        <span class="garden-plot-label">${label} ${ready ? "" : pct + "%"}</span>
        <span class="garden-plot-bar"><span style="width:${pct}%"></span></span>
      </button>`;
    }
    box.innerHTML = html;
  }

  function renderGardenDecorLayer() {
    const layer = document.getElementById("garden-decor-layer");
    layer.innerHTML = gardenState.decor
      .map((id) => {
        const item = gardenDecorById.get(id);
        return item ? `<span class="garden-decor-item decor-${item.id}" title="${item.name}">${item.icon}</span>` : "";
      })
      .join("");
    const scene = document.getElementById("garden-scene");
    scene.className = "garden-scene garden-theme-" + gardenState.currentGarden;
    const theme = gardenThemeById.get(gardenState.currentGarden) || GARDEN_THEMES[0];
    const sun = scene.querySelector(".garden-sun");
    if (sun) sun.textContent = theme.icon;
  }

  function renderGardenList() {
    const box = document.getElementById("garden-list");
    box.innerHTML = GARDEN_THEMES.map((theme) => {
      const unlocked = gardenState.unlockedGardens.includes(theme.id);
      const current = gardenState.currentGarden === theme.id;
      const levelOk = gardenState.level >= theme.level;
      let actionText;
      if (current) actionText = "สวนปัจจุบัน";
      else if (unlocked) actionText = "สลับมาสวนนี้";
      else actionText = `ปลดล็อก ${theme.cost} ดาว (เลเวล ${theme.level})`;
      const classes = "garden-option" + (current ? " current" : "") + (unlocked ? "" : " locked") + (!unlocked && !levelOk ? " level-locked" : "");
      return `<button type="button" class="${classes}" data-garden-theme="${theme.id}">
        <span class="garden-option-icon">${unlocked ? theme.icon : "🔒"}</span>
        <span class="garden-option-name">${theme.name}</span>
        <span class="garden-option-desc">${theme.desc}</span>
        <span class="garden-option-action">${actionText}</span>
      </button>`;
    }).join("");
  }

  function renderGardenButterflies() {
    const box = document.getElementById("garden-butterflies");
    box.innerHTML = GARDEN_BUTTERFLIES.map((species) => {
      const count = gardenState.butterflies[species.id] || 0;
      return `<div class="garden-butterfly-card${count === 0 ? " missing" : ""}">
        <span class="garden-butterfly-icon" style="filter: hue-rotate(${species.hue}deg) drop-shadow(0 0 5px ${species.color})">${species.icon}</span>
        <span class="garden-butterfly-name">${species.name}</span>
        <span class="garden-butterfly-count">×${count}</span>
      </div>`;
    }).join("");
  }

  function renderGardenDecorShop() {
    const box = document.getElementById("garden-decor-shop");
    box.innerHTML = GARDEN_DECOR.map((item) => {
      const owned = gardenState.decor.includes(item.id);
      const levelOk = gardenState.level >= item.level;
      let action;
      if (owned) action = `<span class="garden-owned">ตกแต่งแล้ว</span>`;
      else if (!levelOk) action = `<span class="garden-locked-text">ต้องเลเวล ${item.level}</span>`;
      else action = `<button type="button" class="garden-buy-btn" data-garden-decor="${item.id}">ซื้อ ${item.cost} ดาว</button>`;
      return `<div class="garden-decor-card">
        <span class="garden-decor-icon">${item.icon}</span>
        <span class="garden-decor-name">${item.name}</span>
        <span class="garden-decor-meta">${item.desc}</span>
        ${action}
      </div>`;
    }).join("");
  }

  function renderGardenAll() {
    renderGardenStats();
    renderGardenSeeds();
    renderGardenPlots();
    renderGardenDecorLayer();
    renderGardenList();
    renderGardenButterflies();
    renderGardenDecorShop();
  }

  gardenRoot.addEventListener("click", (event) => {
    const seedBtn = event.target.closest("[data-garden-seed]");
    if (seedBtn) {
      const id = seedBtn.dataset.gardenSeed;
      const flower = gardenFlowerById.get(id);
      if (!flower) return;
      if (gardenState.level < flower.level) {
        showGardenMessage(`ดอกไม้นี้ปลดล็อกที่เลเวล ${flower.level}`);
        return;
      }
      selectedSeed = id;
      renderGardenSeeds();
      renderGardenPlots();
      return;
    }

    const plot = event.target.closest("[data-garden-plot]");
    if (plot) {
      const slot = Number(plot.dataset.gardenPlot);
      const flowers = currentGardenFlowers();
      const flower = flowers.find((item) => item.slot === slot);
      if (!flower) {
        flowers.push({ slot, kind: selectedSeed, plantedAt: Date.now(), boost: 0, lastWatered: 0 });
        showGardenMessage(`ปลูก ${gardenFlowerById.get(selectedSeed).name} แล้ว! อย่าลืมรดน้ำนะ`, true);
        saveGardenState();
        renderGardenPlots();
        return;
      }
      const progress = flowerProgress(flower);
      if (progress >= 1) {
        const kind = gardenFlowerById.get(flower.kind);
        gardenState.gardenFlowers[gardenState.currentGarden] = flowers.filter((item) => item.slot !== slot);
        gardenState.stars += kind.stars;
        gardenState.totalStars += kind.stars;
        const leveled = addGardenXp(kind.xp);
        showGardenMessage(
          `เก็บ ${kind.name} แล้ว! ได้ +${kind.stars} ดาว +${kind.xp} XP${leveled ? " · เลเวลอัป!" : ""}`,
          true
        );
        saveGardenState();
        renderGardenAll();
        return;
      }
      const now = Date.now();
      if ((flower.boost || 0) >= 0.6) {
        showGardenMessage("ดอกนี้รดน้ำเต็มที่แล้ว รออีกนิดให้บานนะ");
        return;
      }
      if (now - (flower.lastWatered || 0) < 4000) {
        showGardenMessage("รอสักครู่ก่อนรดน้ำอีกครั้งนะ");
        return;
      }
      flower.boost = Math.min(0.6, (flower.boost || 0) + 0.2);
      flower.lastWatered = now;
      const leveled = addGardenXp(2);
      showGardenMessage(`รดน้ำแล้ว! ดอกไม้โตเร็วขึ้น${leveled ? " · เลเวลอัป!" : ""}`, true);
      saveGardenState();
      renderGardenStats();
      renderGardenPlots();
      renderGardenSeeds();
      return;
    }

    const themeBtn = event.target.closest("[data-garden-theme]");
    if (themeBtn) {
      const theme = gardenThemeById.get(themeBtn.dataset.gardenTheme);
      if (!theme) return;
      if (gardenState.unlockedGardens.includes(theme.id)) {
        if (gardenState.currentGarden !== theme.id) {
          gardenState.currentGarden = theme.id;
          showGardenMessage(`ย้ายมาที่ ${theme.name} แล้ว`, true);
          saveGardenState();
          renderGardenAll();
        }
        return;
      }
      if (gardenState.level < theme.level) {
        showGardenMessage(`สวนนี้ปลดล็อกที่เลเวล ${theme.level}`);
        return;
      }
      if (gardenState.stars < theme.cost) {
        showGardenMessage(`ดาวไม่พอ ต้องใช้ ${theme.cost} ดาวเพื่อปลดล็อกสวนนี้`);
        return;
      }
      gardenState.stars -= theme.cost;
      gardenState.unlockedGardens.push(theme.id);
      gardenState.gardenFlowers[theme.id] = [];
      gardenState.currentGarden = theme.id;
      showGardenMessage(`ปลดล็อก ${theme.name} แล้ว!`, true);
      saveGardenState();
      renderGardenAll();
      return;
    }

    const decorBtn = event.target.closest("[data-garden-decor]");
    if (decorBtn) {
      const item = gardenDecorById.get(decorBtn.dataset.gardenDecor);
      if (!item || gardenState.decor.includes(item.id)) return;
      if (gardenState.level < item.level) {
        showGardenMessage(`ของตกแต่งนี้ปลดล็อกที่เลเวล ${item.level}`);
        return;
      }
      if (gardenState.stars < item.cost) {
        showGardenMessage(`ดาวไม่พอ ต้องใช้ ${item.cost} ดาว`);
        return;
      }
      gardenState.stars -= item.cost;
      gardenState.decor.push(item.id);
      showGardenMessage(`ซื้อ ${item.name} มาตกแต่งสวนแล้ว!`, true);
      saveGardenState();
      renderGardenAll();
    }
  });

  function spawnGardenButterfly() {
    if (document.hidden) return;
    const layer = document.getElementById("garden-creatures");
    if (!layer || layer.querySelectorAll(".garden-butterfly").length >= 2) return;
    const species = GARDEN_BUTTERFLIES[Math.floor(Math.random() * GARDEN_BUTTERFLIES.length)];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "garden-butterfly";
    button.textContent = species.icon;
    button.title = species.name;
    button.setAttribute("aria-label", "เก็บ" + species.name);
    button.style.left = 8 + Math.random() * 78 + "%";
    button.style.top = 22 + Math.random() * 34 + "%";
    button.style.filter = `hue-rotate(${species.hue}deg) drop-shadow(0 0 6px ${species.color})`;
    button.addEventListener("click", () => {
      button.remove();
      gardenState.butterflies[species.id] = (gardenState.butterflies[species.id] || 0) + 1;
      gardenState.stars += 3;
      gardenState.totalStars += 3;
      const leveled = addGardenXp(6);
      showGardenMessage(`เก็บ${species.name}ได้! +3 ดาว +6 XP${leveled ? " · เลเวลอัป!" : ""}`, true);
      saveGardenState();
      renderGardenAll();
    });
    layer.appendChild(button);
    setTimeout(() => button.remove(), 12000);
  }

  function spawnGardenStar() {
    if (document.hidden) return;
    const layer = document.getElementById("garden-creatures");
    if (!layer || layer.querySelectorAll(".garden-falling-star").length >= 2) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "garden-falling-star";
    button.textContent = "⭐";
    button.setAttribute("aria-label", "เก็บดาวตก");
    button.style.left = 7 + Math.random() * 84 + "%";
    button.style.animationDuration = 4.2 + Math.random() * 1.8 + "s";
    button.addEventListener("click", () => {
      button.remove();
      gardenState.stars += 2;
      gardenState.totalStars += 2;
      const leveled = addGardenXp(3);
      showGardenMessage(`เก็บดาวตกได้! +2 ดาว +3 XP${leveled ? " · เลเวลอัป!" : ""}`, true);
      saveGardenState();
      renderGardenAll();
    });
    layer.appendChild(button);
    setTimeout(() => button.remove(), 6500);
  }

  async function loadGardenState() {
    try {
      const result = await api("/api/garden-state");
      gardenState = normalizeGardenState(result?.state);
    } catch {
      gardenState = defaultGardenState();
    }
    if (!GARDEN_FLOWERS.some((item) => item.id === selectedSeed && item.level <= gardenState.level)) {
      selectedSeed = GARDEN_FLOWERS[0].id;
    }
    renderGardenAll();
    setInterval(renderGardenPlots, 1000);
    setInterval(spawnGardenButterfly, 6000);
    setInterval(spawnGardenStar, 8500);
    setTimeout(spawnGardenButterfly, 2500);
    setTimeout(spawnGardenStar, 4000);
  }

  loadGardenState();
}

// ---------- หน้าเกม Block Puzzle ----------

if (document.getElementById("bp-game")) {
  const BP_SIZE = 10;
  const BP_COLORS = 6;
  const BP_MODES = {
    easy: { label: "Easy", mult: 1, pool: "easy" },
    normal: { label: "Normal", mult: 1.25, pool: "normal" },
    challenge: { label: "Challenge", mult: 1.5, pool: "challenge" },
  };
  const BP_EASY_BASES = [
    ["#"],
    ["##"],
    ["#", "#"],
    ["###"],
    ["#", "#", "#"],
    ["##", "##"],
    ["##", "#."],
  ];
  const BP_NORMAL_BASES = [
    ...BP_EASY_BASES,
    ["####"],
    ["#", "#", "#", "#"],
    ["###", ".#."],
    ["##.", ".##"],
    ["#.", "#.", "##"],
    [".#", ".#", "##"],
    ["###", "#.."],
    ["###", "..#"],
  ];
  const BP_CHALLENGE_BASES = [
    ...BP_NORMAL_BASES,
    ["#####"],
    ["#", "#", "#", "#", "#"],
    [".#.", "###", ".#."],
    ["#.", "#.", "#.", "##"],
    ["###", "##."],
    ["###", "#..", "#.."],
    ["###", "###"],
  ];

  function bpNormalize(cells) {
    let minR = Infinity;
    let minC = Infinity;
    cells.forEach(([r, c]) => {
      minR = Math.min(minR, r);
      minC = Math.min(minC, c);
    });
    const normalized = cells
      .map(([r, c]) => [r - minR, c - minC])
      .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const h = Math.max(...normalized.map(([r]) => r)) + 1;
    const w = Math.max(...normalized.map(([, c]) => c)) + 1;
    return { cells: normalized, w, h };
  }

  function bpExpandShapes(bases) {
    const seen = new Set();
    const result = [];
    bases.forEach((rows) => {
      let cells = [];
      rows.forEach((row, r) => {
        [...row].forEach((ch, c) => {
          if (ch === "#") cells.push([r, c]);
        });
      });
      for (let i = 0; i < 4; i++) {
        const shape = bpNormalize(cells);
        const key = JSON.stringify(shape.cells);
        if (!seen.has(key)) {
          seen.add(key);
          result.push(shape);
        }
        cells = cells.map(([r, c]) => [c, -r]);
      }
    });
    return result;
  }

  const BP_POOLS = {
    easy: bpExpandShapes(BP_EASY_BASES),
    normal: bpExpandShapes(BP_NORMAL_BASES),
    challenge: bpExpandShapes(BP_CHALLENGE_BASES),
  };

  const bpRoot = document.getElementById("bp-game");
  const bpStartScreen = document.getElementById("bp-start-screen");
  const bpPlayScreen = document.getElementById("bp-play-screen");
  const bpBoardEl = document.getElementById("bp-board");
  const bpTrayEl = document.getElementById("bp-tray");
  const bpScoreEl = document.getElementById("bp-score");
  const bpHighScoreEl = document.getElementById("bp-highscore");
  const bpStartHighScoreEl = document.getElementById("bp-start-highscore");
  const bpModeLabelEl = document.getElementById("bp-mode-label");
  const bpPauseOverlay = document.getElementById("bp-pause-overlay");
  const bpGameoverOverlay = document.getElementById("bp-gameover-overlay");
  const bpFinalScoreEl = document.getElementById("bp-final-score");
  const bpFinalHighScoreEl = document.getElementById("bp-final-highscore");
  const bpPauseBtn = document.getElementById("bp-pause");
  const bpSoundBtn = document.getElementById("bp-sound");
  const bpMessageEl = document.getElementById("bp-message");

  let bpBoard = Array.from({ length: BP_SIZE }, () => Array(BP_SIZE).fill(0));
  let bpPieces = [null, null, null];
  let bpSelected = null;
  let bpMode = "normal";
  let bpScore = 0;
  let bpHighScore = 0;
  let bpRunning = false;
  let bpPaused = false;
  let bpGameOver = false;
  let bpAnimating = false;
  let bpSoundOn = true;
  let bpSuppressClick = false;
  let bpAnimTimer = null;
  let bpHighScoreTimer = null;
  let bpDrag = null;
  let bpAudioCtx = null;

  function bpShowMessage(text, good = false) {
    bpMessageEl.textContent = text;
    bpMessageEl.className = "bp-message" + (good ? " good" : "");
  }

  function bpEnsureAudio() {
    if (!bpAudioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) bpAudioCtx = new Ctx();
    }
    if (bpAudioCtx && bpAudioCtx.state === "suspended") {
      bpAudioCtx.resume().catch(() => {});
    }
  }

  function bpPlaySound(kind) {
    if (!bpSoundOn) return;
    bpEnsureAudio();
    if (!bpAudioCtx) return;
    const now = bpAudioCtx.currentTime;
    let tones = [[540, 0, 0.09]];
    if (kind === "clear") tones = [[660, 0, 0.13], [880, 0.08, 0.14], [1040, 0.16, 0.2]];
    if (kind === "over") tones = [[392, 0, 0.18], [294, 0.16, 0.2], [196, 0.32, 0.3]];
    tones.forEach(([freq, offset, dur]) => {
      const osc = bpAudioCtx.createOscillator();
      const gain = bpAudioCtx.createGain();
      osc.type = kind === "place" ? "triangle" : "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, now + offset);
      gain.gain.exponentialRampToValueAtTime(kind === "place" ? 0.07 : 0.1, now + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);
      osc.connect(gain);
      gain.connect(bpAudioCtx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + dur + 0.03);
    });
  }

  function bpRenderHud() {
    bpScoreEl.textContent = bpScore.toLocaleString("th-TH");
    bpHighScoreEl.textContent = bpHighScore.toLocaleString("th-TH");
    bpStartHighScoreEl.textContent = bpHighScore.toLocaleString("th-TH");
    bpModeLabelEl.textContent = BP_MODES[bpMode].label;
  }

  function bpRenderBoard(options = {}) {
    const placed = new Set(options.placed || []);
    const clearing = new Set(options.clearing || []);
    const frag = document.createDocumentFragment();
    for (let r = 0; r < BP_SIZE; r++) {
      for (let c = 0; c < BP_SIZE; c++) {
        const cell = document.createElement("div");
        const value = bpBoard[r][c];
        let cls = "bp-cell";
        if (value) cls += " filled bp-color-" + value;
        const key = r + "," + c;
        if (placed.has(key)) cls += " placed";
        if (clearing.has(key)) cls += " clearing";
        cell.className = cls;
        cell.dataset.row = r;
        cell.dataset.col = c;
        frag.appendChild(cell);
      }
    }
    bpBoardEl.innerHTML = "";
    bpBoardEl.appendChild(frag);
  }

  function bpRenderTray() {
    bpTrayEl.innerHTML = "";
    for (let i = 0; i < 3; i++) {
      const slot = document.createElement("div");
      slot.className = "bp-slot";
      const piece = bpPieces[i];
      if (!piece) {
        const empty = document.createElement("span");
        empty.className = "bp-slot-empty";
        empty.textContent = "ว่าง";
        slot.appendChild(empty);
        bpTrayEl.appendChild(slot);
        continue;
      }
      const button = document.createElement("button");
      button.type = "button";
      button.className = "bp-piece" + (bpSelected === i ? " selected" : "");
      button.dataset.pieceIndex = String(i);
      button.setAttribute("aria-label", "บล็อกชิ้นที่ " + (i + 1));
      const { shape, color } = piece;
      button.style.setProperty(
        "grid-template-columns",
        `repeat(${shape.w}, var(--piece-cell, 21px))`
      );
      const occupied = new Set(shape.cells.map(([r, c]) => r + "," + c));
      for (let r = 0; r < shape.h; r++) {
        for (let c = 0; c < shape.w; c++) {
          const cell = document.createElement("span");
          cell.className = occupied.has(r + "," + c)
            ? "bp-piece-cell bp-color-" + color
            : "bp-piece-cell bp-piece-empty";
          button.appendChild(cell);
        }
      }
      slot.appendChild(button);
      bpTrayEl.appendChild(slot);
    }
  }

  function bpCanPlace(shape, row, col, board = bpBoard) {
    if (row < 0 || col < 0 || row + shape.h > BP_SIZE || col + shape.w > BP_SIZE) return false;
    return shape.cells.every(([r, c]) => board[row + r][col + c] === 0);
  }

  function bpPieceHasMove(piece) {
    if (!piece) return false;
    for (let r = 0; r <= BP_SIZE - piece.shape.h; r++) {
      for (let c = 0; c <= BP_SIZE - piece.shape.w; c++) {
        if (bpCanPlace(piece.shape, r, c)) return true;
      }
    }
    return false;
  }

  function bpHasAnyMove() {
    return bpPieces.some((piece) => bpPieceHasMove(piece));
  }

  function bpRandomPiece(modeKey) {
    const mode = BP_MODES[modeKey];
    const pool = BP_POOLS[mode.pool];
    const weighted = pool.map((shape) => {
      const n = shape.cells.length;
      let weight = 1;
      if (modeKey === "easy") weight = n <= 3 ? 4 : n === 4 ? 1.4 : 0;
      else if (modeKey === "normal") weight = n <= 3 ? 2 : n === 4 ? 2.4 : n === 5 ? 0.8 : 0.5;
      else weight = n <= 2 ? 0.5 : n <= 3 ? 1.2 : n === 4 ? 2.2 : 3.4;
      return { shape, weight: Math.max(0.1, weight) };
    });
    const total = weighted.reduce((sum, item) => sum + item.weight, 0);
    let roll = Math.random() * total;
    let chosen = weighted[weighted.length - 1].shape;
    for (const item of weighted) {
      roll -= item.weight;
      if (roll <= 0) {
        chosen = item.shape;
        break;
      }
    }
    return { shape: chosen, color: 1 + Math.floor(Math.random() * BP_COLORS) };
  }

  function bpRefillTray() {
    let tries = 0;
    do {
      bpPieces = [bpRandomPiece(bpMode), bpRandomPiece(bpMode), bpRandomPiece(bpMode)];
      tries++;
    } while (tries < 6 && !bpHasAnyMove());
    bpSelected = null;
  }

  function bpFullLines() {
    const rows = [];
    const cols = [];
    for (let r = 0; r < BP_SIZE; r++) {
      if (bpBoard[r].every((value) => value !== 0)) rows.push(r);
    }
    for (let c = 0; c < BP_SIZE; c++) {
      let full = true;
      for (let r = 0; r < BP_SIZE; r++) {
        if (bpBoard[r][c] === 0) {
          full = false;
          break;
        }
      }
      if (full) cols.push(c);
    }
    return { rows, cols };
  }

  function bpAddScore(amount) {
    bpScore += amount;
    if (bpScore > bpHighScore) {
      bpHighScore = bpScore;
      clearTimeout(bpHighScoreTimer);
      bpHighScoreTimer = setTimeout(bpPersistHighScore, 500);
    }
    bpRenderHud();
  }

  function bpPersistHighScore() {
    clearTimeout(bpHighScoreTimer);
    api("/api/block-puzzle-highscore", {
      method: "PUT",
      body: { high_score: bpHighScore },
    })
      .then((result) => {
        if (result && Number(result.high_score) > bpHighScore) {
          bpHighScore = Number(result.high_score);
          bpRenderHud();
        }
      })
      .catch(() => {});
  }

  function bpAfterPlacement() {
    if (bpPieces.every((piece) => !piece)) bpRefillTray();
    bpRenderTray();
    bpPauseBtn.disabled = !bpRunning || bpGameOver;
    if (!bpHasAnyMove()) {
      bpEndGame();
    }
  }

  function bpPlacePiece(index, row, col) {
    if (!bpRunning || bpPaused || bpGameOver || bpAnimating) return false;
    const piece = bpPieces[index];
    if (!piece || !bpCanPlace(piece.shape, row, col)) return false;
    bpAnimating = true;
    bpSelected = null;
    const placedKeys = [];
    piece.shape.cells.forEach(([r, c]) => {
      const rr = row + r;
      const cc = col + c;
      bpBoard[rr][cc] = piece.color;
      placedKeys.push(rr + "," + cc);
    });
    const { rows, cols } = bpFullLines();
    const clearedCount = rows.length + cols.length;
    const nextBoard = bpBoard.map((line) => line.slice());
    const clearingKeys = new Set();
    if (clearedCount > 0) {
      rows.forEach((r) => {
        for (let c = 0; c < BP_SIZE; c++) {
          nextBoard[r][c] = 0;
          clearingKeys.add(r + "," + c);
        }
      });
      cols.forEach((c) => {
        for (let r = 0; r < BP_SIZE; r++) {
          nextBoard[r][c] = 0;
          clearingKeys.add(r + "," + c);
        }
      });
    }
    bpPieces[index] = null;
    const mode = BP_MODES[bpMode];
    let basePoints = piece.shape.cells.length * 2;
    if (clearedCount > 0) {
      const linePoints = clearedCount * 10 + (clearedCount > 1 ? (clearedCount - 1) * 15 : 0);
      basePoints += linePoints;
    }
    const gained = Math.round(basePoints * mode.mult);
    bpAddScore(gained);
    if (clearedCount > 0) {
      bpPlaySound("clear");
      bpShowMessage(
        clearedCount > 1
          ? `ลบ ${clearedCount} แถว/คอลัมน์พร้อมกัน! โบนัส +${gained} คะแนน`
          : `ลบแถว/คอลัมน์! +${gained} คะแนน`,
        true
      );
      bpRenderBoard({ placed: placedKeys, clearing: [...clearingKeys] });
      bpAnimTimer = setTimeout(() => {
        bpBoard = nextBoard;
        bpAnimTimer = null;
        bpAnimating = false;
        bpRenderBoard();
        bpAfterPlacement();
      }, 330);
    } else {
      bpPlaySound("place");
      bpRenderBoard({ placed: placedKeys });
      bpShowMessage(`วางบล็อกสำเร็จ +${gained} คะแนน`, true);
      bpAnimating = false;
      bpAfterPlacement();
    }
    return true;
  }

  function bpEndGame() {
    bpRunning = false;
    bpGameOver = true;
    bpPaused = false;
    bpSelected = null;
    bpCancelDrag();
    bpFinalScoreEl.textContent = bpScore.toLocaleString("th-TH");
    bpFinalHighScoreEl.textContent = bpHighScore.toLocaleString("th-TH");
    bpPauseOverlay.hidden = true;
    bpGameoverOverlay.hidden = false;
    bpPauseBtn.textContent = "หยุดชั่วคราว";
    bpPauseBtn.disabled = true;
    bpPlaySound("over");
    bpPersistHighScore();
    bpRenderTray();
  }

  function bpStartGame() {
    clearTimeout(bpAnimTimer);
    bpAnimTimer = null;
    bpCancelDrag();
    bpBoard = Array.from({ length: BP_SIZE }, () => Array(BP_SIZE).fill(0));
    bpPieces = [null, null, null];
    bpSelected = null;
    bpScore = 0;
    bpRunning = true;
    bpPaused = false;
    bpGameOver = false;
    bpAnimating = false;
    bpPauseOverlay.hidden = true;
    bpGameoverOverlay.hidden = true;
    bpPauseBtn.textContent = "หยุดชั่วคราว";
    bpPauseBtn.disabled = false;
    bpStartScreen.hidden = true;
    bpPlayScreen.hidden = false;
    bpRefillTray();
    bpRenderBoard();
    bpRenderTray();
    bpRenderHud();
    bpShowMessage("เริ่มเกมแล้ว! ลากหรือแตะบล็อกเพื่อวางบนกระดาน");
  }

  function bpTogglePause() {
    if (!bpRunning || bpGameOver) return;
    bpPaused = !bpPaused;
    bpPauseOverlay.hidden = !bpPaused;
    bpPauseBtn.textContent = bpPaused ? "เล่นต่อ" : "หยุดชั่วคราว";
    if (bpPaused) bpCancelDrag();
  }

  function bpBackToStart() {
    clearTimeout(bpAnimTimer);
    bpAnimTimer = null;
    bpCancelDrag();
    bpRunning = false;
    bpPaused = false;
    bpGameOver = false;
    bpAnimating = false;
    bpPauseOverlay.hidden = true;
    bpGameoverOverlay.hidden = true;
    bpPlayScreen.hidden = true;
    bpStartScreen.hidden = false;
    bpRenderHud();
  }

  function bpClearPreview() {
    bpBoardEl.querySelectorAll(".preview-ok, .preview-bad").forEach((cell) => {
      cell.classList.remove("preview-ok", "preview-bad");
    });
  }

  function bpShowPreview(shape, row, col, valid) {
    bpClearPreview();
    if (row === null || col === null) return;
    shape.cells.forEach(([r, c]) => {
      const rr = row + r;
      const cc = col + c;
      if (rr < 0 || cc < 0 || rr >= BP_SIZE || cc >= BP_SIZE) return;
      const cell = bpBoardEl.querySelector(`.bp-cell[data-row="${rr}"][data-col="${cc}"]`);
      if (cell) cell.classList.add(valid ? "preview-ok" : "preview-bad");
    });
  }

  function bpBoardMetrics() {
    const first = bpBoardEl.querySelector(".bp-cell");
    if (!first) return null;
    const firstRect = first.getBoundingClientRect();
    const rightCell = bpBoardEl.querySelector('.bp-cell[data-row="0"][data-col="1"]');
    const downCell = bpBoardEl.querySelector('.bp-cell[data-row="1"][data-col="0"]');
    const rightRect = rightCell?.getBoundingClientRect();
    const downRect = downCell?.getBoundingClientRect();
    const gapX = rightRect ? Math.max(0, rightRect.left - firstRect.right) : 0;
    const gapY = downRect ? Math.max(0, downRect.top - firstRect.bottom) : gapX;
    return {
      left: firstRect.left,
      top: firstRect.top,
      cellW: firstRect.width,
      cellH: firstRect.height,
      strideX: firstRect.width + gapX,
      strideY: firstRect.height + gapY,
    };
  }

  function bpTargetCell(clientX, clientY, shape) {
    const metrics = bpBoardMetrics();
    if (!metrics) return { row: -1, col: -1 };
    const offsetX = ((shape.w - 1) * metrics.strideX) / 2;
    const offsetY = ((shape.h - 1) * metrics.strideY) / 2;
    const col = Math.round(
      (clientX - (metrics.left + metrics.cellW / 2) - offsetX) / metrics.strideX
    );
    const row = Math.round(
      (clientY - (metrics.top + metrics.cellH / 2) - offsetY) / metrics.strideY
    );
    return { row, col };
  }

  function bpCreateGhost(piece, clientX, clientY) {
    const metrics = bpBoardMetrics();
    const ghost = document.createElement("div");
    ghost.className = "bp-drag-ghost";
    const cellSize = Math.max(20, metrics ? metrics.cellW : 30);
    ghost.style.setProperty("--ghost-cell", cellSize + "px");
    ghost.style.gridTemplateColumns = `repeat(${piece.shape.w}, var(--ghost-cell))`;
    const occupied = new Set(piece.shape.cells.map(([r, c]) => r + "," + c));
    for (let r = 0; r < piece.shape.h; r++) {
      for (let c = 0; c < piece.shape.w; c++) {
        const cell = document.createElement("span");
        cell.className = occupied.has(r + "," + c)
          ? "bp-ghost-cell bp-color-" + piece.color
          : "bp-ghost-cell bp-piece-empty";
        ghost.appendChild(cell);
      }
    }
    ghost.style.left = clientX + "px";
    ghost.style.top = clientY + "px";
    document.body.appendChild(ghost);
    return ghost;
  }

  function bpCancelDrag() {
    if (bpDrag?.ghost) bpDrag.ghost.remove();
    bpDrag = null;
    bpClearPreview();
  }

  bpTrayEl.addEventListener("pointerdown", (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    if (!bpRunning || bpPaused || bpGameOver || bpAnimating) return;
    const button = event.target.closest(".bp-piece");
    if (!button) return;
    const index = Number(button.dataset.pieceIndex);
    if (!bpPieces[index]) return;
    bpDrag = {
      index,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
      ghost: null,
      row: -1,
      col: -1,
      valid: false,
      pointerId: event.pointerId,
    };
    if (button.setPointerCapture) {
      try {
        button.setPointerCapture(event.pointerId);
      } catch {}
    }
  });

  document.addEventListener("pointermove", (event) => {
    if (!bpDrag) return;
    if (event.pointerId !== undefined && bpDrag.pointerId !== undefined && event.pointerId !== bpDrag.pointerId) return;
    const dx = event.clientX - bpDrag.startX;
    const dy = event.clientY - bpDrag.startY;
    if (!bpDrag.moved && Math.hypot(dx, dy) < 7) return;
    const piece = bpPieces[bpDrag.index];
    if (!piece) {
      bpCancelDrag();
      return;
    }
    if (!bpDrag.moved) {
      bpDrag.moved = true;
      bpSelected = null;
      bpTrayEl.querySelectorAll(".bp-piece.selected").forEach((el) => el.classList.remove("selected"));
      bpDrag.ghost = bpCreateGhost(piece, event.clientX, event.clientY);
    }
    event.preventDefault();
    bpDrag.ghost.style.left = event.clientX + "px";
    bpDrag.ghost.style.top = event.clientY + "px";
    const target = bpTargetCell(event.clientX, event.clientY, piece.shape);
    bpDrag.row = target.row;
    bpDrag.col = target.col;
    bpDrag.valid = bpCanPlace(piece.shape, target.row, target.col);
    bpShowPreview(piece.shape, target.row, target.col, bpDrag.valid);
  });

  function bpFinishDrag() {
    if (!bpDrag) return;
    const drag = bpDrag;
    if (drag.ghost) drag.ghost.remove();
    bpDrag = null;
    bpClearPreview();
    if (!drag.moved) return;
    bpSuppressClick = true;
    setTimeout(() => {
      bpSuppressClick = false;
    }, 0);
    if (drag.valid) {
      bpPlacePiece(drag.index, drag.row, drag.col);
    } else if (drag.row >= 0 || drag.col >= 0) {
      bpShowMessage("วางบล็อกตรงนี้ไม่ได้");
    }
  }

  document.addEventListener("pointerup", bpFinishDrag);
  document.addEventListener("pointercancel", bpFinishDrag);

  bpTrayEl.addEventListener("click", (event) => {
    if (bpSuppressClick) {
      bpSuppressClick = false;
      return;
    }
    const button = event.target.closest(".bp-piece");
    if (!button) return;
    if (!bpRunning || bpPaused || bpGameOver || bpAnimating) return;
    const index = Number(button.dataset.pieceIndex);
    if (!bpPieces[index]) return;
    bpSelected = bpSelected === index ? null : index;
    bpRenderTray();
    bpShowMessage(bpSelected === null ? "ยกเลิกการเลือกบล็อก" : "เลือกบล็อกแล้ว แตะช่องบนกระดานเพื่อวาง");
  });

  bpBoardEl.addEventListener("click", (event) => {
    const cell = event.target.closest(".bp-cell");
    if (!cell) return;
    if (!bpRunning || bpPaused || bpGameOver || bpAnimating) return;
    if (bpSelected === null) return;
    const row = Number(cell.dataset.row);
    const col = Number(cell.dataset.col);
    const placed = bpPlacePiece(bpSelected, row, col);
    if (!placed) {
      bpBoardEl.classList.remove("shake");
      void bpBoardEl.offsetWidth;
      bpBoardEl.classList.add("shake");
      bpShowMessage("วางบล็อกตรงนี้ไม่ได้ ลองเลือกตำแหน่งอื่นนะ");
    }
  });

  document.querySelectorAll("[data-bp-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      const mode = button.dataset.bpMode;
      if (!BP_MODES[mode]) return;
      bpMode = mode;
      document.querySelectorAll("[data-bp-mode]").forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
    });
  });

  document.getElementById("bp-play-now").addEventListener("click", () => {
    bpEnsureAudio();
    bpStartGame();
  });

  document.getElementById("bp-new-game").addEventListener("click", () => {
    bpEnsureAudio();
    bpStartGame();
  });

  bpPauseBtn.addEventListener("click", bpTogglePause);
  document.getElementById("bp-resume").addEventListener("click", bpTogglePause);

  bpSoundBtn.addEventListener("click", () => {
    bpSoundOn = !bpSoundOn;
    bpSoundBtn.setAttribute("aria-pressed", bpSoundOn ? "true" : "false");
    bpSoundBtn.textContent = bpSoundOn ? "🔊 เสียงเปิด" : "🔇 เสียงปิด";
    if (bpSoundOn) {
      bpEnsureAudio();
      bpPlaySound("place");
    }
  });

  document.getElementById("bp-play-again").addEventListener("click", () => {
    bpEnsureAudio();
    bpStartGame();
  });

  document.getElementById("bp-back-start").addEventListener("click", bpBackToStart);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && bpRunning && !bpPaused && !bpGameOver) bpTogglePause();
  });

  async function bpLoadHighScore() {
    try {
      const result = await api("/api/block-puzzle-highscore");
      bpHighScore = Number(result?.high_score) || 0;
    } catch {
      bpHighScore = 0;
    }
    bpRenderHud();
  }

  bpRenderBoard();
  bpRenderTray();
  bpRenderHud();
  bpLoadHighScore();
}

// ---------- หน้าเกม Dreamy Garden ----------

if (document.getElementById("garden-game")) {
  const DG_SIZE = 8;
  const DG_ZONE_LEVELS = [1, 5, 12, 25];
  const DG_ZONE_NAMES = ["โซนดอกไม้", "โซนตะวันออก", "โซนใต้", "โซนลับ"];
  const DG_MAX_LEVEL = 100;
  const DG_PALETTE = [
    "#ff9ec4", "#ffd166", "#9bdcff", "#b8f0c0", "#c8b6ff", "#ffb3d1",
    "#ffd6a5", "#a0e7e5", "#f6a6ff", "#ffe66d", "#8fd9c8", "#d7b6ff",
    "#ffb0c8", "#a8d8ff",
  ];
  const DG_COMMON_ENTRIES = [
    ["daisy", "เดซี่"], ["sunflower", "ทานตะวัน"], ["cosmos", "คอสมอส"], ["zinnia", "ดอกบานชื่น"],
    ["basicTree", "ต้นไม้พื้นฐาน", "tree"], ["marigold", "ดาวเรือง"], ["pansy", "แพนซี"], ["forgetMeNot", "ฟอร์เก็ตมีน็อต"],
    ["clover", "โคลเวอร์"], ["grassTuft", "ต้นหญ้า"], ["fern", "เฟิร์น"], ["mint", "ต้นมิ้นต์"],
    ["basil", "โหระพา"], ["alyssum", "อะลิสซัม"], ["petunia", "พิทูเนีย"], ["poppy", "ป๊อปปี้"],
    ["buttercup", "บัตเตอร์คัพ"], ["dandelion", "แดนดิไลออน"], ["morningGlory", "มอร์นิ่งกลอรี่"], ["verbena", "เวอร์บีน่า"],
    ["babyBreath", "ยิบโซฟีล่า"], ["statice", "สแตติส"], ["chamomile", "คาโมมายล์"], ["smallShrub", "ไม้พุ่มเล็ก", "shrub"],
    ["appleTree", "ต้นแอปเปิ้ล", "tree"],
  ];
  const DG_RARE_ENTRIES = [
    ["rose", "กุหลาบ"], ["tulip", "ทิวลิป"], ["lavender", "ลาเวนเดอร์"], ["peony", "พีโอนี"],
    ["hydrangea", "ไฮเดรนเยีย"], ["lily", "ลิลลี่"], ["carnation", "คาร์เนชั่น"], ["hibiscus", "ชบา"],
    ["lotus", "บัว"], ["sakura", "ซากุระ"], ["orchid", "กล้วยไม้"], ["magnolia", "แมกโนเลีย"],
    ["camellia", "คามิลเลีย"], ["wisteria", "วิสทีเรีย"], ["gerbera", "เจอร์เบร่า"], ["anemone", "อนีโมนี"],
    ["ranunculus", "รานันคูลัส"], ["freesia", "ฟรีเซีย"], ["sweetPea", "สวีทพี"], ["mapleTree", "ต้นเมเปิล", "tree"],
    ["peachTree", "ต้นท้อ", "tree"], ["willowTree", "ต้นหลิว", "tree"], ["sakuraTree", "ต้นซากุระ", "tree"],
  ];
  const DG_FANTASY_ENTRIES = [
    ["crystalRose", "Crystal Rose"], ["moonlightFlower", "Moonlight Flower"], ["rainbowTulip", "Rainbow Tulip"],
    ["starFlower", "Star Flower"], ["galaxyTree", "Galaxy Tree", "tree"], ["fireLily", "Fire Lily"],
    ["iceLotus", "Ice Lotus"], ["dreamOrchid", "Dream Orchid"], ["auroraBloom", "Aurora Bloom"],
    ["cloudCotton", "Cloud Cotton"], ["sunGem", "Sun Gem"], ["nightJasmine", "Night Jasmine"],
    ["emeraldVine", "Emerald Vine"], ["sapphireBell", "Sapphire Bell"], ["fairyBell", "Fairy Bell"],
    ["phoenixFlower", "Phoenix Flower"], ["dragonOrchid", "Dragon Orchid"], ["spiritLotus", "Spirit Lotus"],
    ["celestialTree", "Celestial Tree", "tree"], ["wishingFlower", "Wishing Flower"],
    ["rainbowTree", "Rainbow Tree", "tree"],
  ];
  const DG_DECOR_BASES = [
    ["cottage", "บ้านหลังเล็ก", "🏠"], ["pavilion", "ศาลา", "⛱️"], ["fountain", "น้ำพุ", "⛲"],
    ["pond", "สระน้ำ", "💧"], ["bridge", "สะพาน", "🌉"], ["swing", "ชิงช้า", "🛝"],
    ["bench", "ม้านั่ง", "🪑"], ["lamp", "โคมไฟ", "🏮"], ["fence", "รั้ว", "🚧"],
    ["stonePath", "ทางเดินหิน", "🧱"], ["statue", "รูปปั้น", "🗿"], ["well", "บ่อน้ำ", "🪣"],
    ["rabbitHouse", "บ้านกระต่าย", "🐰"], ["birdHouse", "บ้านนก", "🐦"], ["fairyLamp", "โคมแฟนตาซี", "🧚"],
    ["crystalTree", "ต้นคริสตัล", "💎"], ["magicGate", "ประตูเวทมนตร์", "⛩️"], ["cloudSeat", "ม้านั่งเมฆ", "☁️"],
    ["flowerArch", "ซุ้มดอกไม้", "🌸"], ["picnicTable", "โต๊ะปิกนิก", "🧺"],
  ];
  const DG_DECOR_COLORS = [
    ["pink", "ชมพู", "#ff9ec4"],
    ["mint", "มิ้นต์", "#8fe0bb"],
    ["sky", "ฟ้า", "#9bd9ff"],
  ];
  const DG_LEGACY_DECOR = [
    { id: "fountain", name: "น้ำพุ", icon: "⛲", color: "#9bd9ff", level: 1, cost: 30, desc: "น้ำพุกลางสวน" },
    { id: "bench", name: "ม้านั่งไม้", icon: "🪑", color: "#e8c09a", level: 1, cost: 18, desc: "มุมนั่งพัก" },
    { id: "mushroom", name: "เห็ดน่ารัก", icon: "🍄", color: "#ff9ec4", level: 1, cost: 20, desc: "ของประดับจิ๋ว" },
    { id: "lantern", name: "โคมไฟสวน", icon: "🏮", color: "#ffd166", level: 2, cost: 25, desc: "แสงอบอุ่นยามค่ำ" },
    { id: "teddy", name: "ตุ๊กตาหมี", icon: "🧸", color: "#e8c09a", level: 2, cost: 28, desc: "เพื่อนในสวน" },
    { id: "moon", name: "จันทรา", icon: "🌙", color: "#c8b6ff", level: 3, cost: 35, desc: "พระจันทร์ประดับสวน" },
    { id: "arch", name: "ซุ้มประตูสวน", icon: "⛩️", color: "#ff9ec4", level: 4, cost: 45, desc: "ทางเข้าสวนสวย ๆ" },
    { id: "carousel", name: "ม้าหมุน", icon: "🎠", color: "#b8f0c0", level: 6, cost: 60, desc: "ของเล่นชิ้นโปรด" },
  ];
  const DG_TOOLS = [
    { id: "hoe", name: "จอบขุดดิน", icon: "⛏️", cost: 0, level: 1, desc: "เครื่องมือเริ่มต้นสำหรับขุดดิน" },
    { id: "wateringCan", name: "บัวรดน้ำ", icon: "💧", cost: 0, level: 1, desc: "เครื่องมือเริ่มต้นสำหรับรดน้ำ" },
    { id: "silverHoe", name: "จอบเงิน", icon: "🥈", cost: 90, level: 3, desc: "ขุดดินได้ EXP เพิ่ม +2" },
    { id: "bigBasket", name: "ตะกร้าใหญ่", icon: "🧺", cost: 110, level: 5, desc: "เก็บเกี่ยวได้ EXP เพิ่ม +3" },
    { id: "goldenCan", name: "บัวรดน้ำทอง", icon: "🏺", cost: 140, level: 6, desc: "รดน้ำแล้วโตเร็วขึ้น +0.1" },
    { id: "magicGlove", name: "ถุงมือวิเศษ", icon: "🧤", cost: 180, level: 8, desc: "ขายดอกไม้ได้เหรียญเพิ่ม 20%" },
    { id: "starWand", name: "ไม้เท้าดาว", icon: "🪄", cost: 250, level: 10, desc: "มีโอกาสค้นพบของลับมากขึ้น +15%" },
    { id: "fairyCompass", name: "เข็มทิศนางฟ้า", icon: "🧭", cost: 220, level: 12, desc: "ภารกิจประจำวันได้ EXP เพิ่ม +5" },
    { id: "luckyClover", name: "โคลเวอร์นำโชค", icon: "🍀", cost: 450, level: 20, desc: "มีโอกาส 15% เก็บเกี่ยวได้ผลผลิตเพิ่ม 1 ชิ้น" },
    { id: "crystalHoe", name: "จอบคริสตัล", icon: "⛏️", cost: 700, level: 32, desc: "ขุดดินได้ EXP เพิ่ม +7" },
    { id: "rainbowCan", name: "บัวรดน้ำสายรุ้ง", icon: "🌈", cost: 950, level: 45, desc: "รดน้ำได้บ่อยขึ้น และโตเร็วขึ้น +0.1" },
    { id: "goldenSickle", name: "เคียวทอง", icon: "🌾", cost: 1300, level: 60, desc: "เก็บเกี่ยวได้ EXP เพิ่ม +10" },
    { id: "fairyGreenhouse", name: "เรือนแก้วนางฟ้า", icon: "🏡", cost: 2000, level: 80, desc: "ต้นไม้ทุกต้นในสวนโตเร็วขึ้น 25%" },
  ];
  const DG_GARDEN_THEMES = [
    { id: "pastel", name: "สวนพาสเทล", icon: "☀️", cost: 0, level: 1 },
    { id: "sakura", name: "สวนซากุระ", icon: "🌸", cost: 35, level: 2 },
    { id: "starry", name: "สวนดวงดาว", icon: "🌙", cost: 55, level: 3 },
    { id: "ocean", name: "สวนริมทะเล", icon: "🌊", cost: 80, level: 5 },
    { id: "moon", name: "สวนแสงจันทร์", icon: "✨", cost: 110, level: 7 },
    { id: "candy", name: "สวนลูกกวาด", icon: "🍭", cost: 220, level: 18 },
    { id: "aurora", name: "สวนแสงเหนือ", icon: "🌌", cost: 420, level: 32 },
    { id: "crystal", name: "สวนคริสตัล", icon: "💎", cost: 700, level: 50 },
    { id: "cloud", name: "สวนบนเมฆ", icon: "☁️", cost: 1000, level: 68 },
    { id: "rainbow", name: "สวนสายรุ้ง", icon: "🌈", cost: 1500, level: 85 },
  ];
  const DG_MISSION_DEFS = [
    { id: "dig", title: "ขุดดิน 3 ช่อง", target: 3, coins: 30, xp: 20 },
    { id: "plant", title: "ปลูกดอกไม้ 5 ต้น", target: 5, coins: 35, xp: 20 },
    { id: "water", title: "รดน้ำต้นไม้ 5 ครั้ง", target: 5, coins: 30, xp: 20 },
    { id: "harvest", title: "เก็บเกี่ยวดอกไม้ 3 ต้น", target: 3, coins: 40, xp: 25 },
    { id: "buyDecor", title: "ซื้อของตกแต่ง 1 ชิ้น", target: 1, coins: 45, xp: 25 },
  ];
  const DG_BUTTERFLY_TYPES = [
    { id: "blue", name: "ผีเสื้อฟ้า", hue: 0 },
    { id: "pink", name: "ผีเสื้อชมพู", hue: 300 },
    { id: "yellow", name: "ผีเสื้อเหลือง", hue: 80 },
    { id: "purple", name: "ผีเสื้อม่วง", hue: 240 },
    { id: "mint", name: "ผีเสื้อมรกต", hue: 130 },
  ];

  function dgBuildPlants() {
    const out = [];
    const add = (entries, tier) => {
      entries.forEach((entry, i) => {
        const index = out.length;
        const [id, name, type = "flower"] = entry;
        let level;
        let growSeconds;
        let sellPrice;
        let xp;
        let cost;
        if (tier === "common") {
          level = 1;
          growSeconds = 8 + i * 2;
          sellPrice = 8 + i;
          xp = 4 + i;
          cost = 0;
        } else if (tier === "rare") {
          level = 2 + Math.floor(i / 2);
          growSeconds = 32 + i * 5;
          sellPrice = 35 + i * 3;
          xp = 28 + i * 2;
          cost = 30 + i * 5;
        } else {
          level = 10 + i * 4;
          growSeconds = 70 + i * 12;
          sellPrice = 110 + i * 8;
          xp = 60 + i * 4;
          cost = 160 + i * 10;
        }
        const shop = type === "tree" ? "tree" : tier === "fantasy" ? "special" : "seed";
        out.push({
          id, name, type, tier, shop, level, growSeconds, sellPrice, xp, cost,
          petals: 5 + (index % 7),
          shape: index % 5,
          colorA: DG_PALETTE[(index * 3 + 1) % DG_PALETTE.length],
          colorB: DG_PALETTE[(index * 5 + 4) % DG_PALETTE.length],
          leaf: ["#7ccf8a", "#6bbf95", "#8fd6a0", "#5fb38b"][index % 4],
          center: ["#ffe066", "#ffd166", "#fff2b0", "#ffb86b"][index % 4],
          glow: tier === "fantasy",
        });
      });
    };
    add(DG_COMMON_ENTRIES, "common");
    add(DG_RARE_ENTRIES, "rare");
    add(DG_FANTASY_ENTRIES, "fantasy");
    return out;
  }

  function dgBuildDecor() {
    const out = DG_LEGACY_DECOR.map((item) => ({ ...item, legacy: true }));
    DG_DECOR_BASES.forEach(([baseId, baseName, icon], baseIndex) => {
      DG_DECOR_COLORS.forEach(([colorId, colorName, color], colorIndex) => {
        out.push({
          id: baseId + "_" + colorId,
          name: baseName + "สี" + colorName,
          icon,
          color,
          level: Math.min(96, 1 + baseIndex * 4 + colorIndex * 2),
          cost: 18 + baseIndex * 10 + colorIndex * 4,
          desc: baseName + "สำหรับตกแต่งสวน",
        });
      });
    });
    return out;
  }

  const DG_PLANTS = dgBuildPlants();
  const DG_PLANT_BY_ID = new Map(DG_PLANTS.map((plant) => [plant.id, plant]));
  const DG_DECORS = dgBuildDecor();
  const DG_DECOR_BY_ID = new Map(DG_DECORS.map((item) => [item.id, item]));
  const DG_TOOL_BY_ID = new Map(DG_TOOLS.map((item) => [item.id, item]));
  const DG_GARDEN_BY_ID = new Map(DG_GARDEN_THEMES.map((item) => [item.id, item]));
  const DG_STARTER_SEEDS = { daisy: 3, sunflower: 3, cosmos: 2, zinnia: 2 };
  const DG_OLD_FLOWER_TILES = [9, 10, 11, 17, 18, 19];
  const dgRoot = document.getElementById("garden-game");
  const dgGrid = document.getElementById("dg-grid");

  let dgState = dgDefaultState();
  let dgSelectedSeed = null;
  let dgSelectedPlacedUid = null;
  let dgPendingDecorId = null;
  let dgMovingDecorUid = null;
  let dgShopTab = "seed";
  let dgFriends = { friends: [], incoming: [], sent: [] };
  let dgSearchResults = [];
  let dgVisitData = null;
  let dgVisitId = null;
  let dgVisitMessageText = "";
  let dgDigAnimTile = null;
  let dgDigTimer = null;
  let dgSaveTimer = null;
  let dgSaveInFlight = null;
  let dgSaveQueued = false;
  let dgSaveDirty = false;
  let dgDiscoveryTimer = null;
  let dgLevelUpTimer = null;

  function dgEsc(value) {
    return String(value ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  function dgTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function dgFreshDaily() {
    return {
      date: dgTodayKey(),
      progress: { dig: 0, plant: 0, water: 0, harvest: 0, buyDecor: 0 },
      claimed: {},
    };
  }

  function dgDefaultState() {
    return {
      level: 1,
      xp: 0,
      coins: 120,
      seeds: { ...DG_STARTER_SEEDS },
      harvested: {},
      gardenTiles: { pastel: {} },
      unlockedGardens: ["pastel"],
      currentGarden: "pastel",
      tools: ["hoe", "wateringCan"],
      decorOwned: {},
      placedDecor: [],
      butterflies: {},
      gardenName: "สวนแห่งความฝัน",
      tutorialSeen: false,
      missions: dgFreshDaily(),
      discoveries: 0,
    };
  }

  function dgCleanCounts(raw, validIds) {
    const out = {};
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
    Object.keys(raw).forEach((id) => {
      if (!validIds.has(id)) return;
      const count = Math.max(0, Math.floor(Number(raw[id]) || 0));
      if (count > 0) out[id] = count;
    });
    return out;
  }

  function dgNormalizeTile(rawTile) {
    if (!rawTile || typeof rawTile !== "object") return null;
    const tile = { dug: Boolean(rawTile.dug), plant: null };
    if (rawTile.plant && DG_PLANT_BY_ID.has(rawTile.plant.kind)) {
      tile.dug = true;
      tile.plant = {
        kind: rawTile.plant.kind,
        plantedAt: Number.isFinite(Number(rawTile.plant.plantedAt)) ? Number(rawTile.plant.plantedAt) : Date.now(),
        boost: Number.isFinite(Number(rawTile.plant.boost)) ? Math.max(0, Math.min(0.8, Number(rawTile.plant.boost))) : 0,
        lastWatered: Number.isFinite(Number(rawTile.plant.lastWatered)) ? Number(rawTile.plant.lastWatered) : 0,
      };
    }
    return tile;
  }

  function dgNormalizeState(raw) {
    const base = dgDefaultState();
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return base;
    base.level = Number.isFinite(Number(raw.level)) ? Math.max(1, Math.min(DG_MAX_LEVEL, Math.floor(Number(raw.level)))) : 1;
    base.xp = Number.isFinite(Number(raw.xp)) ? Math.max(0, Math.floor(Number(raw.xp))) : 0;
    const coins = Number(raw.coins ?? raw.stars);
    base.coins = Number.isFinite(coins) ? Math.max(0, Math.floor(coins)) : base.coins;
    const plantIds = new Set(DG_PLANTS.map((p) => p.id));
    base.seeds = raw.seeds && typeof raw.seeds === "object" ? dgCleanCounts(raw.seeds, plantIds) : { ...DG_STARTER_SEEDS };
    base.harvested = dgCleanCounts(raw.harvested, plantIds);
    const validGardens = new Set(DG_GARDEN_THEMES.map((g) => g.id));
    const unlocked = Array.isArray(raw.unlockedGardens) ? raw.unlockedGardens.filter((id) => validGardens.has(id)) : [];
    base.unlockedGardens = Array.from(new Set(["pastel", ...unlocked]));
    base.currentGarden = base.unlockedGardens.includes(raw.currentGarden) ? raw.currentGarden : "pastel";
    base.tools = Array.isArray(raw.tools)
      ? Array.from(new Set(raw.tools.filter((id) => DG_TOOL_BY_ID.has(id))))
      : ["hoe", "wateringCan"];
    if (!base.tools.includes("hoe")) base.tools.push("hoe");
    if (!base.tools.includes("wateringCan")) base.tools.push("wateringCan");
    const decorIds = new Set(DG_DECORS.map((d) => d.id));
    if (raw.decorOwned && typeof raw.decorOwned === "object" && !Array.isArray(raw.decorOwned)) {
      base.decorOwned = dgCleanCounts(raw.decorOwned, decorIds);
    } else if (Array.isArray(raw.decor)) {
      raw.decor.forEach((id) => {
        if (decorIds.has(id)) base.decorOwned[id] = (base.decorOwned[id] || 0) + 1;
      });
    }
    const usedSlots = new Set();
    const usedUids = new Set();
    if (Array.isArray(raw.placedDecor)) {
      raw.placedDecor.forEach((entry, idx) => {
        if (!entry || !decorIds.has(entry.id)) return;
        const tile = Number(entry.tile);
        if (!Number.isInteger(tile) || tile < 0 || tile >= DG_SIZE * DG_SIZE) return;
        const gardenId =
          validGardens.has(entry.gardenId) && base.unlockedGardens.includes(entry.gardenId)
            ? entry.gardenId
            : base.currentGarden;
        const slotKey = gardenId + ":" + tile;
        if (usedSlots.has(slotKey)) return;
        let uid = typeof entry.uid === "string" && entry.uid ? entry.uid : "decor-" + idx + "-" + Date.now();
        if (usedUids.has(uid)) uid = uid + "-" + idx;
        usedSlots.add(slotKey);
        usedUids.add(uid);
        base.placedDecor.push({ uid, id: entry.id, tile, gardenId });
      });
    }
    base.gardenTiles = {};
    base.unlockedGardens.forEach((gardenId) => {
      const tiles = {};
      const rawMap = raw.gardenTiles && typeof raw.gardenTiles === "object" ? raw.gardenTiles[gardenId] : null;
      if (rawMap && typeof rawMap === "object") {
        Object.keys(rawMap).forEach((key) => {
          const tileIndex = Number(key);
          if (!Number.isInteger(tileIndex) || tileIndex < 0 || tileIndex >= DG_SIZE * DG_SIZE) return;
          const normalized = dgNormalizeTile(rawMap[key]);
          if (normalized) tiles[tileIndex] = normalized;
        });
      } else if (Array.isArray(raw.gardenFlowers?.[gardenId])) {
        raw.gardenFlowers[gardenId].forEach((flower, idx) => {
          if (!flower || !DG_PLANT_BY_ID.has(flower.kind)) return;
          const tileIndex = DG_OLD_FLOWER_TILES[Number.isInteger(Number(flower.slot)) ? Number(flower.slot) : idx];
          if (!Number.isInteger(tileIndex)) return;
          tiles[tileIndex] = {
            dug: true,
            plant: {
              kind: flower.kind,
              plantedAt: Number.isFinite(Number(flower.plantedAt)) ? Number(flower.plantedAt) : Date.now(),
              boost: Number.isFinite(Number(flower.boost)) ? Math.max(0, Math.min(0.8, Number(flower.boost))) : 0,
              lastWatered: Number.isFinite(Number(flower.lastWatered)) ? Number(flower.lastWatered) : 0,
            },
          };
        });
      }
      base.gardenTiles[gardenId] = tiles;
    });
    if (raw.butterflies && typeof raw.butterflies === "object" && !Array.isArray(raw.butterflies)) {
      Object.keys(raw.butterflies).forEach((id) => {
        const count = Math.max(0, Math.floor(Number(raw.butterflies[id]) || 0));
        if (count > 0 && DG_BUTTERFLY_TYPES.some((b) => b.id === id)) base.butterflies[id] = count;
      });
    }
    base.gardenName = typeof raw.gardenName === "string" && raw.gardenName.trim() ? raw.gardenName.trim().slice(0, 40) : base.gardenName;
    base.tutorialSeen = Boolean(raw.tutorialSeen);
    base.discoveries = Number.isFinite(Number(raw.discoveries)) ? Math.max(0, Math.floor(Number(raw.discoveries))) : 0;
    if (raw.missions && typeof raw.missions === "object" && raw.missions.date === dgTodayKey()) {
      const daily = dgFreshDaily();
      Object.keys(daily.progress).forEach((key) => {
        daily.progress[key] = Math.max(0, Math.floor(Number(raw.missions.progress?.[key]) || 0));
        daily.claimed[key] = Boolean(raw.missions.claimed?.[key]);
      });
      base.missions = daily;
    }
    return base;
  }

  function dgEnsureDaily() {
    if (!dgState.missions || dgState.missions.date !== dgTodayKey()) {
      dgState.missions = dgFreshDaily();
      dgSaveState();
    }
  }

  function dgCurrentTiles() {
    const gardenId = dgState.currentGarden;
    if (!dgState.gardenTiles[gardenId]) dgState.gardenTiles[gardenId] = {};
    return dgState.gardenTiles[gardenId];
  }

  function dgCurrentPlacedDecor() {
    const gardenId = dgState.currentGarden;
    return dgState.placedDecor.filter((entry) => (entry.gardenId || gardenId) === gardenId);
  }

  function dgTileZone(tileIndex) {
    const row = Math.floor(tileIndex / DG_SIZE);
    const col = tileIndex % DG_SIZE;
    if (row < 4 && col < 4) return 0;
    if (row < 4 && col >= 4) return 1;
    if (row >= 4 && col < 4) return 2;
    return 3;
  }

  function dgTileUnlocked(tileIndex) {
    return dgState.level >= DG_ZONE_LEVELS[dgTileZone(tileIndex)];
  }

  function dgHasTool(id) {
    return dgState.tools.includes(id);
  }

  function dgXpNeeded(level) {
    return 60 + (level - 1) * 30;
  }

  function dgShowMessage(text, success = false) {
    const box = document.getElementById("dg-message");
    if (!box) return;
    box.textContent = text;
    box.className = "dg-message" + (success ? " success" : "");
  }

  function dgHint(text) {
    const box = document.getElementById("dg-hint");
    if (box) box.textContent = text;
  }

  function dgFlushSave(keepalive = false) {
    clearTimeout(dgSaveTimer);
    dgSaveTimer = null;
    if (!dgSaveDirty) return dgSaveInFlight || Promise.resolve();
    if (dgSaveInFlight) {
      dgSaveQueued = true;
      return dgSaveInFlight;
    }
    dgSaveDirty = false;
    const task = api("/api/garden-state", {
      method: "PUT",
      body: { state: dgState },
      keepalive: Boolean(keepalive),
    })
      .catch((error) => {
        dgSaveDirty = true;
        dgShowMessage(error.message || "บันทึกสวนไม่สำเร็จ");
      })
      .finally(() => {
        if (dgSaveInFlight === task) dgSaveInFlight = null;
        if (dgSaveQueued || dgSaveDirty) {
          dgSaveQueued = false;
          if (!dgSaveTimer) dgSaveTimer = setTimeout(() => dgFlushSave(), 80);
        }
      });
    dgSaveInFlight = task;
    return task;
  }

  function dgSaveState() {
    dgSaveDirty = true;
    clearTimeout(dgSaveTimer);
    dgSaveTimer = setTimeout(() => dgFlushSave(), 160);
  }

  function dgFlushSaveOnLeave() {
    if (!dgSaveDirty) return;
    clearTimeout(dgSaveTimer);
    dgSaveTimer = null;
    dgSaveDirty = false;
    try {
      fetch("/api/garden-state", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ state: dgState }),
        cache: "no-store",
        keepalive: true,
      }).catch(() => {});
    } catch {
      dgSaveDirty = true;
    }
  }

  function dgLevelReward(level) {
    const base = 10 + level * 2;
    return level % 10 === 0 ? base + 100 : base;
  }

  function dgUnlocksAtLevel(level) {
    const unlocks = [];
    DG_PLANTS.filter((p) => p.level === level).forEach((p) => unlocks.push(p.name));
    DG_DECORS.filter((d) => d.level === level).forEach((d) => unlocks.push(d.name));
    DG_TOOLS.filter((t) => t.level === level && t.cost > 0).forEach((t) => unlocks.push(t.name));
    const zoneIdx = DG_ZONE_LEVELS.indexOf(level);
    if (zoneIdx >= 0) unlocks.push(DG_ZONE_NAMES[zoneIdx]);
    DG_GARDEN_THEMES.filter((g) => g.level === level && g.cost > 0).forEach((g) => unlocks.push(g.name));
    return unlocks;
  }

  function dgShowLevelUp(level, gainedCoins) {
    const toast = document.getElementById("dg-levelup-toast");
    if (!toast) return;
    const unlocks = dgUnlocksAtLevel(level);
    document.getElementById("dg-levelup-title").textContent = `🎉 เลเวลอัปเป็น Lv.${level}!`;
    const rewardText = `รับรางวัล +${gainedCoins} เหรียญ`;
    if (unlocks.length) {
      const shown = unlocks.slice(0, 5).join(", ");
      const more = unlocks.length > 5 ? ` และอีก ${unlocks.length - 5} รายการ` : "";
      document.getElementById("dg-levelup-text").textContent = `${rewardText} · ปลดล็อก: ${shown}${more}`;
    } else {
      document.getElementById("dg-levelup-text").textContent = rewardText;
    }
    toast.hidden = false;
    clearTimeout(dgLevelUpTimer);
    dgLevelUpTimer = setTimeout(() => {
      toast.hidden = true;
    }, 8000);
  }

  function dgAddXp(amount) {
    if (dgState.level >= DG_MAX_LEVEL) {
      dgState.xp = 0;
      return 0;
    }
    dgState.xp += amount;
    let leveled = 0;
    let gainedCoins = 0;
    while (dgState.level < DG_MAX_LEVEL && dgState.xp >= dgXpNeeded(dgState.level)) {
      dgState.xp -= dgXpNeeded(dgState.level);
      dgState.level += 1;
      const reward = dgLevelReward(dgState.level);
      dgState.coins += reward;
      gainedCoins += reward;
      leveled += 1;
    }
    if (dgState.level >= DG_MAX_LEVEL) dgState.xp = 0;
    if (leveled > 0) {
      dgShowMessage(`เลเวลอัปเป็น Lv.${dgState.level}! รับรางวัล +${gainedCoins} เหรียญ และปลดล็อกของใหม่`, true);
      dgShowLevelUp(dgState.level, gainedCoins);
    }
    return leveled;
  }

  function dgPlantProgress(plant) {
    const def = DG_PLANT_BY_ID.get(plant.kind);
    if (!def) return 1;
    const speed = dgHasTool("fairyGreenhouse") ? 1.25 : 1;
    const elapsed = (Date.now() - plant.plantedAt) * speed;
    return Math.max(0, Math.min(1, elapsed / (def.growSeconds * 1000) + (plant.boost || 0)));
  }

  function dgPlantSvg(plant) {
    const c1 = plant.colorA;
    const c2 = plant.colorB;
    const leaf = plant.leaf;
    const center = plant.center;
    const glow = plant.glow
      ? `<circle cx="30" cy="26" r="24" fill="${c1}" opacity="0.2"/><circle cx="30" cy="26" r="17" fill="${c2}" opacity="0.18"/>`
      : "";
    if (plant.id === "crystalRose") {
      return `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
        <circle cx="30" cy="24" r="23" fill="#ffd6f2" opacity="0.3"/>
        <path d="M30 56 Q27 44 30 30" fill="none" stroke="${leaf}" stroke-width="3.2" stroke-linecap="round"/>
        <ellipse cx="21" cy="44" rx="7" ry="3.4" fill="${leaf}" transform="rotate(-28 21 44)"/>
        <ellipse cx="39" cy="47" rx="7" ry="3.2" fill="${leaf}" transform="rotate(25 39 47)"/>
        <polygon points="30,6 41,17 37,31 23,31 19,17" fill="${c1}" stroke="#ffffff" stroke-width="1.4"/>
        <polygon points="30,6 30,31 23,31 19,17" fill="${c2}" opacity="0.82"/>
        <polygon points="30,6 41,17 37,31 30,31" fill="#ffffff" opacity="0.35"/>
        <polygon points="30,12 36,18 34,27 26,27 24,18" fill="#ffffff" opacity="0.28"/>
        <circle cx="30" cy="20" r="3.4" fill="#ffffff" opacity="0.85"/>
      </svg>`;
    }
    if (plant.id === "moonlightFlower") {
      return `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
        <circle cx="30" cy="24" r="24" fill="#cfe4ff" opacity="0.32"/>
        <path d="M30 56 Q28 43 30 31" fill="none" stroke="${leaf}" stroke-width="3.2" stroke-linecap="round"/>
        <ellipse cx="21" cy="45" rx="7" ry="3.4" fill="${leaf}" transform="rotate(-28 21 45)"/>
        <ellipse cx="39" cy="48" rx="7" ry="3.2" fill="${leaf}" transform="rotate(25 39 48)"/>
        <circle cx="30" cy="22" r="13" fill="${c1}" opacity="0.45"/>
        <path d="M36 9 A13 13 0 1 0 44 31 A10 10 0 1 1 36 9 Z" fill="#fff5b8" stroke="#ffffff" stroke-width="1"/>
        <path d="M18 13 L20 18 L25 20 L20 22 L18 27 L16 22 L11 20 L16 18 Z" fill="#ffffff" opacity="0.9"/>
        <circle cx="42" cy="13" r="1.8" fill="#ffffff"/>
      </svg>`;
    }
    if (plant.id === "rainbowTulip") {
      return `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
        <circle cx="30" cy="24" r="23" fill="#ffe6f4" opacity="0.35"/>
        <path d="M30 56 Q28 45 30 33" fill="none" stroke="${leaf}" stroke-width="3.4" stroke-linecap="round"/>
        <ellipse cx="20" cy="45" rx="8" ry="3.6" fill="${leaf}" transform="rotate(-30 20 45)"/>
        <ellipse cx="40" cy="47" rx="8" ry="3.4" fill="${leaf}" transform="rotate(28 40 47)"/>
        <path d="M18 31 Q17 15 30 12 Q43 15 42 31 Q30 38 18 31 Z" fill="${c1}"/>
        <path d="M24 31 Q23 16 30 12 Q37 16 36 31 Q30 35 24 31 Z" fill="#ffb3d1"/>
        <path d="M30 31 Q29 16 30 12 Q31 16 30 31 Z" fill="#ffd166" opacity="0.95"/>
        <path d="M18 31 Q20 24 23 22 M42 31 Q40 23 37 21" fill="none" stroke="#ffffff" stroke-width="1.4" opacity="0.7"/>
        <circle cx="21" cy="22" r="1.6" fill="#9bdcff"/>
        <circle cx="39" cy="22" r="1.6" fill="#c8b6ff"/>
      </svg>`;
    }
    if (plant.id === "starFlower") {
      const pts = [];
      for (let i = 0; i < 12; i++) {
        const angle = (Math.PI * 2 * i) / 12 - Math.PI / 2;
        const radius = i % 2 === 0 ? 16 : 7.5;
        pts.push(`${(30 + Math.cos(angle) * radius).toFixed(1)},${(23 + Math.sin(angle) * radius).toFixed(1)}`);
      }
      return `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
        <circle cx="30" cy="23" r="25" fill="#fff0b8" opacity="0.3"/>
        <path d="M30 56 Q27 44 30 33" fill="none" stroke="${leaf}" stroke-width="3.2" stroke-linecap="round"/>
        <ellipse cx="21" cy="45" rx="7" ry="3.4" fill="${leaf}" transform="rotate(-28 21 45)"/>
        <ellipse cx="39" cy="48" rx="7" ry="3.2" fill="${leaf}" transform="rotate(25 39 48)"/>
        <polygon points="${pts.join(" ")}" fill="${c1}" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/>
        <circle cx="30" cy="23" r="6" fill="${c2}"/>
        <circle cx="30" cy="23" r="3" fill="${center}"/>
        <circle cx="28" cy="21" r="1.2" fill="#ffffff" opacity="0.8"/>
      </svg>`;
    }
    if (plant.id === "galaxyTree") {
      return `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
        <circle cx="30" cy="24" r="25" fill="#7c5cff" opacity="0.28"/>
        <rect x="27" y="34" width="6" height="21" rx="3" fill="#6c5b8f"/>
        <circle cx="30" cy="24" r="17" fill="#3f3a7a"/>
        <circle cx="23" cy="21" r="8" fill="#6c63d8" opacity="0.85"/>
        <circle cx="37" cy="27" r="8" fill="#b06ad8" opacity="0.8"/>
        <path d="M23 26 Q30 12 39 22 Q32 34 22 29" fill="none" stroke="#9fe4ff" stroke-width="2" opacity="0.8"/>
        <circle cx="20" cy="14" r="1.7" fill="#fff5b8"/>
        <circle cx="42" cy="13" r="1.9" fill="#ffffff"/>
        <circle cx="37" cy="36" r="1.5" fill="#fff5b8"/>
        <circle cx="17" cy="31" r="1.4" fill="#9fe4ff"/>
        <circle cx="45" cy="26" r="1.4" fill="#ffffff"/>
      </svg>`;
    }
    if (plant.id === "celestialTree") {
      return `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
        <circle cx="30" cy="24" r="25" fill="#a9d8ff" opacity="0.28"/>
        <rect x="27" y="35" width="6" height="20" rx="3" fill="#8a7b6a"/>
        <circle cx="30" cy="25" r="17" fill="#5c7ac9"/>
        <circle cx="21" cy="28" r="10" fill="#8ab6ee" opacity="0.85"/>
        <circle cx="39" cy="22" r="10" fill="#c2a4f5" opacity="0.85"/>
        <path d="M38 10 A11 11 0 1 0 45 27 A8.5 8.5 0 1 1 38 10 Z" fill="#fff4b0"/>
        <circle cx="21" cy="14" r="1.6" fill="#ffffff"/>
        <circle cx="44" cy="36" r="1.4" fill="#fff4b0"/>
        <circle cx="15" cy="33" r="1.3" fill="#ffffff"/>
      </svg>`;
    }
    if (plant.id === "rainbowTree") {
      return `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
        <circle cx="30" cy="24" r="25" fill="#ffe6f4" opacity="0.35"/>
        <rect x="27" y="35" width="6" height="20" rx="3" fill="#a97b5a"/>
        <circle cx="24" cy="25" r="11" fill="#ff9ec4"/>
        <circle cx="35" cy="22" r="11" fill="#ffe066"/>
        <circle cx="37" cy="31" r="10" fill="#9bdcff"/>
        <circle cx="25" cy="34" r="10" fill="#b8f0c0"/>
        <circle cx="30" cy="16" r="9" fill="#c8b6ff" opacity="0.9"/>
        <circle cx="30" cy="26" r="4" fill="#ffffff" opacity="0.8"/>
      </svg>`;
    }
    if (plant.type === "tree") {
      const style = plant.shape % 3;
      if (style === 1) {
        return `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">${glow}
          <rect x="27" y="34" width="6" height="21" rx="3" fill="#9a6b4a"/>
          <ellipse cx="30" cy="24" rx="14" ry="18" fill="${c1}"/>
          <ellipse cx="24" cy="26" rx="8" ry="12" fill="${c2}" opacity="0.82"/>
          <circle cx="24" cy="20" r="2.6" fill="${center}"/>
          <circle cx="35" cy="17" r="2.6" fill="${center}"/>
          <circle cx="33" cy="31" r="2.6" fill="${center}"/>
          <circle cx="22" cy="33" r="2.4" fill="${center}"/>
        </svg>`;
      }
      if (style === 2) {
        return `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">${glow}
          <rect x="27" y="42" width="6" height="13" rx="2.5" fill="#8f5f40"/>
          <polygon points="30,7 43,26 17,26" fill="${c1}"/>
          <polygon points="30,19 47,38 13,38" fill="${c2}"/>
          <polygon points="30,13 36,24 24,24" fill="#ffffff" opacity="0.2"/>
          <circle cx="24" cy="32" r="2.2" fill="${center}"/>
          <circle cx="37" cy="29" r="2.2" fill="${center}"/>
        </svg>`;
      }
      const blossoms = [];
      for (let i = 0; i < 5; i++) {
        const angle = (Math.PI * 2 * i) / 5;
        blossoms.push(`<circle cx="${(30 + Math.cos(angle) * 12).toFixed(1)}" cy="${(24 + Math.sin(angle) * 10).toFixed(1)}" r="3" fill="${c2}" opacity="0.95"/>`);
      }
      return `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">${glow}
        <rect x="27" y="34" width="6" height="21" rx="3" fill="#9a6b4a"/>
        <path d="M30 45 L21 38 M30 42 L40 35" stroke="#9a6b4a" stroke-width="3" stroke-linecap="round"/>
        <circle cx="30" cy="25" r="16" fill="${c1}"/>
        <circle cx="20" cy="30" r="10" fill="${c2}" opacity="0.85"/>
        <circle cx="40" cy="29" r="9" fill="${leaf}" opacity="0.65"/>
        ${blossoms.join("")}
      </svg>`;
    }
    if (plant.type === "shrub") {
      return `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">${glow}
        <ellipse cx="30" cy="48" rx="20" ry="5" fill="#8a6a4a" opacity="0.25"/>
        <circle cx="22" cy="38" r="11" fill="${leaf}"/>
        <circle cx="38" cy="37" r="12" fill="${c1}"/>
        <circle cx="30" cy="31" r="12" fill="${c2}" opacity="0.88"/>
        <circle cx="24" cy="30" r="2.6" fill="${center}"/>
        <circle cx="36" cy="29" r="2.6" fill="${center}"/>
        <circle cx="30" cy="39" r="2.4" fill="${center}"/>
      </svg>`;
    }
    const petals = [];
    const radius = plant.shape % 2 === 0 ? 9 : 7.5;
    for (let i = 0; i < plant.petals; i++) {
      const angle = (Math.PI * 2 * i) / plant.petals;
      const px = 30 + Math.cos(angle) * radius;
      const py = 25 + Math.sin(angle) * radius;
      const rot = (angle * 180) / Math.PI;
      const rx = plant.shape % 3 === 0 ? 6.4 : 5.2;
      const ry = plant.shape % 3 === 0 ? 3.2 : 4.4;
      petals.push(`<ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="${rx}" ry="${ry}" fill="${i % 2 === 0 ? c1 : c2}" transform="rotate(${rot.toFixed(0)} ${px.toFixed(1)} ${py.toFixed(1)})"/>`);
    }
    return `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">${glow}
      <path d="M30 56 Q27 43 30 28" fill="none" stroke="${leaf}" stroke-width="3.2" stroke-linecap="round"/>
      <ellipse cx="22" cy="43" rx="7" ry="3.6" fill="${leaf}" transform="rotate(-28 22 43)"/>
      <ellipse cx="38" cy="47" rx="7" ry="3.4" fill="${leaf}" transform="rotate(25 38 47)"/>
      ${petals.join("")}
      <circle cx="30" cy="25" r="4.8" fill="${center}"/>
      <circle cx="28.5" cy="23.5" r="1.4" fill="#ffffff" opacity="0.7"/>
    </svg>`;
  }

  function dgDecorSvg(decor) {
    return `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
      <circle cx="30" cy="34" r="22" fill="${decor.color}" opacity="0.26"/>
      <circle cx="30" cy="36" r="15" fill="#ffffff" opacity="0.35"/>
      <text x="30" y="43" text-anchor="middle" font-size="30">${decor.icon}</text>
    </svg>`;
  }

  function dgRenderMetrics() {
    document.getElementById("dg-level").textContent = String(dgState.level);
    document.getElementById("dg-coins").textContent = dgState.coins.toLocaleString("th-TH");
    const zones = DG_ZONE_LEVELS.filter((level) => dgState.level >= level).length;
    document.getElementById("dg-zone-info").textContent = `${zones} / 4 โซน`;
    const butterflyCount = Object.values(dgState.butterflies || {}).reduce((sum, n) => sum + n, 0);
    document.getElementById("dg-butterfly-count").textContent = String(butterflyCount);
    const need = dgXpNeeded(dgState.level);
    const isMax = dgState.level >= DG_MAX_LEVEL;
    document.getElementById("dg-xp-text").textContent = isMax
      ? `MAX Lv.${DG_MAX_LEVEL}`
      : `${dgState.xp} / ${need} EXP · Lv.${dgState.level}`;
    document.getElementById("dg-xp-fill").style.width = isMax
      ? "100%"
      : Math.min(100, Math.round((dgState.xp / need) * 100)) + "%";
    document.getElementById("dg-garden-name").textContent = dgState.gardenName;
    const theme = DG_GARDEN_BY_ID.get(dgState.currentGarden) || DG_GARDEN_THEMES[0];
    document.getElementById("dg-selected-garden-chip").textContent = `${theme.icon} ${theme.name}`;
    const scene = document.getElementById("dg-scene");
    if (scene) scene.dataset.theme = theme.id;
  }

  function dgRenderGrid() {
    const tiles = dgCurrentTiles();
    const placedByTile = new Map(dgCurrentPlacedDecor().map((entry) => [entry.tile, entry]));
    let html = "";
    for (let index = 0; index < DG_SIZE * DG_SIZE; index++) {
      const unlocked = dgTileUnlocked(index);
      const tile = tiles[index];
      const placed = placedByTile.get(index);
      let cls = "dg-tile";
      let inner = "";
      if (!unlocked) {
        cls += " locked";
        const zone = dgTileZone(index);
        inner = `<span class="dg-tile-lock">🔒<br>Lv.${DG_ZONE_LEVELS[zone]}</span>`;
      } else if (placed) {
        const decor = DG_DECOR_BY_ID.get(placed.id);
        cls += " has-decor";
        if (dgSelectedPlacedUid === placed.uid) cls += " selected-decor";
        inner = decor ? `<span class="dg-tile-art">${dgDecorSvg(decor)}</span>` : "";
      } else if (!tile || !tile.dug) {
        cls += " undug";
        if (dgDigAnimTile === index) cls += " digging";
      } else if (tile.plant) {
        const def = DG_PLANT_BY_ID.get(tile.plant.kind);
        const progress = dgPlantProgress(tile.plant);
        const ready = progress >= 1;
        cls += " planted" + (ready ? " growing-ready" : "");
        const size = 0.62 + Math.min(0.38, progress * 0.38);
        inner = `<span class="dg-tile-art" style="transform:scale(${size.toFixed(2)})">${def ? dgPlantSvg(def) : "🌱"}</span>
          ${!ready ? `<span class="dg-tile-progress"><span style="width:${Math.round(progress * 100)}%"></span></span>` : ""}
          ${ready ? `<span class="dg-tile-drop">✨</span>` : progress > 0.45 && index % 3 === 0 ? `<span class="dg-tile-butterfly" style="filter:hue-rotate(${(index * 47) % 320}deg)">🦋</span>` : ""}`;
      } else {
        cls += " dug";
      }
      html += `<button type="button" class="${cls}" data-dg-tile="${index}" style="--tile-delay:${((index % 8) * 0.22).toFixed(2)}s" aria-label="ช่องที่ ${index + 1}">${inner}</button>`;
    }
    dgGrid.innerHTML = html;
    dgRenderSelectedSeedChip();
  }

  function dgPlayDigAnim(index) {
    dgDigAnimTile = index;
    clearTimeout(dgDigTimer);
    dgDigTimer = setTimeout(() => {
      if (dgDigAnimTile === index) {
        dgDigAnimTile = null;
        dgRenderGrid();
      }
    }, 480);
  }

  function dgRenderSelectedSeedChip() {
    const chip = document.getElementById("dg-selected-seed-chip");
    if (!chip) return;
    if (dgSelectedSeed && DG_PLANT_BY_ID.has(dgSelectedSeed)) {
      const plant = DG_PLANT_BY_ID.get(dgSelectedSeed);
      chip.textContent = `🌱 เลือกเมล็ด: ${plant.name} ×${dgState.seeds[dgSelectedSeed] || 0}`;
    } else {
      chip.textContent = "🌱 ยังไม่ได้เลือกเมล็ด";
    }
  }

  function dgRenderSeedPouch() {
    const box = document.getElementById("dg-seed-pouch");
    const ids = Object.keys(dgState.seeds).filter((id) => DG_PLANT_BY_ID.has(id) && dgState.seeds[id] > 0);
    if (!ids.length) {
      box.innerHTML = `<p class="dg-empty">ยังไม่มีเมล็ดพันธุ์ กด "ร้านค้า" เพื่อรับเมล็ดทั่วไปฟรีได้เลย</p>`;
      return;
    }
    box.innerHTML = ids
      .map((id) => {
        const plant = DG_PLANT_BY_ID.get(id);
        const active = dgSelectedSeed === id ? " active" : "";
        return `<button type="button" class="dg-seed-item${active}" data-dg-seed="${id}">${dgPlantSvg(plant)}<span>${dgEsc(plant.name)}<br>×${dgState.seeds[id]}</span></button>`;
      })
      .join("");
  }

  function dgSellPrice(plant) {
    const bonus = dgHasTool("magicGlove") ? 1.2 : 1;
    return Math.round(plant.sellPrice * bonus);
  }

  function dgRenderBasket() {
    const box = document.getElementById("dg-basket");
    const sellAll = document.getElementById("dg-sell-all");
    const ids = Object.keys(dgState.harvested).filter((id) => DG_PLANT_BY_ID.has(id) && dgState.harvested[id] > 0);
    if (!ids.length) {
      box.innerHTML = `<p class="dg-empty">ยังไม่มีผลผลิตในตะกร้า เก็บเกี่ยวดอกไม้แล้วมาขายได้ที่นี่</p>`;
      sellAll.hidden = true;
      return;
    }
    sellAll.hidden = false;
    box.innerHTML = ids
      .map((id) => {
        const plant = DG_PLANT_BY_ID.get(id);
        const count = dgState.harvested[id];
        const total = dgSellPrice(plant) * count;
        return `<div class="dg-basket-item">${dgPlantSvg(plant)}<span>${dgEsc(plant.name)} ×${count}</span><button type="button" class="dg-sell-btn" data-dg-sell="${id}">ขาย +${total}🪙</button></div>`;
      })
      .join("");
  }

  function dgRenderMissions() {
    dgEnsureDaily();
    const box = document.getElementById("dg-missions");
    box.innerHTML = DG_MISSION_DEFS.map((mission) => {
      const progress = Math.min(mission.target, dgState.missions.progress[mission.id] || 0);
      const claimed = Boolean(dgState.missions.claimed[mission.id]);
      const done = claimed || progress >= mission.target;
      const progressText = claimed ? "สำเร็จ · รับรางวัลแล้ว" : `${progress} / ${mission.target}`;
      return `<div class="dg-mission${done ? " done" : ""}">
        <span class="dg-mission-check">✓</span>
        <span class="dg-mission-body"><span class="dg-mission-title">${dgEsc(mission.title)}</span><br><span class="dg-mission-progress">${progressText}</span></span>
        <span class="dg-mission-reward">+${mission.coins}🪙 +${mission.xp} EXP</span>
      </div>`;
    }).join("");
  }

  function dgRenderAll() {
    dgRenderMetrics();
    dgRenderGrid();
    dgRenderSeedPouch();
    dgRenderBasket();
    dgRenderMissions();
  }

  function dgShowDiscovery(icon, title, text) {
    const toast = document.getElementById("dg-discovery-toast");
    document.getElementById("dg-discovery-icon").textContent = icon;
    document.getElementById("dg-discovery-title").textContent = title;
    document.getElementById("dg-discovery-text").textContent = text;
    toast.hidden = false;
    clearTimeout(dgDiscoveryTimer);
    dgDiscoveryTimer = setTimeout(() => {
      toast.hidden = true;
    }, 7000);
  }

  function dgRollDiscovery(force = false) {
    dgEnsureDaily();
    let chance = 0.22 + (dgHasTool("starWand") ? 0.15 : 0);
    if (force) chance = 0.7;
    if (Math.random() > chance) return false;
    const roll = Math.random();
    dgState.discoveries += 1;
    if (roll < 0.22) {
      const bonus = 20 + Math.floor(Math.random() * 45);
      dgState.coins += bonus;
      dgShowDiscovery("🪙", "พบเหรียญโบนัส!", `ได้รับ ${bonus} เหรียญจากการค้นพบ`);
    } else if (roll < 0.44) {
      const rares = DG_PLANTS.filter((p) => p.tier === "rare");
      const plant = rares[Math.floor(Math.random() * rares.length)];
      dgState.seeds[plant.id] = (dgState.seeds[plant.id] || 0) + 1;
      dgShowDiscovery(plant.tier === "rare" ? "🌹" : "✨", "พบเมล็ดพันธุ์หายาก!", `ได้รับเมล็ด ${plant.name} ฟรี 1 เมล็ด`);
    } else if (roll < 0.62) {
      const bonus = 60 + Math.floor(Math.random() * 60);
      dgState.coins += bonus;
      const rares = DG_PLANTS.filter((p) => p.tier === "rare");
      const plant = rares[Math.floor(Math.random() * rares.length)];
      dgState.seeds[plant.id] = (dgState.seeds[plant.id] || 0) + 1;
      dgShowDiscovery("🧰", "พบหีบสมบัติ!", `ได้รับ ${bonus} เหรียญ และเมล็ด ${plant.name} 1 เมล็ด`);
    } else if (roll < 0.82) {
      const item = DG_DECORS[Math.floor(Math.random() * DG_DECORS.length)];
      dgState.decorOwned[item.id] = (dgState.decorOwned[item.id] || 0) + 1;
      dgShowDiscovery("🎁", "พบของตกแต่งลับ!", `ได้รับ ${item.name} 1 ชิ้น ไปวางในสวนได้เลย`);
    } else {
      const fantasy = DG_PLANTS.filter((p) => p.tier === "fantasy");
      const plant = fantasy[Math.floor(Math.random() * fantasy.length)];
      dgState.seeds[plant.id] = (dgState.seeds[plant.id] || 0) + 1;
      dgShowDiscovery("✨", "พบไอเทมแฟนตาซี!", `ได้รับเมล็ด ${plant.name} 1 เมล็ด แม้เลเวลจะยังไม่ถึงก็ปลูกได้`);
    }
    dgSaveState();
    return true;
  }

  function dgCheckDailyRewards() {
    dgEnsureDaily();
    const completed = [];
    DG_MISSION_DEFS.forEach((mission) => {
      if (dgState.missions.claimed[mission.id]) return;
      if ((dgState.missions.progress[mission.id] || 0) >= mission.target) {
        dgState.missions.claimed[mission.id] = true;
        dgState.coins += mission.coins;
        const xp = mission.xp + (dgHasTool("fairyCompass") ? 5 : 0);
        dgAddXp(xp);
        completed.push(mission);
      }
    });
    if (completed.length) {
      completed.forEach(() => dgRollDiscovery(true));
      dgShowMessage(`ทำภารกิจประจำวันสำเร็จ: ${completed.map((m) => m.title).join(", ")}! รับรางวัลแล้ว`, true);
      dgSaveState();
      return true;
    }
    return false;
  }

  function dgProgressMission(key, amount = 1) {
    dgEnsureDaily();
    if (dgState.missions.claimed[key]) return;
    dgState.missions.progress[key] = (dgState.missions.progress[key] || 0) + amount;
    dgCheckDailyRewards();
  }

  function dgAddButterflyChance() {
    if (Math.random() > 0.2) return;
    const type = DG_BUTTERFLY_TYPES[Math.floor(Math.random() * DG_BUTTERFLY_TYPES.length)];
    dgState.butterflies[type.id] = (dgState.butterflies[type.id] || 0) + 1;
    dgHint(`🦋 มี${type.name}บินมาที่สวนแล้ว!`);
  }

  function dgPlantTile(tileIndex, tile) {
    const seeds = Object.keys(dgState.seeds).filter((id) => DG_PLANT_BY_ID.has(id) && dgState.seeds[id] > 0);
    if (dgSelectedSeed && DG_PLANT_BY_ID.has(dgSelectedSeed) && (dgState.seeds[dgSelectedSeed] || 0) > 0) {
      const plant = DG_PLANT_BY_ID.get(dgSelectedSeed);
      tile.dug = true;
      tile.plant = { kind: plant.id, plantedAt: Date.now(), boost: 0, lastWatered: 0 };
      dgState.seeds[plant.id] -= 1;
      if (dgState.seeds[plant.id] <= 0) {
        delete dgState.seeds[plant.id];
        if (dgSelectedSeed === plant.id) dgSelectedSeed = seeds.find((id) => id !== plant.id && dgState.seeds[id] > 0) || null;
      }
      dgAddXp(4);
      dgProgressMission("plant", 1);
      dgShowMessage(`ปลูก ${plant.name} เรียบร้อย! รดน้ำเพื่อให้โตไวขึ้น`, true);
      dgSaveState();
      dgRenderAll();
      return;
    }
    dgShowMessage("เลือกเมล็ดพันธุ์จากกระเป๋าก่อนปลูกนะ");
  }

  function dgWaterCooldown() {
    return dgHasTool("rainbowCan") ? 2500 : 4000;
  }

  function dgWaterBoostAdd() {
    return 0.2 + (dgHasTool("goldenCan") ? 0.1 : 0) + (dgHasTool("rainbowCan") ? 0.1 : 0);
  }

  function dgWaterPlant(tile, tileIndex) {
    const plant = tile.plant;
    const now = Date.now();
    if (dgPlantProgress(plant) >= 1) {
      dgShowMessage("ต้นนี้โตเต็มที่แล้ว กดเพื่อเก็บเกี่ยวได้เลย");
      return;
    }
    if ((plant.boost || 0) >= 0.8) {
      dgShowMessage("ต้นนี้รดน้ำเต็มที่แล้ว รอให้โตเต็มที่นะ");
      return;
    }
    if (now - (plant.lastWatered || 0) < dgWaterCooldown()) {
      dgHint("รอสักครู่ก่อนรดน้ำต้นนี้อีกครั้ง");
      return;
    }
    plant.boost = Math.min(0.8, (plant.boost || 0) + dgWaterBoostAdd());
    plant.lastWatered = now;
    dgAddXp(2);
    dgProgressMission("water", 1);
    dgAddButterflyChance();
    dgShowMessage("รดน้ำแล้ว! ต้นไม้โตเร็วขึ้น", true);
    dgSaveState();
    dgRenderAll();
  }

  function dgHarvestXpBonus() {
    if (dgHasTool("goldenSickle")) return 10;
    if (dgHasTool("bigBasket")) return 3;
    return 0;
  }

  function dgHarvestPlant(tile, tileIndex) {
    const plant = tile.plant;
    if (!plant) return;
    const def = DG_PLANT_BY_ID.get(plant.kind);
    tile.plant = null;
    let amount = 1;
    const lucky = dgHasTool("luckyClover") && Math.random() < 0.15;
    if (lucky) amount = 2;
    dgState.harvested[plant.kind] = (dgState.harvested[plant.kind] || 0) + amount;
    const xp = def.xp + dgHarvestXpBonus();
    dgAddXp(xp);
    dgProgressMission("harvest", 1);
    dgAddButterflyChance();
    dgShowMessage(
      lucky
        ? `โชคดี! เก็บเกี่ยว ${def.name} ได้ 2 ชิ้น และ +${xp} EXP`
        : `เก็บเกี่ยว ${def.name} แล้ว! ใส่ตะกร้าและได้ +${xp} EXP`,
      true
    );
    dgSaveState();
    dgRenderAll();
  }

  function dgWaterAllPlants() {
    const tiles = dgCurrentTiles();
    const now = Date.now();
    const cooldown = dgWaterCooldown();
    const boostAdd = dgWaterBoostAdd();
    let watered = 0;
    Object.keys(tiles).forEach((key) => {
      const tile = tiles[key];
      const plant = tile?.plant;
      if (!plant) return;
      if (dgPlantProgress(plant) >= 1) return;
      if ((plant.boost || 0) >= 0.8) return;
      if (now - (plant.lastWatered || 0) < cooldown) return;
      plant.boost = Math.min(0.8, (plant.boost || 0) + boostAdd);
      plant.lastWatered = now;
      watered += 1;
    });
    if (!watered) {
      dgShowMessage("ยังไม่มีต้นไม้ที่ต้องรดน้ำตอนนี้");
      return;
    }
    dgAddXp(watered * 2);
    dgProgressMission("water", watered);
    dgAddButterflyChance();
    dgShowMessage(`รดน้ำต้นไม้ทั้งหมด ${watered} ต้น! ได้ +${watered * 2} EXP`, true);
    dgSaveState();
    dgRenderAll();
  }

  function dgHarvestAllPlants() {
    const tiles = dgCurrentTiles();
    let total = 0;
    let kinds = 0;
    let xp = 0;
    Object.keys(tiles).forEach((key) => {
      const tile = tiles[key];
      const plant = tile?.plant;
      if (!plant) return;
      if (dgPlantProgress(plant) < 1) return;
      const def = DG_PLANT_BY_ID.get(plant.kind);
      if (!def) return;
      tile.plant = null;
      let amount = 1;
      if (dgHasTool("luckyClover") && Math.random() < 0.15) amount = 2;
      dgState.harvested[plant.kind] = (dgState.harvested[plant.kind] || 0) + amount;
      total += amount;
      kinds += 1;
      xp += def.xp + dgHarvestXpBonus();
    });
    if (!total) {
      dgShowMessage("ยังไม่มีต้นไม้ที่โตเต็มที่ให้เก็บเกี่ยว");
      return;
    }
    dgAddXp(xp);
    dgProgressMission("harvest", total);
    dgAddButterflyChance();
    dgShowMessage(`เก็บเกี่ยวผลผลิตทั้งหมด ${total} ชิ้นจาก ${kinds} ต้น! ได้ +${xp} EXP`, true);
    dgSaveState();
    dgRenderAll();
  }

  function dgPlaceDecorOnTile(tileIndex) {
    const tiles = dgCurrentTiles();
    const tile = tiles[tileIndex];
    const placedHere = dgCurrentPlacedDecor().find((entry) => entry.tile === tileIndex);
    if (tile?.plant) {
      dgShowMessage("ช่องนี้มีต้นไม้อยู่ วางของตกแต่งไม่ได้");
      return;
    }
    if (dgPendingDecorId) {
      if (placedHere) {
        dgShowMessage("ช่องนี้มีของตกแต่งวางอยู่แล้ว");
        return;
      }
      const decor = DG_DECOR_BY_ID.get(dgPendingDecorId);
      if (!decor) return;
      const placedCount = dgState.placedDecor.filter((entry) => entry.id === decor.id).length;
      const ownedCount = dgState.decorOwned[decor.id] || 0;
      if (placedCount >= ownedCount) {
        dgShowMessage("ของชิ้นนี้ถูกวางไว้ครบแล้ว");
        dgPendingDecorId = null;
        return;
      }
      if (!tiles[tileIndex]) tiles[tileIndex] = { dug: false, plant: null };
      dgState.placedDecor.push({
        uid: "d-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
        id: decor.id,
        tile: tileIndex,
        gardenId: dgState.currentGarden,
      });
      dgPendingDecorId = null;
      dgSelectedPlacedUid = null;
      dgHint("");
      dgShowMessage(`วาง ${decor.name} ในสวนแล้ว!`, true);
      dgSaveState();
      dgRenderAll();
      return;
    }
    if (dgMovingDecorUid) {
      const moving = dgState.placedDecor.find((entry) => entry.uid === dgMovingDecorUid);
      if (!moving) {
        dgMovingDecorUid = null;
        return;
      }
      if (moving.tile === tileIndex) {
        dgMovingDecorUid = null;
        dgHint("");
        dgShowMessage("ยกเลิกการย้ายของตกแต่งแล้ว");
        dgRenderGrid();
        return;
      }
      if (placedHere && placedHere.uid !== moving.uid) {
        dgShowMessage("ช่องนี้มีของตกแต่งวางอยู่แล้ว");
        return;
      }
      moving.tile = tileIndex;
      moving.gardenId = moving.gardenId || dgState.currentGarden;
      dgMovingDecorUid = null;
      dgSelectedPlacedUid = null;
      document.getElementById("dg-decor-action-bar").hidden = true;
      dgHint("");
      dgShowMessage("ย้ายของตกแต่งเรียบร้อยแล้ว", true);
      dgSaveState();
      dgRenderAll();
      return;
    }
    if (placedHere) {
      dgSelectedPlacedUid = placedHere.uid;
      const decor = DG_DECOR_BY_ID.get(placedHere.id);
      document.getElementById("dg-decor-action-name").textContent = decor ? `${decor.icon} ${decor.name}` : "ของตกแต่ง";
      document.getElementById("dg-decor-action-bar").hidden = false;
      dgRenderGrid();
    }
  }

  function dgHandleTileClick(tileIndex) {
    if (!dgTileUnlocked(tileIndex)) {
      const zone = dgTileZone(tileIndex);
      dgShowMessage(`พื้นที่นี้ปลดล็อกที่เลเวล ${DG_ZONE_LEVELS[zone]}`);
      return;
    }
    if (dgPendingDecorId || dgMovingDecorUid) {
      dgPlaceDecorOnTile(tileIndex);
      return;
    }
    const tiles = dgCurrentTiles();
    const tile = tiles[tileIndex];
    const placed = dgCurrentPlacedDecor().find((entry) => entry.tile === tileIndex);
    if (placed) {
      dgPlaceDecorOnTile(tileIndex);
      return;
    }
    if (dgSelectedPlacedUid) {
      dgSelectedPlacedUid = null;
      document.getElementById("dg-decor-action-bar").hidden = true;
    }
    if (!tile || !tile.dug) {
      tiles[tileIndex] = { dug: true, plant: null };
      dgPlayDigAnim(tileIndex);
      const xp = 5 + (dgHasTool("crystalHoe") ? 7 : dgHasTool("silverHoe") ? 2 : 0);
      dgAddXp(xp);
      dgProgressMission("dig", 1);
      dgRollDiscovery(false);
      dgShowMessage(`ขุดดินแล้ว! +${xp} EXP ตอนนี้ปลูกต้นไม้ได้แล้ว`, true);
      dgSaveState();
      dgRenderAll();
      return;
    }
    if (!tile.plant) {
      dgPlantTile(tileIndex, tile);
      return;
    }
    const progress = dgPlantProgress(tile.plant);
    if (progress >= 1) {
      dgHarvestPlant(tile, tileIndex);
    } else {
      dgWaterPlant(tile, tileIndex);
    }
  }

  function dgSellHarvested(plantId, all = false) {
    const plant = DG_PLANT_BY_ID.get(plantId);
    if (!plant) return;
    const count = dgState.harvested[plantId] || 0;
    if (count <= 0) return;
    const total = dgSellPrice(plant) * count;
    dgState.coins += total;
    delete dgState.harvested[plantId];
    dgShowMessage(`ขาย ${plant.name} ×${count} ได้ ${total} เหรียญ!`, true);
    dgSaveState();
    dgRenderAll();
  }

  function dgSellAll() {
    let total = 0;
    let kinds = 0;
    Object.keys(dgState.harvested).forEach((id) => {
      const plant = DG_PLANT_BY_ID.get(id);
      const count = dgState.harvested[id] || 0;
      if (!plant || count <= 0) return;
      total += dgSellPrice(plant) * count;
      kinds++;
    });
    if (!total) return;
    dgState.harvested = {};
    dgState.coins += total;
    dgShowMessage(`ขายผลผลิตทั้งหมด ${kinds} ชนิด ได้ ${total} เหรียญ!`, true);
    dgSaveState();
    dgRenderAll();
  }

  function dgShopStatus(text, success = true) {
    const box = document.getElementById("dg-shop-status");
    if (!box) return;
    box.textContent = text || "";
    box.className = "dg-form-message" + (text && !success ? " error" : "");
  }

  function dgRefreshShopWallet() {
    const box = document.getElementById("dg-shop-coins");
    if (box) box.textContent = dgState.coins.toLocaleString("th-TH");
  }

  function dgBuysSeed(plantId) {
    const plant = DG_PLANT_BY_ID.get(plantId);
    if (!plant) return false;
    if (plant.cost === 0) {
      dgState.seeds[plantId] = (dgState.seeds[plantId] || 0) + 1;
      const text = `รับเมล็ด ${plant.name} ฟรี 1 เมล็ด!`;
      dgShopStatus(text, true);
      dgShowMessage(text, true);
      dgSaveState();
      dgRenderAll();
      return true;
    }
    if (dgState.level < plant.level) {
      const text = `เมล็ดนี้ปลดล็อกที่เลเวล ${plant.level}${plant.tier === "fantasy" ? " หรือค้นพบจากของลับ" : ""}`;
      dgShopStatus(text, false);
      dgShowMessage(text);
      return false;
    }
    if (dgState.coins < plant.cost) {
      const text = `เหรียญไม่พอ ต้องใช้ ${plant.cost} เหรียญ`;
      dgShopStatus(text, false);
      dgShowMessage(text);
      return false;
    }
    dgState.coins -= plant.cost;
    dgState.seeds[plantId] = (dgState.seeds[plantId] || 0) + 1;
    const text = `ซื้อเมล็ด ${plant.name} แล้ว 1 เมล็ด`;
    dgShopStatus(text, true);
    dgShowMessage(text, true);
    dgSaveState();
    dgRenderAll();
    return true;
  }

  function dgBuyDecor(decorId) {
    const decor = DG_DECOR_BY_ID.get(decorId);
    if (!decor) return false;
    if (dgState.level < decor.level) {
      const text = `ของตกแต่งนี้ปลดล็อกที่เลเวล ${decor.level}`;
      dgShopStatus(text, false);
      dgShowMessage(text);
      return false;
    }
    if (dgState.coins < decor.cost) {
      const text = `เหรียญไม่พอ ต้องใช้ ${decor.cost} เหรียญ`;
      dgShopStatus(text, false);
      dgShowMessage(text);
      return false;
    }
    dgState.coins -= decor.cost;
    dgState.decorOwned[decorId] = (dgState.decorOwned[decorId] || 0) + 1;
    dgProgressMission("buyDecor", 1);
    const text = `ซื้อ ${decor.name} แล้ว! ไปวางในสวนได้ที่ปุ่มของตกแต่ง`;
    dgShopStatus(text, true);
    dgShowMessage(text, true);
    dgSaveState();
    dgRenderAll();
    return true;
  }

  function dgBuyTool(toolId) {
    const tool = DG_TOOL_BY_ID.get(toolId);
    if (!tool || dgState.tools.includes(toolId)) return false;
    if (dgState.level < tool.level) {
      const text = `เครื่องมือนี้ปลดล็อกที่เลเวล ${tool.level}`;
      dgShopStatus(text, false);
      dgShowMessage(text);
      return false;
    }
    if (dgState.coins < tool.cost) {
      const text = `เหรียญไม่พอ ต้องใช้ ${tool.cost} เหรียญ`;
      dgShopStatus(text, false);
      dgShowMessage(text);
      return false;
    }
    dgState.coins -= tool.cost;
    dgState.tools.push(toolId);
    const text = `ซื้อ ${tool.name} แล้ว! มีผลกับสวนทันที`;
    dgShopStatus(text, true);
    dgShowMessage(text, true);
    dgSaveState();
    dgRenderAll();
    return true;
  }

  function dgRenderShopTabs() {
    const tabs = [
      { id: "seed", label: "Seed Shop" },
      { id: "tree", label: "Tree Shop" },
      { id: "decor", label: "Decoration Shop" },
      { id: "tool", label: "Tool Shop" },
      { id: "special", label: "Special Shop" },
    ];
    document.getElementById("dg-shop-tabs").innerHTML = tabs
      .map((tab) => `<button type="button" class="dg-shop-tab${dgShopTab === tab.id ? " active" : ""}" data-dg-shop-tab="${tab.id}">${tab.label}</button>`)
      .join("");
  }

  function dgRenderShopContent() {
    const box = document.getElementById("dg-shop-content");
    if (dgShopTab === "seed" || dgShopTab === "tree" || dgShopTab === "special") {
      const plants = DG_PLANTS.filter((plant) => plant.shop === dgShopTab);
      box.innerHTML = plants
        .map((plant) => {
          const locked = dgState.level < plant.level;
          const ownedSeeds = dgState.seeds[plant.id] || 0;
          const tierLabel = plant.tier === "common" ? "ทั่วไป" : plant.tier === "rare" ? "หายาก" : "แฟนตาซี";
          let action;
          if (plant.tier === "common" && !locked) {
            action = `<button type="button" class="dg-primary-btn" data-dg-buy-seed="${plant.id}">รับฟรี</button>`;
          } else if (locked) {
            action = `<span class="dg-locked-text">ต้องเลเวล ${plant.level}${plant.tier === "fantasy" ? " หรือค้นพบ" : ""}</span>`;
          } else {
            action = `<button type="button" class="dg-primary-btn" data-dg-buy-seed="${plant.id}">ซื้อ ${plant.cost}🪙</button>`;
          }
          return `<div class="dg-shop-card${locked ? " locked" : ""}">
            <span class="dg-shop-icon">${dgPlantSvg(plant)}</span>
            <span class="dg-shop-name">${dgEsc(plant.name)}</span>
            <span class="dg-shop-meta">${tierLabel} · ต้องเลเวล ${plant.level}<br>ราคา ${plant.cost ? plant.cost + "🪙" : "ฟรี"} · โต ${plant.growSeconds} วิ<br>ขาย ${plant.sellPrice}🪙 · ${plant.xp} EXP · มีเมล็ด ×${ownedSeeds}</span>
            ${action}
          </div>`;
        })
        .join("");
      return;
    }
    if (dgShopTab === "decor") {
      box.innerHTML = DG_DECORS.map((decor) => {
        const locked = dgState.level < decor.level;
        const ownedCount = dgState.decorOwned[decor.id] || 0;
        let action;
        if (locked) action = `<span class="dg-locked-text">ต้องเลเวล ${decor.level}</span>`;
        else action = `<button type="button" class="dg-primary-btn" data-dg-buy-decor="${decor.id}">ซื้อ ${decor.cost}🪙</button>`;
        return `<div class="dg-shop-card${locked ? " locked" : ""}">
          <span class="dg-shop-icon">${dgDecorSvg(decor)}</span>
          <span class="dg-shop-name">${dgEsc(decor.name)}</span>
          <span class="dg-shop-meta">ต้องเลเวล ${decor.level} · ราคา ${decor.cost}🪙<br>มีอยู่ ×${ownedCount}<br>${dgEsc(decor.desc)}</span>
          ${action}
        </div>`;
      }).join("");
      return;
    }
    box.innerHTML = DG_TOOLS.map((tool) => {
      const owned = dgState.tools.includes(tool.id);
      const locked = dgState.level < tool.level;
      let action;
      if (owned) action = `<span class="dg-owned-badge">มีแล้ว</span>`;
      else if (locked) action = `<span class="dg-locked-text">ต้องเลเวล ${tool.level}</span>`;
      else action = `<button type="button" class="dg-primary-btn" data-dg-buy-tool="${tool.id}">ซื้อ ${tool.cost}🪙</button>`;
      return `<div class="dg-shop-card${locked && !owned ? " locked" : ""}">
        <span class="dg-shop-icon dg-tool-icon">${tool.icon}</span>
        <span class="dg-shop-name">${dgEsc(tool.name)}</span>
        <span class="dg-shop-meta">ต้องเลเวล ${tool.level} · ราคา ${tool.cost ? tool.cost + "🪙" : "ฟรี"}<br>${dgEsc(tool.desc)}</span>
        ${action}
      </div>`;
    }).join("");
  }

  function dgOpenShop(tab = "seed") {
    dgShopTab = tab;
    dgShopStatus("");
    dgRefreshShopWallet();
    dgRenderShopTabs();
    dgRenderShopContent();
    document.getElementById("dg-shop-modal").hidden = false;
  }

  function dgRenderDecorInventory() {
    const box = document.getElementById("dg-decor-inventory");
    const ids = Object.keys(dgState.decorOwned).filter((id) => DG_DECOR_BY_ID.has(id) && dgState.decorOwned[id] > 0);
    if (!ids.length) {
      box.innerHTML = `<p class="dg-empty">ยังไม่มีของตกแต่ง ไปซื้อได้ที่ร้านค้าหมวด Decoration Shop</p>`;
      return;
    }
    box.innerHTML = ids
      .map((id) => {
        const decor = DG_DECOR_BY_ID.get(id);
        const owned = dgState.decorOwned[id] || 0;
        const placed = dgState.placedDecor.filter((entry) => entry.id === id).length;
        const available = owned - placed;
        return `<div class="dg-inventory-card">
          <span class="dg-shop-icon">${dgDecorSvg(decor)}</span>
          <span class="dg-shop-name">${dgEsc(decor.name)}</span>
          <span class="dg-shop-meta">มี ${owned} · วางแล้ว ${placed} · ว่าง ${available}</span>
          ${available > 0 ? `<button type="button" class="dg-primary-btn" data-dg-place-decor="${id}">วางในสวน</button>` : `<span class="dg-owned-badge">วางครบแล้ว</span>`}
        </div>`;
      })
      .join("");
  }

  function dgOpenDecorInventory() {
    dgRenderDecorInventory();
    document.getElementById("dg-decor-modal").hidden = false;
  }

  function dgRenderLevelList() {
    const box = document.getElementById("dg-level-list");
    const rows = [];
    for (let level = 1; level <= DG_MAX_LEVEL; level++) {
      const unlocks = dgUnlocksAtLevel(level);
      let unlockText = "";
      if (unlocks.length) {
        const shown = unlocks.slice(0, 5).join(", ");
        const more = unlocks.length > 5 ? ` และอีก ${unlocks.length - 5} รายการ` : "";
        unlockText = `<br>ปลดล็อก: ${dgEsc(shown + more)}`;
      }
      rows.push(`<div class="dg-level-row${level <= dgState.level ? " unlocked" : ""}">
        <span class="dg-level-badge">Lv.${level}</span>
        <span>รางวัล +${dgLevelReward(level)} เหรียญ${unlockText}</span>
      </div>`);
    }
    box.innerHTML = rows.join("");
  }

  function dgSnapshotHtml(snapshot) {
    const tiles = snapshot.tiles && typeof snapshot.tiles === "object" ? snapshot.tiles : {};
    const currentGarden = typeof snapshot.currentGarden === "string" ? snapshot.currentGarden : "";
    const placed = (Array.isArray(snapshot.placedDecor) ? snapshot.placedDecor : []).filter((entry) => {
      if (!entry) return false;
      if (!currentGarden) return true;
      return !entry.gardenId || entry.gardenId === currentGarden;
    });
    const placedByTile = new Map(placed.map((entry) => [Number(entry.tile), entry]));
    const theme = currentGarden || dgState.currentGarden || "pastel";
    let html = `<div class="dg-preview-grid" data-theme="${dgEsc(theme)}">`;
    for (let index = 0; index < DG_SIZE * DG_SIZE; index++) {
      const zone = dgTileZone(index);
      const unlocked = (Number(snapshot.level) || 1) >= DG_ZONE_LEVELS[zone];
      const tile = tiles[index];
      const decorEntry = placedByTile.get(index);
      let inner = "";
      let cls = "dg-preview-tile";
      if (!unlocked) {
        inner = `<span class="dg-tile-lock">🔒</span>`;
      } else if (decorEntry) {
        const decor = DG_DECOR_BY_ID.get(decorEntry.id);
        if (decor) inner = dgDecorSvg(decor);
      } else if (tile?.plant) {
        const def = DG_PLANT_BY_ID.get(tile.plant.kind);
        const progress = dgPlantProgress(tile.plant);
        if (def) inner = dgPlantSvg(def);
        cls += progress >= 1 ? " ready" : "";
      } else if (tile?.dug) {
        cls += " dug";
      }
      html += `<span class="${cls}">${inner}</span>`;
    }
    html += `</div>`;
    return html;
  }

  function dgRenderGardenSwitch() {
    const box = document.getElementById("dg-garden-switch");
    box.innerHTML = DG_GARDEN_THEMES.map((garden) => {
      const unlocked = dgState.unlockedGardens.includes(garden.id);
      const current = dgState.currentGarden === garden.id;
      let action;
      if (current) action = `<span class="dg-owned-badge">สวนปัจจุบัน</span>`;
      else if (unlocked) action = `<button type="button" class="dg-secondary-btn" data-dg-switch-garden="${garden.id}">สลับมาสวนนี้</button>`;
      else if (dgState.level < garden.level) action = `<span class="dg-locked-text">ต้องเลเวล ${garden.level}</span>`;
      else action = `<button type="button" class="dg-primary-btn" data-dg-unlock-garden="${garden.id}">ปลดล็อก ${garden.cost}🪙</button>`;
      return `<div class="dg-garden-card${current ? " current" : ""}">
        <span class="dg-garden-icon">${garden.icon}</span>
        <strong>${dgEsc(garden.name)}</strong>
        <small>Lv.${garden.level}${garden.cost ? " · " + garden.cost + "🪙" : " · ฟรี"}</small>
        ${action}
      </div>`;
    }).join("");
  }

  async function dgRefreshShowcase() {
    const preview = document.getElementById("dg-showcase-preview");
    const heartsBox = document.getElementById("dg-showcase-hearts");
    try {
      await dgFlushSave();
      const data = await api("/api/garden-social/me");
      document.getElementById("dg-garden-name-input").value = dgState.gardenName;
      heartsBox.textContent = `❤️ หัวใจที่ได้รับจากเพื่อน: ${data.hearts || 0} ดวง`;
      preview.innerHTML = `<p class="dg-preview-title">${dgEsc(data.gardenName || dgState.gardenName)} · Lv.${dgState.level}</p><div class="dg-preview-box">${dgSnapshotHtml({ ...data, tiles: dgCurrentTiles(), placedDecor: dgState.placedDecor, level: dgState.level, currentGarden: dgState.currentGarden })}</div>`;
      dgRenderGardenSwitch();
    } catch {
      heartsBox.textContent = "";
      preview.innerHTML = `<div class="dg-preview-box">${dgSnapshotHtml({ tiles: dgCurrentTiles(), placedDecor: dgState.placedDecor, level: dgState.level, currentGarden: dgState.currentGarden })}</div>`;
      dgRenderGardenSwitch();
    }
  }

  function dgRenderFriendRows(list, label, action) {
    if (!list.length) return "";
    return list
      .map((friend) => `<div class="dg-friend-row">
        <span class="dg-friend-name">${dgEsc(friend.display_name)}<br><span class="dg-friend-id">Friend ID: ${friend.id}</span></span>
        <button type="button" class="dg-primary-btn" data-dg-friend-action="${action}" data-friend-id="${friend.id}">${label}</button>
      </div>`)
      .join("");
  }

  let dgPopularGardens = [];

  function dgRenderFriends() {
    document.getElementById("dg-friend-list").innerHTML =
      `<h4 class="dg-friends-title">เพื่อนของฉัน (${dgFriends.friends.length})</h4>` +
      (dgFriends.friends.length
        ? dgFriends.friends
            .map((friend) => `<div class="dg-friend-row">
              <span class="dg-friend-name">${dgEsc(friend.display_name)}<br><span class="dg-friend-id">Friend ID: ${friend.id}</span></span>
              <button type="button" class="dg-primary-btn" data-dg-friend-action="visit" data-friend-id="${friend.id}">เยี่ยมชมสวน</button>
            </div>`)
            .join("")
        : `<p class="dg-empty">ยังไม่มีเพื่อน ลองค้นหาชื่อผู้เล่นด้านบนได้เลย</p>`);
    document.getElementById("dg-friend-incoming").innerHTML = dgFriends.incoming.length
      ? `<h4 class="dg-friends-title">คำขอรอตอบรับ</h4>` + dgRenderFriendRows(dgFriends.incoming, "ตอบรับ", "accept")
      : "";
    document.getElementById("dg-friend-sent").innerHTML = dgFriends.sent.length
      ? `<h4 class="dg-friends-title">คำขอที่ส่งแล้ว</h4>` +
        dgFriends.sent.map((f) => `<div class="dg-friend-row"><span class="dg-friend-name">${dgEsc(f.display_name)}<br><span class="dg-friend-id">รอตอบรับ · Friend ID: ${f.id}</span></span></div>`).join("")
      : "";
    if (dgSearchResults.length) {
      document.getElementById("dg-friend-results").innerHTML =
        `<h4 class="dg-friends-title">ผลการค้นหา</h4>` +
        dgSearchResults
          .map((user) => {
            const isFriend = dgFriends.friends.some((f) => f.id === user.id);
            const isIncoming = dgFriends.incoming.some((f) => f.id === user.id);
            const isSent = dgFriends.sent.some((f) => f.id === user.id);
            let action = `<button type="button" class="dg-primary-btn" data-dg-friend-action="request" data-friend-id="${user.id}">เพิ่มเพื่อน</button>`;
            if (isFriend) action = `<span class="dg-owned-badge">เป็นเพื่อนแล้ว</span>`;
            else if (isIncoming) action = `<span class="dg-owned-badge">รอตอบรับจากเรา</span>`;
            else if (isSent) action = `<span class="dg-owned-badge">ส่งคำขอแล้ว</span>`;
            return `<div class="dg-friend-row"><span class="dg-friend-name">${dgEsc(user.display_name)}<br><span class="dg-friend-id">Friend ID: ${user.id}</span></span>${action}</div>`;
          })
          .join("");
    } else {
      document.getElementById("dg-friend-results").innerHTML = "";
    }
    document.getElementById("dg-popular-list").innerHTML =
      `<h4 class="dg-friends-title">🏆 สวนยอดนิยม</h4>` +
      (dgPopularGardens.length
        ? dgPopularGardens
            .map((garden) => `<div class="dg-friend-row">
              <span class="dg-friend-name">${dgEsc(garden.gardenName)}<br><span class="dg-friend-id">${dgEsc(garden.display_name)} · Lv.${garden.level} · ❤️ ${garden.hearts}</span></span>
              <button type="button" class="dg-primary-btn" data-dg-view-garden="${garden.id}">ดูสวน</button>
            </div>`)
            .join("")
        : `<p class="dg-empty">ยังไม่มีสวนยอดนิยม</p>`);
  }

  function dgFriendsMessage(text) {
    const box = document.getElementById("dg-friends-message");
    if (box) box.textContent = text;
  }

  async function dgLoadFriends(showError = false) {
    try {
      const data = await api("/api/cafe-friends");
      dgFriends = {
        friends: Array.isArray(data?.friends) ? data.friends : [],
        incoming: Array.isArray(data?.incoming) ? data.incoming : [],
        sent: Array.isArray(data?.sent) ? data.sent : [],
      };
      const popular = await api("/api/garden-social/popular");
      dgPopularGardens = Array.isArray(popular?.gardens) ? popular.gardens : [];
      dgRenderFriends();
    } catch (error) {
      if (showError) dgFriendsMessage(error.message || "โหลดรายชื่อเพื่อนไม่สำเร็จ");
    }
  }

  function dgRenderVisit() {
    const content = document.getElementById("dg-visit-content");
    if (!dgVisitData) {
      content.innerHTML = `<p class="dg-empty">กำลังโหลด...</p>`;
      return;
    }
    const g = dgVisitData;
    document.getElementById("dg-visit-title").textContent = `เยี่ยมชม ${g.gardenName} ของ ${g.display_name}`;
    document.getElementById("dg-visit-heart").textContent = `${g.liked ? "❤️ กดหัวใจแล้ว" : "🤍 กดหัวใจ"} (${g.hearts || 0})`;
    content.innerHTML = `<p class="dg-preview-title">${dgEsc(g.gardenName)} · Lv.${g.level} · เจ้าของ ${dgEsc(g.display_name)}</p>
      ${dgVisitMessageText ? `<p class="dg-form-message">${dgEsc(dgVisitMessageText)}</p>` : ""}
      <div class="dg-preview-box">${dgSnapshotHtml(g)}</div>`;
  }

  async function dgOpenVisit(ownerId) {
    dgVisitId = ownerId;
    dgVisitData = null;
    dgVisitMessageText = "";
    document.getElementById("dg-visit-title").textContent = "เยี่ยมชมสวนเพื่อน";
    dgRenderVisit();
    document.getElementById("dg-visit-modal").hidden = false;
    try {
      dgVisitData = await api(`/api/garden-social/garden/${ownerId}`);
      dgRenderVisit();
    } catch (error) {
      dgVisitMessageText = error.message || "โหลดสวนนี้ไม่สำเร็จ";
      dgRenderVisit();
    }
  }

  dgGrid.addEventListener("click", (event) => {
    const tile = event.target.closest("[data-dg-tile]");
    if (!tile) return;
    dgHandleTileClick(Number(tile.dataset.dgTile));
  });

  document.getElementById("dg-seed-pouch").addEventListener("click", (event) => {
    const item = event.target.closest("[data-dg-seed]");
    if (!item) return;
    const id = item.dataset.dgSeed;
    dgSelectedSeed = dgSelectedSeed === id ? null : id;
    dgRenderSeedPouch();
    dgRenderSelectedSeedChip();
    dgShowMessage(dgSelectedSeed ? `เลือกเมล็ด ${DG_PLANT_BY_ID.get(id).name} แล้ว แตะช่องดินที่ขุดไว้เพื่อปลูก` : "ยกเลิกการเลือกเมล็ด");
  });

  document.getElementById("dg-basket").addEventListener("click", (event) => {
    const button = event.target.closest("[data-dg-sell]");
    if (!button) return;
    dgSellHarvested(button.dataset.dgSell, true);
  });

  document.getElementById("dg-sell-all").addEventListener("click", dgSellAll);

  document.getElementById("dg-water-all").addEventListener("click", dgWaterAllPlants);
  document.getElementById("dg-harvest-all").addEventListener("click", dgHarvestAllPlants);

  document.getElementById("dg-move-decor").addEventListener("click", () => {
    if (!dgSelectedPlacedUid) return;
    dgMovingDecorUid = dgSelectedPlacedUid;
    dgSelectedPlacedUid = null;
    document.getElementById("dg-decor-action-bar").hidden = true;
    dgHint("เลือกช่องใหม่ในสวนเพื่อย้ายของตกแต่งไปวาง");
    dgRenderGrid();
  });

  document.getElementById("dg-remove-decor").addEventListener("click", () => {
    if (!dgSelectedPlacedUid) return;
    const entry = dgState.placedDecor.find((item) => item.uid === dgSelectedPlacedUid);
    dgState.placedDecor = dgState.placedDecor.filter((item) => item.uid !== dgSelectedPlacedUid);
    dgSelectedPlacedUid = null;
    document.getElementById("dg-decor-action-bar").hidden = true;
    const decor = entry ? DG_DECOR_BY_ID.get(entry.id) : null;
    dgShowMessage(`${decor ? decor.name : "ของตกแต่ง"} ถูกเก็บเข้าคลังแล้ว`, true);
    dgSaveState();
    dgRenderAll();
  });

  document.getElementById("dg-cancel-decor").addEventListener("click", () => {
    dgSelectedPlacedUid = null;
    dgMovingDecorUid = null;
    dgPendingDecorId = null;
    document.getElementById("dg-decor-action-bar").hidden = true;
    dgHint("");
    dgRenderGrid();
  });

  document.getElementById("dg-open-shop").addEventListener("click", () => dgOpenShop("seed"));
  document.getElementById("dg-open-decor").addEventListener("click", dgOpenDecorInventory);
  document.getElementById("dg-open-levels").addEventListener("click", () => {
    dgRenderLevelList();
    document.getElementById("dg-level-modal").hidden = false;
  });
  document.getElementById("dg-open-friends").addEventListener("click", () => {
    dgFriendsMessage("");
    document.getElementById("dg-friends-modal").hidden = false;
    dgLoadFriends(true);
  });
  document.getElementById("dg-open-showcase").addEventListener("click", () => {
    document.getElementById("dg-showcase-modal").hidden = false;
    document.getElementById("dg-showcase-message").textContent = "";
    dgRefreshShowcase();
  });

  function dgOpenTutorial(firstTime) {
    const modal = document.getElementById("dg-tutorial-modal");
    document.getElementById("dg-tutorial-title").textContent = firstTime ? "ยินดีต้อนรับสู่ Dreamy Garden" : "วิธีเล่น Dreamy Garden";
    document.getElementById("dg-tutorial-start").textContent = firstTime ? "เริ่มเล่นเลย" : "เข้าใจแล้ว";
    const skipBtn = modal.querySelector('[data-dg-close="dg-tutorial-modal"]');
    if (skipBtn) skipBtn.textContent = firstTime ? "ข้ามก่อน" : "ปิด";
    modal.hidden = false;
  }

  document.getElementById("dg-open-guide").addEventListener("click", () => dgOpenTutorial(false));
  document.getElementById("dg-help-btn").addEventListener("click", () => dgOpenTutorial(false));
  document.getElementById("dg-tutorial-start").addEventListener("click", () => {
    dgState.tutorialSeen = true;
    dgSaveState();
    document.getElementById("dg-tutorial-modal").hidden = true;
  });

  document.getElementById("dg-shop-tabs").addEventListener("click", (event) => {
    const tab = event.target.closest("[data-dg-shop-tab]");
    if (!tab) return;
    dgShopTab = tab.dataset.dgShopTab;
    dgShopStatus("");
    dgRenderShopTabs();
    dgRenderShopContent();
  });

  document.getElementById("dg-shop-content").addEventListener("click", (event) => {
    const seedBtn = event.target.closest("[data-dg-buy-seed]");
    if (seedBtn) {
      dgBuysSeed(seedBtn.dataset.dgBuySeed);
      dgRenderShopContent();
      dgRefreshShopWallet();
      return;
    }
    const decorBtn = event.target.closest("[data-dg-buy-decor]");
    if (decorBtn) {
      dgBuyDecor(decorBtn.dataset.dgBuyDecor);
      dgRenderShopContent();
      dgRefreshShopWallet();
      return;
    }
    const toolBtn = event.target.closest("[data-dg-buy-tool]");
    if (toolBtn) {
      dgBuyTool(toolBtn.dataset.dgBuyTool);
      dgRenderShopContent();
      dgRefreshShopWallet();
    }
  });

  document.getElementById("dg-decor-inventory").addEventListener("click", (event) => {
    const button = event.target.closest("[data-dg-place-decor]");
    if (!button) return;
    dgPendingDecorId = button.dataset.dgPlaceDecor;
    dgMovingDecorUid = null;
    dgSelectedPlacedUid = null;
    document.getElementById("dg-decor-modal").hidden = true;
    const decor = DG_DECOR_BY_ID.get(dgPendingDecorId);
    dgShowMessage(`เลือก ${decor ? decor.name : "ของตกแต่ง"} แล้ว แตะช่องว่างในสวนเพื่อวาง`);
    dgHint("กำลังโหมดวางของตกแต่ง: แตะช่องในสวนที่ต้องการวาง");
    dgRenderGrid();
  });

  document.getElementById("dg-friend-search-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const q = document.getElementById("dg-friend-search-input").value.trim();
    if (!q) {
      dgFriendsMessage("พิมพ์ชื่อผู้เล่นหรือ Friend ID ก่อนค้นหา");
      return;
    }
    try {
      const result = await api("/api/cafe-friends/search?q=" + encodeURIComponent(q));
      dgSearchResults = Array.isArray(result?.results) ? result.results : [];
      dgFriendsMessage(dgSearchResults.length ? "" : "ไม่พบผู้เล่นนี้");
      dgRenderFriends();
    } catch (error) {
      dgFriendsMessage(error.message || "ค้นหาไม่สำเร็จ");
    }
  });

  document.getElementById("dg-friends-modal").addEventListener("click", async (event) => {
    const friendBtn = event.target.closest("[data-dg-friend-action]");
    if (friendBtn) {
      const action = friendBtn.dataset.dgFriendAction;
      const friendId = Number(friendBtn.dataset.friendId);
      try {
        if (action === "request") {
          const res = await api("/api/cafe-friends/request", { method: "POST", body: { friend_id: friendId } });
          dgFriendsMessage(res?.status === "accepted" ? "เป็นเพื่อนกันแล้ว!" : "ส่งคำขอเป็นเพื่อนแล้ว");
          await dgLoadFriends();
        } else if (action === "accept") {
          await api("/api/cafe-friends/accept", { method: "POST", body: { friend_id: friendId } });
          dgFriendsMessage("ตอบรับคำขอเป็นเพื่อนแล้ว!");
          await dgLoadFriends();
        } else if (action === "visit") {
          document.getElementById("dg-friends-modal").hidden = true;
          dgOpenVisit(friendId);
        }
      } catch (error) {
        dgFriendsMessage(error.message || "ทำรายการไม่สำเร็จ");
      }
      return;
    }
    const viewBtn = event.target.closest("[data-dg-view-garden]");
    if (viewBtn) {
      document.getElementById("dg-friends-modal").hidden = true;
      dgOpenVisit(Number(viewBtn.dataset.dgViewGarden));
    }
  });

  document.getElementById("dg-visit-heart").addEventListener("click", async () => {
    if (!dgVisitId) return;
    try {
      const result = await api(`/api/garden-social/heart/${dgVisitId}`, { method: "POST" });
      if (dgVisitData) {
        dgVisitData.hearts = result.hearts;
        dgVisitData.liked = result.liked;
      }
      dgVisitMessageText = result.liked ? "ส่งหัวใจให้สวนนี้แล้ว ❤️" : "ยกเลิกหัวใจแล้ว";
      dgRenderVisit();
    } catch (error) {
      dgVisitMessageText = error.message || "กดหัวใจไม่สำเร็จ";
      dgRenderVisit();
    }
  });

  document.getElementById("dg-save-garden-name").addEventListener("click", async () => {
    const name = document.getElementById("dg-garden-name-input").value.trim();
    if (!name) {
      document.getElementById("dg-showcase-message").textContent = "กรุณาตั้งชื่อสวนก่อนบันทึก";
      return;
    }
    try {
      await dgFlushSave();
      const result = await api("/api/garden-social/me", { method: "PUT", body: { gardenName: name } });
      dgState.gardenName = result.gardenName || name;
      dgSaveState();
      document.getElementById("dg-showcase-message").textContent = "บันทึกชื่อสวนและโชว์สวนเรียบร้อยแล้ว";
      dgRenderAll();
      dgRefreshShowcase();
    } catch (error) {
      document.getElementById("dg-showcase-message").textContent = error.message || "บันทึกชื่อสวนไม่สำเร็จ";
    }
  });

  document.getElementById("dg-garden-switch").addEventListener("click", (event) => {
    const switchBtn = event.target.closest("[data-dg-switch-garden]");
    if (switchBtn) {
      const gardenId = switchBtn.dataset.dgSwitchGarden;
      if (!dgState.unlockedGardens.includes(gardenId)) return;
      dgState.currentGarden = gardenId;
      if (!dgState.gardenTiles[gardenId]) dgState.gardenTiles[gardenId] = {};
      dgSelectedPlacedUid = null;
      dgPendingDecorId = null;
      dgMovingDecorUid = null;
      document.getElementById("dg-decor-action-bar").hidden = true;
      dgShowMessage(`ย้ายมาที่ ${DG_GARDEN_BY_ID.get(gardenId).name} แล้ว`, true);
      dgSaveState();
      dgRenderAll();
      dgRefreshShowcase();
      return;
    }
    const unlockBtn = event.target.closest("[data-dg-unlock-garden]");
    if (unlockBtn) {
      const gardenId = unlockBtn.dataset.dgUnlockGarden;
      const garden = DG_GARDEN_BY_ID.get(gardenId);
      if (!garden || dgState.unlockedGardens.includes(gardenId)) return;
      if (dgState.level < garden.level) {
        document.getElementById("dg-showcase-message").textContent = `สวนนี้ปลดล็อกที่เลเวล ${garden.level}`;
        return;
      }
      if (dgState.coins < garden.cost) {
        document.getElementById("dg-showcase-message").textContent = `เหรียญไม่พอ ต้องใช้ ${garden.cost} เหรียญ`;
        return;
      }
      dgState.coins -= garden.cost;
      dgState.unlockedGardens.push(gardenId);
      dgState.gardenTiles[gardenId] = {};
      dgState.currentGarden = gardenId;
      document.getElementById("dg-showcase-message").textContent = `ปลดล็อก ${garden.name} แล้ว!`;
      dgShowMessage(`ปลดล็อก ${garden.name} แล้ว!`, true);
      dgSaveState();
      dgRenderAll();
      dgRefreshShowcase();
    }
  });

  document.getElementById("dg-discovery-close").addEventListener("click", () => {
    document.getElementById("dg-discovery-toast").hidden = true;
  });

  document.getElementById("dg-levelup-close").addEventListener("click", () => {
    document.getElementById("dg-levelup-toast").hidden = true;
    clearTimeout(dgLevelUpTimer);
  });

  window.addEventListener("pagehide", dgFlushSaveOnLeave);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) dgFlushSaveOnLeave();
  });

  document.querySelectorAll("[data-dg-close]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.dgClose;
      const modal = document.getElementById(id);
      if (modal) modal.hidden = true;
      if (id === "dg-tutorial-modal" && !dgState.tutorialSeen) {
        dgState.tutorialSeen = true;
        dgSaveState();
      }
    });
  });

  document.querySelectorAll(".dg-modal").forEach((modal) => {
    modal.addEventListener("click", (event) => {
      if (event.target !== modal) return;
      modal.hidden = true;
      if (modal.id === "dg-tutorial-modal" && !dgState.tutorialSeen) {
        dgState.tutorialSeen = true;
        dgSaveState();
      }
    });
  });

  async function dgLoadState() {
    try {
      const result = await api("/api/garden-state");
      dgState = dgNormalizeState(result?.state);
    } catch {
      dgState = dgDefaultState();
    }
    dgEnsureDaily();
    const ownedSeeds = Object.keys(dgState.seeds).filter((id) => dgState.seeds[id] > 0);
    dgSelectedSeed = ownedSeeds.includes("daisy") ? "daisy" : ownedSeeds[0] || null;
    dgRenderAll();
    if (!dgState.tutorialSeen) dgOpenTutorial(true);
  }

  dgLoadState();
  setInterval(() => {
    if (!document.hidden) dgRenderGrid();
  }, 1500);
}

// ---------- ตัวเลือกภาษา (i18n) ----------

const I18N_LANGS = [
  { code: "th", label: "🇹🇭 ไทย", htmlLang: "th" },
  { code: "en", label: "🇬🇧 English", htmlLang: "en" },
  { code: "zh", label: "🇨🇳 中文", htmlLang: "zh-CN" },
  { code: "ja", label: "🇯🇵 日本語", htmlLang: "ja" },
  { code: "ko", label: "🇰🇷 한국어", htmlLang: "ko" },
  { code: "fr", label: "🇫🇷 Français", htmlLang: "fr" },
  { code: "es", label: "🇪🇸 Español", htmlLang: "es" },
  { code: "de", label: "🇩🇪 Deutsch", htmlLang: "de" },
  { code: "vi", label: "🇻🇳 Tiếng Việt", htmlLang: "vi" },
  { code: "id", label: "🇮🇩 Bahasa Indonesia", htmlLang: "id" },
  { code: "ru", label: "🇷🇺 Русский", htmlLang: "ru" },
];
const I18N_INDEX = { en: 0, zh: 1, ja: 2, ko: 3 };
const I18N_EXTRA_INDEX = { fr: 0, es: 1, de: 2, vi: 3, id: 4, ru: 5 };
const I18N_DAYS = {
  "อาทิตย์": ["Sunday", "星期日", "日曜日", "일요일"],
  "จันทร์": ["Monday", "星期一", "月曜日", "월요일"],
  "อังคาร": ["Tuesday", "星期二", "火曜日", "화요일"],
  "พุธ": ["Wednesday", "星期三", "水曜日", "수요일"],
  "พฤหัส": ["Thursday", "星期四", "木曜日", "목요일"],
  "จ.": ["Mon", "一", "月", "월"],
  "อ.": ["Tue", "二", "火", "화"],
  "พ.": ["Wed", "三", "水", "수"],
  "พฤ.": ["Thu", "四", "木", "목"],
  "ศ.": ["Fri", "五", "金", "금"],
  "ส.": ["Sat", "六", "土", "토"],
  "อา.": ["Sun", "日", "日", "일"],
};

const I18N_WORDS = {
  "ตาราง & การบ้าน": ["Calendar & Homework", "日历与作业", "カレンダーと宿題", "달력 및 숙제"],
  "ห้องอ่านหนังสือ": ["Study Room", "自习室", "勉強部屋", "공부방"],
  "โน้ตกำลังใจ": ["Encouragement Notes", "鼓励便签", "やる気メモ", "응원 메모"],
  "งานกลุ่ม": ["Group Work", "小组作业", "グループワーク", "모둠 과제"],
  "เกมต่างๆ": ["Games", "游戏", "ゲーム", "게임"],
  "เลือกเกมที่อยากเล่นได้เลย": ["Choose a game to play", "选择想玩的游戏", "遊びたいゲームを選ぼう", "하고 싶은 게임을 골라 보세요"],
  "ปลูกดอกไม้ รดน้ำ เก็บผีเสื้อและดาว ตกแต่งสวนด้วยน้ำพุ และปลดล็อกสวนใหม่": ["Plant flowers, water them, collect butterflies and stars, decorate with a fountain, and unlock new gardens", "种花、浇水、收集蝴蝶和星星、用喷泉装饰花园并解锁新花园", "花を植えて水やりし、蝶と星を集め、噴水で飾って新しい庭を解放しよう", "꽃을 심고 물을 주고 나비와 별을 모으고 분수로 꾸미고 새 정원을 잠금 해제하세요"],
  "สวนแห่งความฝัน — ปลูกดอกไม้ รดน้ำ เก็บผีเสื้อและดาว ตกแต่งสวนด้วยน้ำพุและของน่ารัก ๆ": ["Dream My Garden — plant flowers, water them, collect butterflies and stars, and decorate with a fountain and cute items", "梦幻花园——种花、浇水、收集蝴蝶和星星，用喷泉和可爱装饰布置花园", "夢のガーデン — 花を植えて水をやり、蝶や星を集め、噴水やかわいい雑貨で庭を飾ろう", "꿈의 정원 — 꽃을 심고 물을 주고 나비와 별을 모으고 분수와 귀여운 소품으로 꾸며요"],
  "สวนของฉัน": ["My Garden", "我的花园", "わたしの庭", "내 정원"],
  "เลือกเมล็ดดอกไม้": ["Choose Flower Seeds", "选择花种", "花の種を選ぶ", "꽃씨 선택"],
  "สะสมผีเสื้อ": ["Butterfly Collection", "蝴蝶收藏", "蝶のコレクション", "나비 컬렉션"],
  "ตกแต่งสวน": ["Decorate Garden", "装饰花园", "庭の飾りつけ", "정원 꾸미기"],
  "เลเวล": ["Level", "等级", "レベル", "레벨"],
  "ดาว": ["Stars", "星星", "星", "별"],
  "ผีเสื้อสะสม": ["Butterflies", "蝴蝶", "蝶", "나비"],
  "สวนที่ปลดล็อก": ["Gardens unlocked", "已解锁花园", "解放した庭", "잠금 해제한 정원"],
  "เกมวางบล็อกสีพาสเทลสุดน่ารัก วางบล็อกให้เต็มแถวหรือคอลัมน์เพื่อลบและทำคะแนน": ["A cute pastel block puzzle. Fill rows or columns to clear them and score points.", "可爱的粉彩方块拼图。填满行或列即可消除并得分。", "かわいいパステルのブロックパズル。行や列を埋めて消してスコアを稼ごう。", "귀여운 파스텔 블록 퍼즐. 행이나 열을 채워 지우고 점수를 얻으세요."],
  "เล่นสบาย ๆ เหมาะกับมือใหม่": ["Relaxed play, great for beginners", "轻松玩法，适合新手", "初心者にもおすすめののんびりモード", "초보자에게 좋은 편안한 플레이"],
  "ความท้าทายระดับปกติ": ["A balanced normal challenge", "普通难度的挑战", "ふつうの難易度に挑戦", "적당한 난이도의 도전"],
  "บล็อกใหญ่ขึ้น ลุ้นคะแนนคูณพิเศษ": ["Bigger blocks and bonus score multiplier", "更大的方块和额外得分倍率", "大きなブロックとスコア倍率アップ", "더 큰 블록과 추가 점수 배율"],
  "คะแนนสูงสุดของคุณ:": ["Your high score:", "你的最高分：", "あなたのハイスコア：", "내 최고 점수:"],
  "วิธีเล่น": ["How to Play", "玩法说明", "遊び方", "플레이 방법"],
  "คะแนน": ["Score", "得分", "スコア", "점수"],
  "คะแนนสูงสุด": ["High Score", "最高分", "ハイスコア", "최고 점수"],
  "โหมด": ["Mode", "模式", "モード", "모드"],
  "เริ่มเกมใหม่": ["New Game", "新游戏", "新しいゲーム", "새 게임"],
  "หยุดชั่วคราว": ["Pause", "暂停", "一時停止", "일시정지"],
  "หยุดเกมชั่วคราว": ["Game Paused", "游戏已暂停", "ゲームを一時停止中", "게임 일시정지"],
  "พักก่อนได้ตามสบาย แล้วค่อยเล่นต่อนะ": ["Take a break and continue whenever you are ready.", "休息一下，准备好再继续吧。", "ひと休みして、準備ができたら続けよう。", "잠시 쉬었다가 준비되면 계속하세요."],
  "เล่นต่อ": ["Resume", "继续", "続きをプレイ", "계속하기"],
  "คะแนนของคุณ:": ["Your score:", "你的得分：", "あなたのスコア：", "내 점수:"],
  "เล่นอีกครั้ง": ["Play Again", "再玩一次", "もう一度プレイ", "다시 하기"],
  "กลับหน้าเริ่มต้น": ["Back to Start", "返回开始页", "開始画面へ戻る", "시작 화면으로"],
  "ลากบล็อกไปวาง หรือแตะเลือกบล็อกแล้วแตะช่องบนกระดาน": ["Drag a block to place it, or tap a block and then tap a board cell.", "拖动方块放置，或点选方块后再点击棋盘格子。", "ブロックをドラッグして置くか、ブロックを選んでマスをタップ。", "블록을 끌어 놓거나 블록을 선택한 뒤 칸을 탭하세요."],
  "คาเฟ่น่ารัก ๆ ของเรา — รับออเดอร์ ชงเครื่องดื่ม ทำขนม ตกแต่งร้าน และจ้างพนักงาน": ["Our cute little cafe — take orders, make drinks and desserts, decorate, and hire staff", "我们可爱的小咖啡馆——接单、制作饮品和甜点、装饰店铺并雇佣员工", "かわいいカフェ — 注文を受けてドリンクやスイーツを作り、お店を飾ってスタッフを雇おう", "우리 귀여운 카페 — 주문 받고 음료와 디저트 만들고 가게 꾸미고 직원 채용하기"],
  "เงินในร้าน": ["Shop coins", "店内金币", "お店のコイン", "가게 코인"],
  "ออเดอร์ที่เสิร์ฟ": ["Orders served", "已完成订单", "提供した注文", "제공한 주문"],
  "พนักงาน": ["Staff", "员工", "スタッフ", "직원"],
  "ออเดอร์ลูกค้า": ["Customer Order", "顾客订单", "お客さんの注文", "고객 주문"],
  "ออเดอร์ใหม่": ["New Order", "新订单", "新しい注文", "새 주문"],
  "เสิร์ฟออเดอร์": ["Serve Order", "上餐", "注文を提供", "주문 제공"],
  "ชงเครื่องดื่มและขนม": ["Make Drinks & Desserts", "制作饮品和甜点", "ドリンクとスイーツ作り", "음료와 디저트 만들기"],
  "ร้านของเรา": ["Our Cafe", "我们的咖啡馆", "私たちのカフェ", "우리 카페"],
  "สะสมเมนู": ["Menu Collection", "菜单收藏", "メニューコレクション", "메뉴 컬렉션"],
  "ตกแต่งร้าน": ["Decorate Cafe", "装饰店铺", "お店の飾りつけ", "가게 꾸미기"],
  "จ้างพนักงาน": ["Hire Staff", "雇佣员工", "スタッフを雇う", "직원 채용"],
  "เครื่องดื่ม": ["Drinks", "饮品", "ドリンク", "음료"],
  "ขนม": ["Desserts", "甜点", "スイーツ", "디저트"],
  "ยังไม่ได้เลือกเครื่องดื่มและขนม": ["No items selected yet", "还没有选择饮品和甜点", "まだドリンクとスイーツを選んでいません", "아직 음료와 디저트를 선택하지 않았어요"],
  "เมนูพื้นฐาน": ["Starter menu", "基础菜单", "基本メニュー", "기본 메뉴"],
  "ปลดล็อกแล้ว": ["Unlocked", "已解锁", "解放済み", "잠금 해제됨"],
  "ตกแต่งแล้ว": ["Decorated", "已装饰", "飾りつけ済み", "장식 완료"],
  "จ้างแล้ว": ["Hired", "已雇佣", "雇用済み", "채용됨"],
  "เข้าสู่ระบบ": ["Log In", "登录", "ログイン", "로그인"],
  "โปรไฟล์": ["Profile", "个人资料", "プロフィール", "프로필"],
  "เข้าสู่หน้าเว็บ": ["Enter Site", "进入网站", "サイトへ入る", "사이트 들어가기"],
  "บัญชีผู้ใช้": ["Account", "账户", "アカウント", "계정"],
  "กรุณาสมัครสมาชิกหรือเข้าสู่ระบบก่อนเข้าใช้งานเว็บไซต์": ["Please sign up or log in before using the website", "请先注册或登录后再使用网站", "ウェブサイトを使う前に新規登録またはログインしてください", "웹사이트를 이용하기 전에 회원가입 또는 로그인을 해주세요"],
  "สมัครสมาชิก": ["Sign Up", "注册", "新規登録", "회원가입"],
  "ลืมรหัสผ่าน": ["Forgot Password", "忘记密码", "パスワードを忘れた", "비밀번호 찾기"],
  "อีเมล": ["Email", "邮箱", "メール", "이메일"],
  "รหัสผ่าน": ["Password", "密码", "パスワード", "비밀번호"],
  "ชื่อที่แสดง": ["Display Name", "显示名称", "表示名", "표시 이름"],
  "เช่น มะปราง": ["e.g. Maprang", "例如：Mali", "例：さくら", "예: 지수"],
  "รหัสผ่าน (อย่างน้อย 8 ตัวอักษร)": ["Password (at least 8 characters)", "密码（至少8个字符）", "パスワード（8文字以上）", "비밀번호 (8자 이상)"],
  "ยืนยันรหัสผ่าน": ["Confirm Password", "确认密码", "パスワード確認", "비밀번호 확인"],
  "อีเมลที่สมัครไว้": ["Registered Email", "注册邮箱", "登録メールアドレス", "가입 이메일"],
  "ขอรหัสตั้งรหัสผ่านใหม่": ["Request Reset Code", "获取重置验证码", "再設定コードを送る", "재설정 코드 받기"],
  "กรอกรหัส 6 หลักที่ระบบแสดง แล้วตั้งรหัสผ่านใหม่ (รหัสหมดอายุใน 15 นาที)": ["Enter the 6-digit code shown, then set a new password (code expires in 15 minutes)", "输入显示的6位验证码，然后设置新密码（验证码15分钟内有效）", "表示された6桁コードを入力して新しいパスワードを設定してください（コードは15分で期限切れ）", "표시된 6자리 코드를 입력하고 새 비밀번호를 설정하세요 (코드는 15분 후 만료)"],
  "รหัส 6 หลัก": ["6-digit Code", "6位验证码", "6桁コード", "6자리 코드"],
  "รหัสผ่านใหม่ (อย่างน้อย 8 ตัวอักษร)": ["New Password (at least 8 characters)", "新密码（至少8个字符）", "新しいパスワード（8文字以上）", "새 비밀번호 (8자 이상)"],
  "ยืนยันรหัสผ่านใหม่": ["Confirm New Password", "确认新密码", "新しいパスワード確認", "새 비밀번호 확인"],
  "ตั้งรหัสผ่านใหม่": ["Set New Password", "设置新密码", "パスワード再設定", "새 비밀번호 설정"],
  "รหัสผ่านถูกเข้ารหัสแบบ PBKDF2 และเก็บเซสชันในคุกกี้ HttpOnly": ["Passwords are hashed with PBKDF2 and sessions use HttpOnly cookies", "密码使用PBKDF2加密，会话保存在HttpOnly Cookie中", "パスワードはPBKDF2で暗号化し、セッションはHttpOnly Cookieに保存します", "비밀번호는 PBKDF2로 암호화되고 세션은 HttpOnly 쿠키에 저장됩니다"],
  "โปรไฟล์ส่วนตัว": ["My Profile", "个人资料", "マイプロフィール", "내 프로필"],
  "กำลังโหลด...": ["Loading...", "加载中...", "読み込み中...", "불러오는 중..."],
  "โรงเรียน": ["School", "学校", "学校", "학교"],
  "ระดับชั้น": ["Grade", "年级", "学年", "학년"],
  "แก้ไขข้อมูลส่วนตัว": ["Edit Profile", "编辑个人资料", "プロフィール編集", "프로필 편집"],
  "อวาตาร์ (อีโมจิ)": ["Avatar (Emoji)", "头像（表情符号）", "アバター（絵文字）", "아바타 (이모지)"],
  "เช่น ม.2": ["e.g. Grade 8", "例如：初二", "例：中2", "예: 중2"],
  "แนะนำตัวสั้น ๆ": ["Short Bio", "简短介绍", "自己紹介", "짧은 소개"],
  "เขียนอะไรเกี่ยวกับตัวเองสั้น ๆ ก็ได้": ["Write a short introduction about yourself", "简单介绍一下自己吧", "自分のことを短く書いてみよう", "자신을 짧게 소개해 보세요"],
  "บันทึกข้อมูล": ["Save Changes", "保存资料", "保存する", "저장"],
  "เปลี่ยนรหัสผ่าน": ["Change Password", "修改密码", "パスワード変更", "비밀번호 변경"],
  "รหัสผ่านปัจจุบัน": ["Current Password", "当前密码", "現在のパスワード", "현재 비밀번호"],
  "ออกจากระบบ": ["Log Out", "退出登录", "ログアウト", "로그아웃"],
  "การบ้าน": ["Homework", "作业", "宿題", "숙제"],
  "ชื่อการบ้าน": ["Homework title", "作业名称", "宿題の名前", "숙제 이름"],
  "วันส่งงาน": ["Due Date", "提交日期", "提出期限", "제출일"],
  "วันสอบ": ["Exam Date", "考试日期", "試験日", "시험일"],
  "เพิ่ม": ["Add", "添加", "追加", "추가"],
  "ตารางเรียนประจำสัปดาห์": ["Weekly Class Schedule", "每周课程表", "週間時間割", "주간 시간표"],
  "คาบ / เวลา": ["Period / Time", "节次 / 时间", "時限 / 時間", "교시 / 시간"],
  "พักเที่ยง": ["Lunch Break", "午休", "昼休み", "점심시간"],
  "พักกลางวัน": ["Lunch Break", "午餐时间", "昼休み", "점심시간"],
  "เริ่มอ่าน": ["Start Reading", "开始阅读", "読書開始", "읽기 시작"],
  "พัก": ["Pause", "暂停", "一時停止", "일시정지"],
  "บันทึก": ["Save", "保存", "保存", "저장"],
  "กองไฟความขยัน (วันละ 30 นาที)": ["Diligence Bonfire (30 min/day)", "勤奋篝火（每天30分钟）", "やる気の焚き火（1日30分）", "열정 모닥불 (하루 30분)"],
  "สรุปเวลาอ่านในสัปดาห์": ["Weekly Reading Summary", "本周阅读总结", "今週の読書まとめ", "주간 독서 요약"],
  "เขียนความประทับใจในตัวเองและการอ่านหนังสือในสัปดาห์นี้...": ["Write something encouraging about yourself and your reading this week...", "写下本周对自己的鼓励和阅读感想...", "今週の自分への励ましや読書の感想を書こう...", "이번 주 자신과 독서에 대한 응원을 적어 보세요..."],
  "แปะโน้ต": ["Post Note", "贴上便签", "メモを貼る", "메모 붙이기"],
  "งานกลุ่มของเรา": ["Our Group Work", "我们的小组作业", "みんなのグループワーク", "우리 모둠 과제"],
  "ชื่องาน": ["Task Title", "任务名称", "課題名", "과제 이름"],
  "เช่น ทำสไลด์นำเสนอ": ["e.g. Make presentation slides", "例如：制作演示文稿", "例：スライド作成", "예: 발표 슬라이드 만들기"],
  "รายวิชา": ["Subject", "科目", "教科", "과목"],
  "เช่น คณิตศาสตร์": ["e.g. Mathematics", "例如：数学", "例：数学", "예: 수학"],
  "ผู้รับผิดชอบงาน": ["Owner", "负责人", "担当者", "담당자"],
  "ชื่อสมาชิกในกลุ่ม": ["Group member name", "小组成员姓名", "グループメンバー名", "모둠원 이름"],
  "วันกำหนดส่ง": ["Due Date", "截止日期", "締め切り", "마감일"],
  "รายละเอียดงาน": ["Task Details", "任务详情", "課題の詳細", "과제 상세"],
  "เขียนรายละเอียดของงานกลุ่ม": ["Describe the group task", "写下小组作业的详细内容", "グループ課題の内容を書く", "모둠 과제 내용을 적어 주세요"],
  "เพิ่มงาน": ["Add Task", "添加任务", "課題を追加", "과제 추가"],
  "ยังไม่ได้มอบหมาย": ["Unassigned", "未分配", "未担当", "미배정"],
  "ยังไม่มีงานกลุ่ม เพิ่มงานแรกได้เลย": ["No group tasks yet. Add your first task!", "还没有小组作业，添加第一个吧！", "グループ課題はまだありません。最初の課題を追加しよう！", "아직 모둠 과제가 없어요. 첫 과제를 추가해 보세요!"],
  "ยังไม่มีขั้นตอนย่อย เพิ่มขั้นตอนได้ไม่จำกัด แล้วติ๊กเมื่อทำเสร็จ เปอร์เซ็นต์จะคำนวณให้เอง": ["No sub-steps yet. Add as many as you like, check them off when done, and progress is calculated automatically.", "还没有子步骤。可以添加任意步骤，完成后勾选，系统会自动计算进度。", "サブステップはまだありません。いくつでも追加でき、完了したらチェックすると進捗が自動計算されます。", "세부 단계가 없어요. 원하는 만큼 추가하고 완료하면 체크하세요. 진행률은 자동 계산됩니다."],
  "ติ๊กว่าขั้นตอนนี้เสร็จแล้ว": ["Mark this step as done", "勾选此步骤已完成", "このステップを完了にする", "이 단계를 완료로 표시"],
  "เสร็จครบทุกขั้นตอนแล้ว!": ["All steps completed!", "所有步骤都完成了！", "すべてのステップが完了！", "모든 단계를 완료했어요!"],
  "งานที่ยังเหลือ": ["Remaining tasks", "剩余工作", "残っている作業", "남은 작업"],
  "ขั้นตอนย่อย": ["Sub-steps", "子步骤", "サブステップ", "세부 단계"],
  "เช่น หาข้อมูล / ทำสไลด์ / ส่งไฟล์": ["e.g. Research / Make slides / Submit file", "例如：查找资料 / 制作幻灯片 / 提交文件", "例：調べる / スライド作成 / ファイル提出", "예: 자료 조사 / 슬라이드 제작 / 파일 제출"],
  "ผู้รับผิดชอบขั้นตอน": ["Step owner", "步骤负责人", "ステップ担当者", "단계 담당자"],
  "ชื่อสมาชิก": ["Member name", "成员姓名", "メンバー名", "멤버 이름"],
  "เพิ่มขั้นตอน": ["Add Step", "添加步骤", "ステップ追加", "단계 추가"],
  "ความคืบหน้ารวมทั้งกลุ่ม": ["Overall group progress", "小组合计进度", "グループ全体の進捗", "모둠 전체 진행률"],
  "ลบ": ["Delete", "删除", "削除", "삭제"],
  "เกมต่อภาพความรู้": ["Knowledge Jigsaw", "知识拼图", "知識パズル", "지식 직소"],
  "เลือกหมวดหมู่และระดับความยาก แล้วกดปุ่ม \"เริ่มเกม\" — หนึ่งเกมมีเวลา 30 นาที และกรอกคะแนนเองได้ที่ช่องคะแนน": ["Choose a category and difficulty, then press \"Start Game\" — each game lasts 30 minutes and you can enter your score manually.", "选择分类和难度后点击“开始游戏”——每局30分钟，可在分数栏自行填写分数。", "カテゴリーと難易度を選んで「ゲーム開始」を押してください。1回30分で、スコアは自分で入力できます。", "카테고리와 난이도를 고른 뒤 \"게임 시작\"을 누르세요. 한 게임은 30분이며 점수는 직접 입력할 수 있어요."],
  "กดปุ่ม \"เริ่มเกม\" หรือกดตรงนี้": ["Press \"Start Game\" or tap here", "点击“开始游戏”或点这里", "「ゲーム開始」を押すか、ここをタップ", "\"게임 시작\"을 누르거나 여기를 탭하세요"],
  "เพื่อเริ่มต่อภาพ": ["to start the puzzle", "开始拼图", "パズルを始める", "퍼즐 시작"],
  "เริ่มเกม": ["Start Game", "开始游戏", "ゲーム開始", "게임 시작"],
  "คำใบ้ (เหลือ 3)": ["Hint (3 left)", "提示（剩3次）", "ヒント（残り3）", "힌트 (3회 남음)"],
  "สลับชิ้นใหม่": ["Shuffle Pieces", "重新打乱", "ピースをシャッフル", "조각 섞기"],
  "เก่งมาก! ต่อสำเร็จ": ["Great job! Puzzle complete", "太棒了！拼图完成", "すごい！完成しました", "잘했어요! 퍼즐 완성"],
  "เล่นอีกครั้ง": ["Play Again", "再玩一次", "もう一度プレイ", "다시 하기"],
  "สุ่มภาพใหม่": ["Random New Picture", "随机换图", "ランダムに新しい画像", "새 이미지 랜덤"],
  "เวลาที่เหลือ": ["Time Left", "剩余时间", "残り時間", "남은 시간"],
  "คะแนน (กรอกเอง)": ["Score (enter manually)", "分数（自己填写）", "スコア（入力）", "점수 (직접 입력)"],
  "ต่อถูกแล้ว": ["Correct Pieces", "已拼对", "正しく配置", "맞춘 조각"],
  "สลับไปแล้ว": ["Moves Made", "已移动", "移動回数", "이동 횟수"],
  "หมวดหมู่": ["Category", "分类", "カテゴリー", "카테고리"],
  "ระดับความยาก": ["Difficulty", "难度", "難易度", "난이도"],
  "ง่าย 3×2": ["Easy 3×2", "简单 3×2", "かんたん 3×2", "쉬움 3×2"],
  "ปกติ 4×3": ["Normal 4×3", "普通 4×3", "ふつう 4×3", "보통 4×3"],
  "ยาก 6×4": ["Hard 6×4", "困难 6×4", "むずかしい 6×4", "어려움 6×4"],
  "วิธีเล่นเกมจิ๊กซอว์": ["How to Play Jigsaw", "拼图玩法", "パズルの遊び方", "직소 퍼즐 방법"],
  "จิ๊กซอว์คือเกมต่อภาพ ภาพหนึ่งถูกตัดเป็นชิ้น ๆ แล้วสลับตำแหน่งกันไว้ หน้าที่ของเราคือสลับชิ้นกลับให้กลายเป็นภาพเดิมให้ไวที่สุด": ["Jigsaw is a picture puzzle. A picture is cut into pieces and shuffled. Swap the pieces back to the original picture as fast as you can.", "拼图是把一张图片切成小块并打乱位置的游戏，任务是在最快时间内把小块换回原图。", "ジグソーパズルは、絵をピースに切ってシャッフルしたゲームです。できるだけ早く元の絵に戻しましょう。", "직소 퍼즐은 그림을 조각으로 잘라 섞어 놓은 게임입니다. 최대한 빨리 원래 그림으로 되돌려 놓으세요."],
  "เลือกหมวดหมู่ ภาพความรู้ และระดับความยาก (ง่าย 3×2, ปกติ 4×3, ยาก 6×4) แล้วกดปุ่ม \"เริ่มเกม\" นาฬิกาจะเริ่มนับถอยหลังจาก 30:00 ทันที": ["Choose a category, knowledge picture, and difficulty (Easy 3×2, Normal 4×3, Hard 6×4), then press \"Start Game\". The timer immediately counts down from 30:00.", "选择分类、知识图片和难度（简单3×2、普通4×3、困难6×4），然后点击“开始游戏”，计时器会立即从30:00开始倒计时。", "カテゴリー、知識画像、難易度（かんたん3×2、ふつう4×3、むずかしい6×4）を選んで「ゲーム開始」を押すと、30:00からカウントダウンが始まります。", "카테고리, 지식 그림, 난이도(쉬움 3×2, 보통 4×3, 어려움 6×4)를 고른 뒤 \"게임 시작\"을 누르면 30:00부터 타이머가 시작됩니다."],
  "กดชิ้นแรก แล้วกดชิ้นที่สอง ชิ้นทั้งสองจะสลับที่กันทันที ดู \"ภาพต้นฉบับ\" ข้าง ๆ เป็นแนวทางได้": ["Tap the first piece, then the second piece. They swap immediately. Use the original picture beside it as a guide.", "点击第一块，再点击第二块，两块会立即交换位置。可以参考旁边的原图。", "1つ目のピースを押してから2つ目のピースを押すと、すぐに入れ替わります。横の元の画像を参考にしましょう。", "첫 번째 조각을 누른 뒤 두 번째 조각을 누르면 바로 바뀝니다. 옆의 원본 이미지를 참고하세요."],
  "ชิ้นที่อยู่ตรงตำแหน่งแล้วจะมีติ๊กเขียว และขยับไม่ได้อีก": ["Pieces in the correct position get a green check and can no longer be moved.", "位置正确的拼图块会出现绿色对勾，不能再移动。", "正しい位置にあるピースには緑のチェックが付き、動かせなくなります。", "제자리에 맞은 조각은 초록색 체크가 붙고 더 이상 움직이지 않습니다."],
  "ติดตรงไหนกดปุ่ม \"คำใบ้\" ได้ 3 ครั้ง คำใบ้จะช่วยวางชิ้นที่ยังผิดตำแหน่งให้ถูก 1 ชิ้น": ["Stuck? Press \"Hint\" up to 3 times. Each hint places one wrong piece in the right spot.", "卡住了可以按“提示”最多3次，每次提示会把一块放错位置的拼图放到正确位置。", "困ったら「ヒント」を3回まで使えます。1回で間違っているピースを1つ正しい位置に置きます。", "막히면 \"힌트\"를 3번까지 사용할 수 있습니다. 힌트 1개당 잘못 놓인 조각 1개를 제자리에 놓아 줍니다."],
  "หนึ่งเกมมีเวลา 30 นาที ถ้าหมดเวลาก่อนต่อครบต้องกด \"สลับชิ้นใหม่\" เพื่อเริ่มเกมใหม่ และพิมพ์คะแนนเองได้ที่ช่องคะแนน": ["Each game lasts 30 minutes. If time runs out before completion, press \"Shuffle Pieces\" to restart and enter your score in the score box.", "每局30分钟。如果时间到还没拼完，请点击“重新打乱”重新开始，并在分数栏填写分数。", "1回30分です。時間切れになったら「ピースをシャッフル」で最初からやり直し、スコア欄に点数を入力してください。", "한 게임은 30분입니다. 시간 안에 다 맞추지 못하면 \"조각 섞기\"를 눌러 다시 시작하고 점수 칸에 점수를 입력하세요."],
  "ต่อครบทุกชิ้นจะได้ดาว คะแนนสรุป และความรู้จากภาพนั้น แล้วกด \"เล่นภาพถัดไป\" ต่อได้เลย": ["Complete all pieces to get stars, a score summary, and a fact about the picture. Then press \"Next Picture\" to continue.", "拼完所有拼图块可获得星星、分数总结和图片小知识，然后点击“下一张图片”继续。", "すべてのピースを完成させると星、スコアまとめ、画像の豆知識がもらえます。「次の画像」を押して続けましょう。", "모든 조각을 맞추면 별, 점수 요약, 그림 상식이 나옵니다. \"다음 그림\"을 눌러 계속하세요."],
  "ประวัติการเล่นล่าสุด": ["Recent Play History", "最近游戏记录", "最近のプレイ履歴", "최근 플레이 기록"],
  "ยังไม่มีประวัติการเล่น": ["No play history yet", "还没有游戏记录", "プレイ履歴はまだありません", "아직 플레이 기록이 없어요"],
  "ยังไม่มีโน้ตเลย เขียนความประทับใจแรกแล้วกดแปะโน้ตได้เลย": ["No notes yet. Write your first encouraging note and press Post Note.", "还没有便签，写下第一条鼓励的话并点击贴上便签吧。", "メモはまだありません。最初の励ましを書いてメモを貼ってみよう。", "아직 메모가 없어요. 첫 응원 메시지를 적고 메모 붙이기를 눌러 보세요."],
  "ทั้งหมด": ["All", "全部", "すべて", "전체"],
  "หมดเวลา!": ["Time is up!", "时间到！", "時間切れ！", "시간 종료!"],
  "กดปุ่ม \"สลับชิ้นใหม่\" เพื่อเริ่มเกมใหม่": ["Press \"Shuffle Pieces\" to start a new game", "点击“重新打乱”开始新游戏", "「ピースをシャッフル」を押して新しいゲームを始めてください", "\"조각 섞기\"를 눌러 새 게임을 시작하세요"],
  "ใช้เวลา": ["Time", "用时", "時間", "시간"],
  "ความรู้จากภาพ": ["Fact about", "图片小知识", "画像の豆知識", "그림 상식"],
  "ยังไม่มีคำแนะนำตัว": ["No bio yet", "还没有个人介绍", "自己紹介はまだありません", "아직 소개가 없어요"],
  "เป็นสมาชิกเมื่อ": ["Member since", "注册于", "登録日", "가입일"],
  "ยังไม่มีโน้ต": ["No notes yet", "还没有便签", "メモはまだありません", "아직 메모가 없어요"],
  "วันนี้ยังไม่ได้อ่านหนังสือ อ่านให้ครบ 30 นาทีแล้วไฟจะเริ่มขึ้นนะ": ["You have not read today. Read for 30 minutes to light the fire!", "今天还没阅读，读满30分钟火就会亮起来哦", "今日はまだ読書していません。30分読むと火がつきますよ", "오늘은 아직 읽지 않았어요. 30분 읽으면 불이 켜져요"],
  "คุณเข้าสู่ระบบอยู่แล้ว กดปุ่มด้านบนหรือกรอกข้อมูลเพื่อเข้าสู่ระบบอีกครั้งได้เลย": ["You are already logged in. Use the button above to enter the site or log in again.", "你已经登录，可以点击上面的按钮进入网站或再次登录。", "すでにログイン済みです。上のボタンからサイトへ入るか、もう一度ログインできます。", "이미 로그인되어 있어요. 위 버튼으로 사이트에 들어가거나 다시 로그인할 수 있어요."],
  "รหัสผ่านทั้งสองช่องไม่ตรงกัน": ["Passwords do not match", "两次输入的密码不一致", "パスワードが一致しません", "비밀번호가 일치하지 않습니다"],
  "รหัสผ่านใหม่ทั้งสองช่องไม่ตรงกัน": ["New passwords do not match", "两次输入的新密码不一致", "新しいパスワードが一致しません", "새 비밀번호가 일치하지 않습니다"],
  "ตั้งรหัสผ่านใหม่สำเร็จ กรุณาเข้าสู่ระบบ": ["Password reset successful. Please log in.", "新密码设置成功，请登录。", "パスワード再設定が完了しました。ログインしてください。", "비밀번호 재설정이 완료되었습니다. 로그인해 주세요."],
  "บันทึกข้อมูลผู้ใช้เรียบร้อยแล้ว": ["Profile saved successfully", "个人资料已保存", "プロフィールを保存しました", "프로필이 저장되었습니다"],
  "เปลี่ยนเพศ": ["Change gender", "修改性别", "性別を変更", "성별 변경"],
  "เลือกเพศ": ["Select gender", "选择性别", "性別を選択", "성별 선택"],
  "บันทึกเพศ": ["Save gender", "保存性别", "性別を保存", "성별 저장"],
  "บันทึกเพศเรียบร้อยแล้ว": ["Gender saved successfully", "性别已保存", "性別を保存しました", "성별이 저장되었습니다"],
  "บันทึกข้อมูลไม่สำเร็จ": ["Could not save profile", "保存失败", "保存に失敗しました", "저장하지 못했습니다"],
  "เปลี่ยนรหัสผ่านสำเร็จ": ["Password changed successfully", "密码修改成功", "パスワードを変更しました", "비밀번호가 변경되었습니다"],
  "เปลี่ยนรหัสผ่านไม่สำเร็จ": ["Could not change password", "密码修改失败", "パスワード変更に失敗しました", "비밀번호를 변경하지 못했습니다"],
  "เข้าสู่ระบบไม่สำเร็จ": ["Login failed", "登录失败", "ログインに失敗しました", "로그인하지 못했습니다"],
  "สมัครสมาชิกไม่สำเร็จ": ["Sign up failed", "注册失败", "新規登録に失敗しました", "회원가입하지 못했습니다"],
  "ขอรหัสไม่สำเร็จ": ["Could not request code", "获取验证码失败", "コードを取得できませんでした", "코드를 요청하지 못했습니다"],
  "ตั้งรหัสผ่านใหม่ไม่สำเร็จ": ["Could not reset password", "重置密码失败", "再設定に失敗しました", "비밀번호를 재설정하지 못했습니다"],
  "อีเมลไม่ถูกต้อง": ["Invalid email", "邮箱格式不正确", "メールアドレスが正しくありません", "이메일이 올바르지 않습니다"],
  "อีเมลนี้สมัครสมาชิกแล้ว": ["This email is already registered", "该邮箱已注册", "このメールは登録済みです", "이미 가입된 이메일입니다"],
  "อีเมลหรือรหัสผ่านไม่ถูกต้อง": ["Incorrect email or password", "邮箱或密码错误", "メールまたはパスワードが違います", "이메일 또는 비밀번호가 올바르지 않습니다"],
  "ต้องกรอกอีเมลและรหัสผ่าน": ["Please enter email and password", "请输入邮箱和密码", "メールとパスワードを入力してください", "이메일과 비밀번호를 입력하세요"],
  "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร": ["Password must be at least 8 characters", "密码至少需要8个字符", "パスワードは8文字以上必要です", "비밀번호는 8자 이상이어야 합니다"],
  "กรุณาเข้าสู่ระบบก่อนใช้งาน": ["Please log in first", "请先登录", "先にログインしてください", "먼저 로그인해 주세요"],
  "รหัสไม่ถูกต้องหรือหมดอายุ": ["Invalid or expired code", "验证码错误或已过期", "コードが違うか期限切れです", "코드가 잘못되었거나 만료되었습니다"],
  "ชื่อที่แสดงต้องมี 1-60 ตัวอักษร": ["Display name must be 1-60 characters", "显示名称需为1-60个字符", "表示名は1〜60文字にしてください", "표시 이름은 1~60자여야 합니다"],
  "รหัสผ่านปัจจุบันไม่ถูกต้อง": ["Current password is incorrect", "当前密码不正确", "現在のパスワードが正しくありません", "현재 비밀번호가 올바르지 않습니다"],
  "รหัสผ่านใหม่ต้องมีอย่างน้อย 8 ตัวอักษร": ["New password must be at least 8 characters", "新密码至少需要8个字符", "新しいパスワードは8文字以上必要です", "새 비밀번호는 8자 이상이어야 합니다"],
  "ระบบสุริยะ": ["Solar System", "太阳系", "太陽系", "태양계"],
  "วัฏจักรน้ำ": ["Water Cycle", "水循环", "水の循環", "물의 순환"],
  "ส่วนประกอบของดอกไม้": ["Parts of a Flower", "花的组成部分", "花のつくり", "꽃의 구조"],
  "สีรุ้งเจ็ดสี": ["Seven Rainbow Colors", "七彩彩虹", "七色の虹", "무지개 일곱 색"],
  "วงจรชีวิตผีเสื้อ": ["Butterfly Life Cycle", "蝴蝶的一生", "蝶の一生", "나비의 한살이"],
  "สามสถานะของน้ำ": ["Three States of Water", "水的三态", "水の三態", "물의 세 가지 상태"],
  "กิจวัตรประจำวัน": ["Daily Routine", "日常生活", "毎日の習慣", "일상 생활"],
  "อาหาร": ["Food", "食物", "食べ物", "음식"],
  "ธรรมชาติ": ["Nature", "自然", "自然", "자연"],
  "ปริศนา": ["Puzzles", "谜题", "なぞなぞ", "퍼즐"],
  "อวกาศ": ["Space", "太空", "宇宙", "우주"],
  "โลก": ["Earth", "地球", "地球", "지구"],
  "พืช": ["Plants", "植物", "植物", "식물"],
  "แสงสี": ["Light & Color", "光与色彩", "光と色", "빛과 색"],
  "วิทยาศาสตร์": ["Science", "科学", "科学", "과학"],
  "สัตว์ต่างๆ": ["Animals", "动物", "動物", "동물"],
  "โลกของเราเป็นดาวเคราะห์ดวงที่ 3 นับจากดวงอาทิตย์ และใช้เวลาประมาณ 365 วันโคจรรอบดวงอาทิตย์ 1 รอบ": ["Earth is the 3rd planet from the Sun and takes about 365 days to orbit it once.", "地球是离太阳第三近的行星，绕太阳一圈约需365天。", "地球は太陽から3番目の惑星で、太陽の周りを約365日で1周します。", "지구는 태양에서 세 번째 행성이며 태양 주위를 약 365일에 한 바퀴 돕니다."],
  "น้ำในทะเลระเหยขึ้นไปเป็นเมฆ ตกลงมาเป็นฝน แล้วไหลกลับสู่ทะเล วนแบบนี้ต่อเนื่องไม่มีวันหมด": ["Seawater evaporates into clouds, falls as rain, and flows back to the sea. This cycle repeats endlessly.", "海水蒸发成云，变成雨落下，再流回大海，如此循环不止。", "海の水は蒸発して雲になり、雨となって降り、また海へ戻ります。この循環は繰り返されます。", "바닷물은 증발해 구름이 되고 비가 되어 내린 뒤 다시 바다로 흐릅니다. 이 순환은 끝없이 반복됩니다."],
  "รากดูดน้ำและแร่ธาตุจากดิน ลำต้นส่งน้ำขึ้นไปเลี้ยงใบและดอก ส่วนใบทำแสงแดดเป็นอาหารได้เอง": ["Roots absorb water and minerals from the soil. The stem carries water to leaves and flowers, and leaves make food from sunlight.", "根从土壤吸收水分和矿物质，茎把水送到叶和花，叶子利用阳光制造养分。", "根は土から水と養分を吸い、茎は水を葉や花へ運びます。葉は日光を使って栄養を作ります。", "뿌리는 흙에서 물과 양분을 흡수하고, 줄기는 물을 잎과 꽃으로 보냅니다. 잎은 햇빛으로 양분을 만듭니다."],
  "สีรุ้งเกิดเมื่อแสงแดดผ่านหยดน้ำในอากาศแล้วแยกออกเป็น 7 สี คือ แดง ส้ม เหลือง เขียว ฟ้า น้ำเงิน ม่วง": ["A rainbow forms when sunlight passes through water droplets and splits into 7 colors: red, orange, yellow, green, light blue, blue, and violet.", "阳光穿过空气中的水滴时分解成7种颜色，形成彩虹：红、橙、黄、绿、浅蓝、蓝、紫。", "太陽光が空気中の水滴を通って7色に分かれると虹ができます。赤・橙・黄・緑・水色・青・紫です。", "햇빛이 공기 중 물방울을 통과하며 7가지 색으로 나뉘면 무지개가 생깁니다. 빨강, 주황, 노랑, 초록, 하늘색, 파랑, 보라입니다."],
  "ผีเสื้อเริ่มจากไข่ ฟักออกมาเป็นหนอนกินใบไม้จนโต แล้วเข้าดักแด้ ก่อนกลายเป็นผีเสื้อเต็มวัยและออกวางไข่ต่อ วนแบบนี้เรื่อยไป": ["A butterfly starts as an egg, hatches into a caterpillar that eats leaves, becomes a chrysalis, and then emerges as an adult butterfly that lays eggs again.", "蝴蝶从卵开始，孵化成吃叶子的毛毛虫，再变成蛹，最后羽化成成虫并继续产卵，循环往复。", "蝶は卵から孵って幼虫になり、葉を食べて育ち、さなぎを経て成虫になります。成虫はまた卵を産み、繰り返します。", "나비는 알에서 깨어나 잎을 먹는 애벌레가 되고, 번데기를 거쳐 어른 나비가 되어 다시 알을 낳습니다."],
  "น้ำมี 3 สถานะ คือ ของแข็ง (น้ำแข็ง) ของเหลว (น้ำ) และแก๊ส (ไอน้ำ) อุ่นขึ้นน้ำจะหลอมเหลวและระเหยเป็นไอ เย็นลงไอน้ำจะกลั่นตัวและแข็งตัวเป็นน้ำแข็งได้": ["Water has 3 states: solid (ice), liquid (water), and gas (steam). When heated it melts and evaporates; when cooled steam condenses and can freeze into ice.", "水有三种状态：固态（冰）、液态（水）和气态（水蒸气）。加热会融化蒸发，冷却会凝结并可能结成冰。", "水には固体（氷）、液体（水）、気体（水蒸気）の3つの状態があります。温めると溶けて蒸発し、冷えると凝結して氷になります。", "물은 고체(얼음), 액체(물), 기체(수증기) 세 가지 상태가 있습니다. 따뜻해지면 녹고 증발하며, 차가워지면 응결해 얼음이 될 수 있습니다."],
  "ตื่นนอนแต่เช้า แปรงฟัน รับประทานอาหารเช้า ไปเรียน อ่านหนังสือ และนอนให้ตรงเวลา ช่วยให้ร่างกายสดชื่นและมีสมาธิดี": ["Wake up early, brush your teeth, eat breakfast, go to class, read books, and sleep on time. This keeps your body fresh and your mind focused.", "早起、刷牙、吃早餐、去上课、读书并按时睡觉，能让身体清爽、注意力更好。", "早起きして歯を磨き、朝ごはんを食べて学校へ行き、本を読み、時間通りに寝ると、体がすっきりして集中力も上がります。", "일찍 일어나 양치하고 아침을 먹고 학교에 가고 책을 읽으며 제시간에 자면 몸이 상쾌하고 집중력이 좋아집니다."],
  "อาหารหลัก 5 หมู่ช่วยให้ร่างกายแข็งแรง ควรกินผักผลไม้ เลือกอาหารที่สะอาด และดื่มน้ำสะอาดให้เพียงพอ": ["The 5 food groups keep your body strong. Eat vegetables and fruit, choose clean food, and drink enough clean water.", "五大类食物让身体更强壮。要多吃蔬菜水果，选择干净的食物，并喝足够的水。", "5大栄養素は体を元気にします。野菜や果物を食べ、清潔な食べ物を選び、水を十分に飲みましょう。", "5대 영양소는 몸을 튼튼하게 합니다. 채소와 과일을 먹고 깨끗한 음식을 고르며 물을 충분히 마시세요."],
  "ธรรมชาติรอบตัวเรามีภูเขา ป่าไม้ แม่น้ำ และอากาศบริสุทธิ์ ช่วยให้โลกน่าอยู่ และเราควรร่วมกันดูแลรักษา": ["Nature around us has mountains, forests, rivers, and fresh air that make the world a lovely place. We should protect it together.", "我们身边的自然有高山、森林、河流和清新空气，让世界更美好，我们应该一起保护它。", "身の回りの自然には山、森、川、きれいな空気があり、世界を心地よくしてくれます。みんなで大切に守りましょう。", "우리 주변의 자연에는 산, 숲, 강, 맑은 공기가 있어 세상을 살기 좋게 합니다. 함께 지켜 주세요."],
  "เกมปริศนาช่วยฝึกการสังเกต การคิดอย่างมีเหตุผล และความอดทน ลองมองหารูปแบบที่ซ่อนอยู่แล้วค่อย ๆ แก้ทีละขั้น": ["Puzzles train observation, logical thinking, and patience. Look for hidden patterns and solve them step by step.", "谜题能锻炼观察力、逻辑思维和耐心。试着寻找隐藏的规律，一步一步解决。", "パズルは観察力、論理的思考、忍耐力を育てます。隠れた規則を見つけて少しずつ解いてみましょう。", "퍼즐은 관찰력, 논리적 사고, 인내심을 길러 줍니다. 숨은 규칙을 찾아 차근차근 풀어 보세요."],
  "สัตว์มีหลายชนิด ทั้งสัตว์เลี้ยงลูกด้วยนม นก ปลา และแมลง แต่ละชนิดมีที่อยู่และอาหารต่างกัน เราควรดูแลสัตว์อย่างเมตตา": ["There are many kinds of animals: mammals, birds, fish, and insects. Each has different homes and food. We should treat animals kindly.", "动物有很多种，包括哺乳动物、鸟、鱼和昆虫。它们的生活环境和食物各不相同，我们应该善待动物。", "動物には哺乳類、鳥、魚、昆虫などさまざまな種類があり、住む場所や食べ物も違います。動物にやさしくしましょう。", "동물에는 포유류, 새, 물고기, 곤충 등 여러 종류가 있으며 사는 곳과 먹이가 다릅니다. 동물을 다정하게 대하세요."],
  "ยังไม่มีงานกลุ่ม": ["No group tasks yet", "还没有小组作业", "グループ課題はまだありません", "아직 모둠 과제가 없어요"],
};

Object.assign(I18N_WORDS, {
  "เพศ": ["Gender", "性别", "性別", "성별"],
  "ผู้ชาย": ["Male", "男", "男性", "남성"],
  "ผู้หญิง": ["Female", "女", "女性", "여성"],
  "กรุณาเลือกเพศ": ["Please select a gender", "请选择性别", "性別を選んでください", "성별을 선택해 주세요"],
  "กรุณาเลือกเพศก่อนเข้าสู่ระบบ": ["Please select a gender before logging in", "登录前请选择性别", "ログイン前に性別を選んでください", "로그인 전에 성별을 선택해 주세요"],
  "กรุณาเลือกเพศก่อนสมัครสมาชิก": ["Please select a gender before signing up", "注册前请选择性别", "新規登録前に性別を選んでください", "회원가입 전에 성별을 선택해 주세요"],
  "แสดง": ["Show", "显示", "表示", "표시"],
  "ซ่อน": ["Hide", "隐藏", "非表示", "숨기기"],
  "แสดงหรือซ่อนรหัสผ่าน": ["Show or hide password", "显示或隐藏密码", "パスワードの表示/非表示", "비밀번호 표시 또는 숨기기"],
  "หรือเลือกรูปจากแกลเลอรี": ["Or choose a picture from your gallery", "或从相册选择图片", "またはギャラリーから写真を選ぶ", "또는 갤러리에서 사진 선택"],
  "กำลังใช้รูปจากแกลเลอรี": ["Using a picture from gallery", "正在使用相册图片", "ギャラリーの写真を使用中", "갤러리 사진 사용 중"],
  "ใช้รูปจากแกลเลอรีแล้ว กดบันทึกข้อมูลเพื่อบันทึก": ["Picture selected. Press Save to keep it.", "已选择图片，按保存即可。", "写真を選択しました。保存を押してください。", "사진을 선택했어요. 저장을 누르세요."],
  "กรุณาเลือกไฟล์รูปภาพ": ["Please choose an image file", "请选择图片文件", "画像ファイルを選んでください", "이미지 파일을 선택해 주세요"],
  "ไฟล์รูปต้องมีขนาดไม่เกิน 10 MB": ["Image file must be 10 MB or smaller", "图片文件不能超过10 MB", "画像ファイルは10MB以下にしてください", "이미지 파일은 10MB 이하여야 합니다"],
  "ไม่สามารถใช้รูปนี้ได้": ["This picture cannot be used", "无法使用这张图片", "この画像は使用できません", "이 사진을 사용할 수 없습니다"],
  "รูปโปรไฟล์ไม่ถูกต้อง": ["Invalid profile picture", "个人头像无效", "プロフィール画像が無効です", "프로필 사진이 올바르지 않습니다"],
  "รูปโปรไฟล์ใหญ่เกินไป": ["Profile picture is too large", "个人头像太大", "プロフィール画像が大きすぎます", "프로필 사진이 너무 큽니다"],
  "แนะนำตัวต้องไม่เกิน 300 ตัวอักษร": ["Bio must be 300 characters or fewer", "个人介绍不能超过300个字符", "自己紹介は300文字以内にしてください", "소개는 300자 이하여야 합니다"],
  "ชื่อโรงเรียนยาวเกินไป": ["School name is too long", "学校名称太长", "学校名が長すぎます", "학교 이름이 너무 깁니다"],
  "ระดับชั้นยาวเกินไป": ["Grade is too long", "年级太长", "学年が長すぎます", "학년이 너무 깁니다"],
  "อวาตาร์ยาวเกินไป": ["Avatar is too long", "头像太长", "アバターが長すぎます", "아바타가 너무 깁니다"],
  "รหัสต้องเป็นตัวเลข 6 หลัก": ["Code must be 6 digits", "验证码必须是6位数字", "コードは6桁の数字にしてください", "코드는 6자리 숫자여야 합니다"],
  "รหัสผ่านยาวเกินไป": ["Password is too long", "密码太长", "パスワードが長すぎます", "비밀번호가 너무 깁니다"],
  "ถ้ามีอีเมลนี้ในระบบ ระบบได้สร้างรหัสสำหรับตั้งรหัสผ่านใหม่แล้ว": ["If this email exists, a reset code has been created", "如果该邮箱存在，系统已生成重置验证码", "このメールが登録されている場合、再設定コードを作成しました", "이 이메일이 등록되어 있다면 재설정 코드가 생성되었습니다"],
  "งานที่ยังเหลือ": ["Remaining tasks", "剩余工作", "残っている作業", "남은 작업"],
});

const I18N_EXTRA_WORDS = {
  "Games": ["Jeux", "Juegos", "Spiele", "Trò chơi", "Game", "Игры"],
  "Choose a game to play": ["Choisis un jeu", "Elige un juego", "Wähle ein Spiel", "Chọn một trò chơi", "Pilih permainan", "Выберите игру"],
  "Calendar & Homework": ["Calendrier et devoirs", "Calendario y tareas", "Kalender & Hausaufgaben", "Lịch và bài tập", "Kalender & PR", "Календарь и домашние задания"],
  "Study Room": ["Salle d'étude", "Sala de estudio", "Lernraum", "Phòng học", "Ruang belajar", "Учебная комната"],
  "Encouragement Notes": ["Notes d'encouragement", "Notas de ánimo", "Mutmach-Notizen", "Ghi chú khích lệ", "Catatan penyemangat", "Заметки-мотивации"],
  "Group Work": ["Travail de groupe", "Trabajo en grupo", "Gruppenarbeit", "Bài tập nhóm", "Kerja kelompok", "Групповая работа"],
  "Jigsaw Game": ["Puzzle", "Rompecabezas", "Puzzle-Spiel", "Trò chơi ghép hình", "Permainan puzzle", "Пазл"],
  "Log In": ["Connexion", "Iniciar sesión", "Anmelden", "Đăng nhập", "Masuk", "Войти"],
  "Profile": ["Profil", "Perfil", "Profil", "Hồ sơ", "Profil", "Профиль"],
  "Enter Site": ["Entrer sur le site", "Entrar al sitio", "Zur Website", "Vào trang web", "Masuk ke situs", "Перейти на сайт"],
  "Account": ["Compte", "Cuenta", "Konto", "Tài khoản", "Akun", "Аккаунт"],
  "Please sign up or log in before using the website": ["Veuillez vous inscrire ou vous connecter avant d'utiliser le site", "Regístrate o inicia sesión antes de usar el sitio", "Bitte registriere dich oder melde dich an, bevor du die Website nutzt", "Vui lòng đăng ký hoặc đăng nhập trước khi dùng trang web", "Silakan daftar atau masuk sebelum menggunakan situs", "Пожалуйста, зарегистрируйтесь или войдите перед использованием сайта"],
  "Sign Up": ["S'inscrire", "Registrarse", "Registrieren", "Đăng ký", "Daftar", "Регистрация"],
  "Forgot Password": ["Mot de passe oublié", "Olvidé mi contraseña", "Passwort vergessen", "Quên mật khẩu", "Lupa kata sandi", "Забыли пароль"],
  "Email": ["E-mail", "Correo electrónico", "E-Mail", "Email", "Email", "Эл. почта"],
  "Password": ["Mot de passe", "Contraseña", "Passwort", "Mật khẩu", "Kata sandi", "Пароль"],
  "Display Name": ["Nom affiché", "Nombre visible", "Anzeigename", "Tên hiển thị", "Nama tampilan", "Отображаемое имя"],
  "Password (at least 8 characters)": ["Mot de passe (8 caractères minimum)", "Contraseña (mínimo 8 caracteres)", "Passwort (mindestens 8 Zeichen)", "Mật khẩu (ít nhất 8 ký tự)", "Kata sandi (minimal 8 karakter)", "Пароль (не менее 8 символов)"],
  "Confirm Password": ["Confirmer le mot de passe", "Confirmar contraseña", "Passwort bestätigen", "Xác nhận mật khẩu", "Konfirmasi kata sandi", "Подтвердите пароль"],
  "Registered Email": ["E-mail enregistré", "Correo registrado", "Registrierte E-Mail", "Email đã đăng ký", "Email terdaftar", "Зарегистрированная почта"],
  "Request Reset Code": ["Demander un code", "Solicitar código", "Code anfordern", "Yêu cầu mã đặt lại", "Minta kode atur ulang", "Запросить код сброса"],
  "6-digit Code": ["Code à 6 chiffres", "Código de 6 dígitos", "6-stelliger Code", "Mã 6 chữ số", "Kode 6 digit", "6-значный код"],
  "New Password (at least 8 characters)": ["Nouveau mot de passe (8 caractères minimum)", "Nueva contraseña (mínimo 8 caracteres)", "Neues Passwort (mindestens 8 Zeichen)", "Mật khẩu mới (ít nhất 8 ký tự)", "Kata sandi baru (minimal 8 karakter)", "Новый пароль (не менее 8 символов)"],
  "Confirm New Password": ["Confirmer le nouveau mot de passe", "Confirmar nueva contraseña", "Neues Passwort bestätigen", "Xác nhận mật khẩu mới", "Konfirmasi kata sandi baru", "Подтвердите новый пароль"],
  "Set New Password": ["Définir un nouveau mot de passe", "Establecer nueva contraseña", "Neues Passwort festlegen", "Đặt mật khẩu mới", "Atur kata sandi baru", "Задать новый пароль"],
  "My Profile": ["Mon profil", "Mi perfil", "Mein Profil", "Hồ sơ của tôi", "Profil saya", "Мой профиль"],
  "Loading...": ["Chargement...", "Cargando...", "Wird geladen...", "Đang tải...", "Memuat...", "Загрузка..."],
  "School": ["École", "Escuela", "Schule", "Trường", "Sekolah", "Школа"],
  "Grade": ["Classe", "Grado", "Klasse", "Khối lớp", "Kelas", "Класс"],
  "Edit Profile": ["Modifier le profil", "Editar perfil", "Profil bearbeiten", "Sửa hồ sơ", "Edit profil", "Редактировать профиль"],
  "Avatar (Emoji)": ["Avatar (emoji)", "Avatar (emoji)", "Avatar (Emoji)", "Ảnh đại diện (emoji)", "Avatar (emoji)", "Аватар (эмодзи)"],
  "Short Bio": ["Présentation courte", "Biografía corta", "Kurze Beschreibung", "Giới thiệu ngắn", "Bio singkat", "Кратко о себе"],
  "Write a short introduction about yourself": ["Écris une courte présentation de toi", "Escribe una breve presentación sobre ti", "Schreibe eine kurze Vorstellung über dich", "Hãy viết vài dòng giới thiệu về bạn", "Tulis perkenalan singkat tentang dirimu", "Напишите коротко о себе"],
  "Save Changes": ["Enregistrer", "Guardar cambios", "Speichern", "Lưu thay đổi", "Simpan perubahan", "Сохранить"],
  "Change Password": ["Changer le mot de passe", "Cambiar contraseña", "Passwort ändern", "Đổi mật khẩu", "Ubah kata sandi", "Изменить пароль"],
  "Current Password": ["Mot de passe actuel", "Contraseña actual", "Aktuelles Passwort", "Mật khẩu hiện tại", "Kata sandi saat ini", "Текущий пароль"],
  "Log Out": ["Se déconnecter", "Cerrar sesión", "Abmelden", "Đăng xuất", "Keluar", "Выйти"],
  "Gender": ["Genre", "Género", "Geschlecht", "Giới tính", "Jenis kelamin", "Пол"],
  "Male": ["Homme", "Hombre", "Männlich", "Nam", "Laki-laki", "Мужской"],
  "Female": ["Femme", "Mujer", "Weiblich", "Nữ", "Perempuan", "Женский"],
  "Please select a gender": ["Veuillez choisir un genre", "Selecciona un género", "Bitte wähle ein Geschlecht", "Vui lòng chọn giới tính", "Silakan pilih jenis kelamin", "Пожалуйста, выберите пол"],
  "Please select a gender before logging in": ["Choisissez un genre avant de vous connecter", "Selecciona un género antes de iniciar sesión", "Wähle vor dem Anmelden ein Geschlecht", "Vui lòng chọn giới tính trước khi đăng nhập", "Pilih jenis kelamin sebelum masuk", "Выберите пол перед входом"],
  "Please select a gender before signing up": ["Choisissez un genre avant de vous inscrire", "Selecciona un género antes de registrarte", "Wähle vor der Registrierung ein Geschlecht", "Vui lòng chọn giới tính trước khi đăng ký", "Pilih jenis kelamin sebelum mendaftar", "Выберите пол перед регистрацией"],
  "Show": ["Afficher", "Mostrar", "Anzeigen", "Hiện", "Tampilkan", "Показать"],
  "Hide": ["Masquer", "Ocultar", "Ausblenden", "Ẩn", "Sembunyikan", "Скрыть"],
  "Show or hide password": ["Afficher ou masquer le mot de passe", "Mostrar u ocultar contraseña", "Passwort ein- oder ausblenden", "Hiện hoặc ẩn mật khẩu", "Tampilkan atau sembunyikan kata sandi", "Показать или скрыть пароль"],
  "Or choose a picture from your gallery": ["Ou choisir une image dans la galerie", "O elige una imagen de tu galería", "Oder ein Bild aus der Galerie wählen", "Hoặc chọn ảnh từ thư viện", "Atau pilih gambar dari galeri", "Или выберите изображение из галереи"],
  "Using a picture from gallery": ["Image de la galerie utilisée", "Usando una imagen de la galería", "Bild aus der Galerie wird verwendet", "Đang dùng ảnh từ thư viện", "Memakai gambar dari galeri", "Используется изображение из галереи"],
  "Picture selected. Press Save to keep it.": ["Image choisie. Appuyez sur Enregistrer.", "Imagen seleccionada. Pulsa Guardar.", "Bild ausgewählt. Zum Speichern auf Speichern drücken.", "Đã chọn ảnh. Nhấn Lưu để giữ lại.", "Gambar dipilih. Tekan Simpan untuk menyimpan.", "Изображение выбрано. Нажмите «Сохранить»."],
  "Please choose an image file": ["Veuillez choisir un fichier image", "Elige un archivo de imagen", "Bitte wähle eine Bilddatei", "Vui lòng chọn tệp ảnh", "Silakan pilih file gambar", "Выберите файл изображения"],
  "This picture cannot be used": ["Cette image ne peut pas être utilisée", "No se puede usar esta imagen", "Dieses Bild kann nicht verwendet werden", "Không thể dùng ảnh này", "Gambar ini tidak dapat digunakan", "Это изображение нельзя использовать"],
  "Invalid profile picture": ["Image de profil invalide", "Imagen de perfil no válida", "Ungültiges Profilbild", "Ảnh đại diện không hợp lệ", "Foto profil tidak valid", "Недопустимое изображение профиля"],
  "Profile picture is too large": ["L'image de profil est trop grande", "La imagen de perfil es demasiado grande", "Das Profilbild ist zu groß", "Ảnh đại diện quá lớn", "Foto profil terlalu besar", "Изображение профиля слишком большое"],
  "Homework": ["Devoirs", "Tareas", "Hausaufgaben", "Bài tập về nhà", "PR", "Домашнее задание"],
  "Homework title": ["Titre du devoir", "Título de la tarea", "Titel der Hausaufgabe", "Tên bài tập", "Judul PR", "Название задания"],
  "Due Date": ["Date limite", "Fecha de entrega", "Abgabedatum", "Hạn nộp", "Tenggat", "Срок сдачи"],
  "Exam Date": ["Date d'examen", "Fecha de examen", "Prüfungsdatum", "Ngày thi", "Tanggal ujian", "Дата экзамена"],
  "Add": ["Ajouter", "Añadir", "Hinzufügen", "Thêm", "Tambah", "Добавить"],
  "Weekly Class Schedule": ["Emploi du temps hebdomadaire", "Horario semanal", "Wochenstundenplan", "Thời khóa biểu tuần", "Jadwal pelajaran mingguan", "Расписание на неделю"],
  "Period / Time": ["Cours / heure", "Clase / hora", "Stunde / Zeit", "Tiết / giờ", "Jam / waktu", "Урок / время"],
  "Lunch Break": ["Pause déjeuner", "Hora del almuerzo", "Mittagspause", "Nghỉ trưa", "Istirahat makan siang", "Обеденный перерыв"],
  "Start Reading": ["Commencer la lecture", "Empezar a leer", "Lesen starten", "Bắt đầu đọc", "Mulai membaca", "Начать чтение"],
  "Pause": ["Pause", "Pausa", "Pause", "Tạm dừng", "Jeda", "Пауза"],
  "Save": ["Enregistrer", "Guardar", "Speichern", "Lưu", "Simpan", "Сохранить"],
  "Diligence Bonfire (30 min/day)": ["Feu de la persévérance (30 min/jour)", "Fogata de la constancia (30 min/día)", "Fleißfeuer (30 Min./Tag)", "Lửa siêng năng (30 phút/ngày)", "Api semangat (30 menit/hari)", "Костёр усердия (30 мин/день)"],
  "Weekly Reading Summary": ["Résumé de lecture hebdomadaire", "Resumen semanal de lectura", "Wöchentliche Lesezusammenfassung", "Tóm tắt đọc sách tuần", "Ringkasan membaca mingguan", "Итоги чтения за неделю"],
  "Post Note": ["Publier la note", "Publicar nota", "Notiz anheften", "Đăng ghi chú", "Tempel catatan", "Оставить заметку"],
  "Our Group Work": ["Notre travail de groupe", "Nuestro trabajo en grupo", "Unsere Gruppenarbeit", "Bài tập nhóm của chúng tôi", "Kerja kelompok kami", "Наша групповая работа"],
  "Task Title": ["Titre de la tâche", "Título de la tarea", "Aufgabentitel", "Tên công việc", "Judul tugas", "Название задачи"],
  "Subject": ["Matière", "Materia", "Fach", "Môn học", "Mata pelajaran", "Предмет"],
  "Owner": ["Responsable", "Responsable", "Zuständig", "Người phụ trách", "Penanggung jawab", "Ответственный"],
  "Task Details": ["Détails de la tâche", "Detalles de la tarea", "Aufgabendetails", "Chi tiết công việc", "Detail tugas", "Детали задачи"],
  "Add Task": ["Ajouter une tâche", "Añadir tarea", "Aufgabe hinzufügen", "Thêm công việc", "Tambah tugas", "Добавить задачу"],
  "Unassigned": ["Non attribué", "Sin asignar", "Nicht zugewiesen", "Chưa phân công", "Belum ditugaskan", "Не назначено"],
  "Remaining tasks": ["Tâches restantes", "Tareas restantes", "Verbleibende Aufgaben", "Công việc còn lại", "Tugas tersisa", "Оставшиеся задачи"],
  "Sub-steps": ["Sous-étapes", "Subpasos", "Unterschritte", "Các bước nhỏ", "Sub-langkah", "Подзадачи"],
  "Add Step": ["Ajouter une étape", "Añadir paso", "Schritt hinzufügen", "Thêm bước", "Tambah langkah", "Добавить шаг"],
  "Delete": ["Supprimer", "Eliminar", "Löschen", "Xóa", "Hapus", "Удалить"],
  "Knowledge Jigsaw": ["Puzzle de connaissances", "Rompecabezas de conocimiento", "Wissenspuzzle", "Ghép hình kiến thức", "Puzzle pengetahuan", "Пазл знаний"],
  "Start Game": ["Commencer", "Iniciar juego", "Spiel starten", "Bắt đầu chơi", "Mulai permainan", "Начать игру"],
  "Shuffle Pieces": ["Mélanger les pièces", "Mezclar piezas", "Teile mischen", "Xáo trộn mảnh ghép", "Acak potongan", "Перемешать детали"],
  "Play Again": ["Rejouer", "Jugar de nuevo", "Nochmal spielen", "Chơi lại", "Main lagi", "Играть снова"],
  "Random New Picture": ["Nouvelle image aléatoire", "Nueva imagen aleatoria", "Neues Zufallsbild", "Ảnh mới ngẫu nhiên", "Gambar acak baru", "Случайная новая картинка"],
  "Time Left": ["Temps restant", "Tiempo restante", "Verbleibende Zeit", "Thời gian còn lại", "Waktu tersisa", "Осталось времени"],
  "Score (enter manually)": ["Score (à saisir)", "Puntuación (manual)", "Punkte (manuell)", "Điểm (tự nhập)", "Skor (isi manual)", "Очки (вручную)"],
  "Correct Pieces": ["Pièces correctes", "Piezas correctas", "Richtige Teile", "Mảnh đúng", "Potongan benar", "Верные детали"],
  "Moves Made": ["Coups joués", "Movimientos", "Züge", "Lượt đổi", "Langkah", "Ходы"],
  "Category": ["Catégorie", "Categoría", "Kategorie", "Danh mục", "Kategori", "Категория"],
  "Difficulty": ["Difficulté", "Dificultad", "Schwierigkeit", "Độ khó", "Kesulitan", "Сложность"],
  "Recent Play History": ["Historique récent", "Historial reciente", "Letzter Verlauf", "Lịch sử gần đây", "Riwayat terbaru", "Недавняя история"],
  "All": ["Tout", "Todo", "Alle", "Tất cả", "Semua", "Все"],
  "Time": ["Temps", "Tiempo", "Zeit", "Thời gian", "Waktu", "Время"],
  "Fact about": ["Info sur", "Dato sobre", "Fakt über", "Kiến thức về", "Fakta tentang", "Факт о"],
  "No bio yet": ["Aucune présentation", "Sin biografía", "Noch keine Beschreibung", "Chưa có giới thiệu", "Belum ada bio", "Описание пока не заполнено"],
  "Member since": ["Membre depuis", "Miembro desde", "Mitglied seit", "Thành viên từ", "Anggota sejak", "Участник с"],
  "No notes yet": ["Aucune note", "Aún no hay notas", "Noch keine Notizen", "Chưa có ghi chú", "Belum ada catatan", "Заметок пока нет"],
  "Passwords do not match": ["Les mots de passe ne correspondent pas", "Las contraseñas no coinciden", "Passwörter stimmen nicht überein", "Mật khẩu không khớp", "Kata sandi tidak cocok", "Пароли не совпадают"],
  "New passwords do not match": ["Les nouveaux mots de passe ne correspondent pas", "Las nuevas contraseñas no coinciden", "Neue Passwörter stimmen nicht überein", "Mật khẩu mới không khớp", "Kata sandi baru tidak cocok", "Новые пароли не совпадают"],
  "Profile saved successfully": ["Profil enregistré", "Perfil guardado", "Profil gespeichert", "Đã lưu hồ sơ", "Profil tersimpan", "Профиль сохранён"],
  "Could not save profile": ["Impossible d'enregistrer le profil", "No se pudo guardar el perfil", "Profil konnte nicht gespeichert werden", "Không lưu được hồ sơ", "Gagal menyimpan profil", "Не удалось сохранить профиль"],
  "Password changed successfully": ["Mot de passe modifié", "Contraseña cambiada", "Passwort geändert", "Đã đổi mật khẩu", "Kata sandi diubah", "Пароль изменён"],
  "Could not change password": ["Impossible de modifier le mot de passe", "No se pudo cambiar la contraseña", "Passwort konnte nicht geändert werden", "Không đổi được mật khẩu", "Gagal mengubah kata sandi", "Не удалось изменить пароль"],
  "Login failed": ["Échec de la connexion", "Error al iniciar sesión", "Anmeldung fehlgeschlagen", "Đăng nhập thất bại", "Gagal masuk", "Не удалось войти"],
  "Sign up failed": ["Échec de l'inscription", "Error al registrarse", "Registrierung fehlgeschlagen", "Đăng ký thất bại", "Gagal mendaftar", "Не удалось зарегистрироваться"],
  "Invalid email": ["E-mail invalide", "Correo no válido", "Ungültige E-Mail", "Email không hợp lệ", "Email tidak valid", "Неверная эл. почта"],
  "This email is already registered": ["Cet e-mail est déjà enregistré", "Este correo ya está registrado", "Diese E-Mail ist bereits registriert", "Email này đã được đăng ký", "Email ini sudah terdaftar", "Эта почта уже зарегистрирована"],
  "Incorrect email or password": ["E-mail ou mot de passe incorrect", "Correo o contraseña incorrectos", "E-Mail oder Passwort falsch", "Email hoặc mật khẩu không đúng", "Email atau kata sandi salah", "Неверная почта или пароль"],
  "Please enter email and password": ["Veuillez saisir l'e-mail et le mot de passe", "Introduce correo y contraseña", "Bitte E-Mail und Passwort eingeben", "Vui lòng nhập email và mật khẩu", "Masukkan email dan kata sandi", "Введите почту и пароль"],
  "Password must be at least 8 characters": ["Le mot de passe doit contenir au moins 8 caractères", "La contraseña debe tener al menos 8 caracteres", "Das Passwort muss mindestens 8 Zeichen haben", "Mật khẩu phải có ít nhất 8 ký tự", "Kata sandi minimal 8 karakter", "Пароль должен быть не менее 8 символов"],
  "Please log in first": ["Veuillez d'abord vous connecter", "Inicia sesión primero", "Bitte zuerst anmelden", "Vui lòng đăng nhập trước", "Silakan masuk terlebih dahulu", "Сначала войдите"],
  "Solar System": ["Système solaire", "Sistema solar", "Sonnensystem", "Hệ Mặt Trời", "Tata surya", "Солнечная система"],
  "Water Cycle": ["Cycle de l'eau", "Ciclo del agua", "Wasserkreislauf", "Vòng tuần hoàn nước", "Siklus air", "Круговорот воды"],
  "Parts of a Flower": ["Parties d'une fleur", "Partes de una flor", "Teile einer Blume", "Các bộ phận của hoa", "Bagian bunga", "Части цветка"],
  "Seven Rainbow Colors": ["Sept couleurs de l'arc-en-ciel", "Siete colores del arcoíris", "Sieben Regenbogenfarben", "Bảy màu cầu vồng", "Tujuh warna pelangi", "Семь цветов радуги"],
  "Butterfly Life Cycle": ["Cycle de vie du papillon", "Ciclo de vida de la mariposa", "Lebenszyklus des Schmetterlings", "Vòng đời bướm", "Daur hidup kupu-kupu", "Жизненный цикл бабочки"],
  "Three States of Water": ["Trois états de l'eau", "Tres estados del agua", "Drei Zustände von Wasser", "Ba trạng thái của nước", "Tiga wujud air", "Три состояния воды"],
  "Daily Routine": ["Routine quotidienne", "Rutina diaria", "Tagesablauf", "Thói quen hằng ngày", "Rutinitas harian", "Распорядок дня"],
  "Food": ["Nourriture", "Comida", "Essen", "Thức ăn", "Makanan", "Еда"],
  "Nature": ["Nature", "Naturaleza", "Natur", "Thiên nhiên", "Alam", "Природа"],
  "Puzzles": ["Énigmes", "Acertijos", "Rätsel", "Câu đố", "Teka-teki", "Загадки"],
  "Space": ["Espace", "Espacio", "Weltraum", "Vũ trụ", "Antariksa", "Космос"],
  "Earth": ["Terre", "Tierra", "Erde", "Trái Đất", "Bumi", "Земля"],
  "Plants": ["Plantes", "Plantas", "Pflanzen", "Thực vật", "Tumbuhan", "Растения"],
  "Light & Color": ["Lumière et couleur", "Luz y color", "Licht & Farbe", "Ánh sáng và màu sắc", "Cahaya & warna", "Свет и цвет"],
  "Science": ["Science", "Ciencia", "Wissenschaft", "Khoa học", "Sains", "Наука"],
  "Animals": ["Animaux", "Animales", "Tiere", "Động vật", "Hewan", "Животные"],
  "No group tasks yet": ["Aucune tâche de groupe", "Aún no hay tareas de grupo", "Noch keine Gruppenaufgaben", "Chưa có bài tập nhóm", "Belum ada tugas kelompok", "Групповых задач пока нет"],
};

function i18nWord(key, lang) {
  const entry = I18N_WORDS[key];
  if (!entry) return key;
  const extraIndex = I18N_EXTRA_INDEX[lang];
  if (extraIndex !== undefined) {
    const extra = I18N_EXTRA_WORDS[entry[0]];
    return extra ? extra[extraIndex] : entry[0];
  }
  const index = I18N_INDEX[lang];
  return index !== undefined ? entry[index] : entry[0];
}

function i18nDay(key, lang) {
  const entry = I18N_DAYS[key];
  if (!entry) return key;
  const index = I18N_INDEX[lang];
  return index !== undefined ? entry[index] : entry[0];
}

function i18nPick(en, zh, ja, ko, lang) {
  const index = I18N_INDEX[lang];
  if (index === undefined) return en;
  return [en, zh, ja, ko][index];
}

function translateDurationText(text, lang) {
  if (lang === "th") return text;
  return text
    .replace(/(\d+) ชั่วโมง/g, (_, n) =>
      i18nPick(`${n} hour${n === "1" ? "" : "s"}`, `${n}小时`, `${n}時間`, `${n}시간`, lang)
    )
    .replace(/(\d+) นาที/g, (_, n) =>
      i18nPick(`${n} min`, `${n}分钟`, `${n}分`, `${n}분`, lang)
    )
    .replace(/(\d+) วินาที/g, (_, n) =>
      i18nPick(`${n} sec`, `${n}秒`, `${n}秒`, `${n}초`, lang)
    );
}

function translateCore(core, lang) {
  if (lang === "th") return core;
  const normalized = core.replace(/\s+/g, " ").trim();
  if (!normalized) return core;
  const title = normalized.match(/^StudyMate · (.+)$/);
  if (title) return "StudyMate · " + translateCore(title[1], lang);
  if (I18N_WORDS[normalized]) return i18nWord(normalized, lang);
  if (I18N_DAYS[normalized]) return i18nDay(normalized, lang);
  let m;
  if ((m = normalized.match(/^คาบ (\d+)$/))) {
    return i18nPick(`Period ${m[1]}`, `第${m[1]}节`, `${m[1]}時間目`, `${m[1]}교시`, lang);
  }
  if ((m = normalized.match(/^(อาทิตย์|จันทร์|อังคาร|พุธ|พฤหัส) คาบ (\d+)$/))) {
    const day = i18nDay(m[1], lang);
    return i18nPick(`${day} Period ${m[2]}`, `${day} 第${m[2]}节`, `${day} ${m[2]}時間目`, `${day} ${m[2]}교시`, lang);
  }
  if ((m = normalized.match(/^ชิ้นจิ๊กซอว์ที่ (\d+)$/))) {
    return i18nPick(`Jigsaw piece ${m[1]}`, `拼图块 ${m[1]}`, `パズルピース ${m[1]}`, `퍼즐 조각 ${m[1]}`, lang);
  }
  if ((m = normalized.match(/^(ส่ง|สอบ)(เลยกำหนดแล้ว|วันนี้!|อีก (\d+) วัน!| (\d{4}-\d{2}-\d{2}))$/))) {
    const kind = m[1] === "ส่ง"
      ? i18nPick("Due", "提交", "提出", "제출", lang)
      : i18nPick("Exam", "考试", "試験", "시험", lang);
    const rest = m[2];
    if (rest === "เลยกำหนดแล้ว") return kind + i18nPick(" overdue", " 已逾期", " 期限切れ", " 기한 지남", lang);
    if (rest === "วันนี้!") return kind + i18nPick(" today!", " 今天!", " 今日!", " 오늘!", lang);
    const days = rest.match(/^อีก (\d+) วัน!$/);
    if (days) {
      return i18nPick(`${kind} in ${days[1]} days!`, `${kind} ${days[1]}天后!`, `${kind} あと${days[1]}日!`, `${kind} ${days[1]}일 후!`, lang);
    }
    const date = rest.match(/^ (\d{4}-\d{2}-\d{2})$/);
    if (date) return kind + " " + date[1];
  }
  if ((m = normalized.match(/^(\d+)\/(\d+) ชิ้น$/))) {
    return i18nPick(`${m[1]}/${m[2]} pieces`, `${m[1]}/${m[2]} 块`, `${m[1]}/${m[2]} ピース`, `${m[1]}/${m[2]} 조각`, lang);
  }
  if ((m = normalized.match(/^(\d+) ครั้ง$/))) {
    return i18nPick(`${m[1]} moves`, `${m[1]} 次`, `${m[1]} 回`, `${m[1]}회`, lang);
  }
  if ((m = normalized.match(/^คำใบ้ \(เหลือ (\d+)\)$/))) {
    return i18nPick(`Hint (${m[1]} left)`, `提示（剩${m[1]}次）`, `ヒント（残り${m[1]}）`, `힌트 (${m[1]}회 남음)`, lang);
  }
  if ((m = normalized.match(/^คะแนน · (\d+)$/))) {
    return i18nPick(`Score · ${m[1]}`, `得分 · ${m[1]}`, `スコア · ${m[1]}`, `점수 · ${m[1]}`, lang);
  }
  if ((m = normalized.match(/^สวัสดี (.+)$/))) {
    return i18nPick(`Hi ${m[1]}`, `你好 ${m[1]}`, `こんにちは ${m[1]}`, `안녕하세요 ${m[1]}`, lang);
  }
  if ((m = normalized.match(/^เป็นสมาชิกเมื่อ (.+)$/))) {
    return i18nPick(`Member since ${m[1]}`, `注册于 ${m[1]}`, `登録日 ${m[1]}`, `가입일 ${m[1]}`, lang);
  }
  if ((m = normalized.match(/^อ่านไป (.+)$/))) {
    const duration = translateDurationText(m[1], lang);
    return i18nPick(`Read for ${duration}`, `已阅读 ${duration}`, `読書 ${duration}`, `${duration} 읽음`, lang);
  }
  if ((m = normalized.match(/^บันทึกเมื่อ (.+)$/))) {
    return i18nPick(`Saved at ${m[1]}`, `保存于 ${m[1]}`, `保存 ${m[1]}`, `저장 ${m[1]}`, lang);
  }
  if ((m = normalized.match(/^รวมทั้งสัปดาห์ (.+)$/))) {
    return i18nPick(`Weekly total ${m[1]}`, `本周合计 ${m[1]}`, `今週合計 ${m[1]}`, `주간 합계 ${m[1]}`, lang);
  }
  if ((m = normalized.match(/^(\d+) วิ\.$/))) return translateDurationText(`${m[1]} วินาที`, lang);
  if ((m = normalized.match(/^(\d+) น\.$/))) return translateDurationText(`${m[1]} นาที`, lang);
  if ((m = normalized.match(/^วันนี้อ่านไปแล้ว (.+) ขาดอีก (.+) ไฟจึงจะขึ้น$/))) {
    const a = translateDurationText(m[1], lang);
    const b = translateDurationText(m[2], lang);
    return i18nPick(
      `Read today: ${a}. ${b} more to light the fire.`,
      `今天已阅读 ${a}，还差 ${b} 就能点亮火苗。`,
      `今日は ${a} 読みました。あと ${b} で火がつきます。`,
      `오늘 ${a} 읽었어요. ${b} 더 읽으면 불이 켜져요.`,
      lang
    );
  }
  if ((m = normalized.match(/^วันนี้อ่านครบ 30 นาทีแล้ว ไฟโตขึ้นทีละนิด ระดับ (\d+) กระต่ายโตขึ้นตามจำนวนวัน$/))) {
    return i18nPick(
      `You read 30 minutes today! Fire level ${m[1]}. The fire grows little by little and the rabbit grows with each day.`,
      `今天读满30分钟了！火苗等级 ${m[1]}。火苗一点点长大，小兔子也按天数慢慢长大。`,
      `今日30分読めました！火のレベル ${m[1]}。火は少しずつ育ち、うさぎも日数に合わせて成長します。`,
      `오늘 30분 읽었어요! 불 레벨 ${m[1]}. 불이 조금씩 커지고 토끼도 날마다 자라요.`,
      lang
    );
  }
  if ((m = normalized.match(/^วันนี้ยังไม่ครบ 30 นาที \(อ่านไปแล้ว (.+)\) แต่ไฟยังติดจากวันก่อน อ่านให้ครบ 30 นาทีวันนี้เพื่อไม่ให้ไฟดับนะ$/))) {
    const a = translateDurationText(m[1], lang);
    return i18nPick(
      `Not yet 30 minutes today (read ${a}), but the fire is still lit from yesterday. Read 30 minutes today to keep it alive!`,
      `今天还没读满30分钟（已读 ${a}），但火苗还亮着。今天读满30分钟别让火熄灭哦！`,
      `今日はまだ30分未満（${a} 読書）ですが、昨日の火はまだついています。今日も30分読んで火を絶やさないように！`,
      `오늘 아직 30분이 안 됐어요 (${a} 읽음). 그래도 어제 불이 아직 켜져 있어요. 오늘 30분 읽어 불을 유지하세요!`,
      lang
    );
  }
  if ((m = normalized.match(/^อ่านต่อเนื่องกัน (\d+) วัน \(วันละ 30 นาที\) · ถ้าขาดอ่านหนึ่งวัน ไฟดับและกระต่ายจะเริ่มใหม่หมด$/))) {
    return i18nPick(
      `Read ${m[1]} days in a row (30 min/day) · Skip one day and the fire goes out and the rabbit starts over`,
      `连续阅读 ${m[1]} 天（每天30分钟）· 缺读一天火会熄灭，小兔子也会重新开始`,
      `${m[1]}日連続で読書（1日30分）· 1日休むと火が消えてうさぎも最初から`,
      `${m[1]}일 연속 독서 (하루 30분) · 하루 빠지면 불이 꺼지고 토끼도 처음부터 시작해요`,
      lang
    );
  }
  if ((m = normalized.match(/^งานที่ยังเหลือ (.+) ขั้นตอน: (.+)$/))) {
    return i18nPick(
      `${m[1]} steps remaining: ${m[2]}`,
      `还剩 ${m[1]} 个步骤：${m[2]}`,
      `残り ${m[1]} ステップ：${m[2]}`,
      `남은 단계 ${m[1]}개: ${m[2]}`,
      lang
    );
  }
  if ((m = normalized.match(/^ความคืบหน้ารวมทั้งกลุ่ม (\d+)%$/))) {
    return i18nPick(`Overall group progress ${m[1]}%`, `小组合计进度 ${m[1]}%`, `グループ全体の進捗 ${m[1]}%`, `모둠 전체 진행률 ${m[1]}%`, lang);
  }
  if ((m = normalized.match(/^ความรู้จากภาพ ([^:]+): (.+)$/))) {
    const name = I18N_WORDS[m[1]] ? i18nWord(m[1], lang) : m[1];
    const fact = I18N_WORDS[m[2]] ? i18nWord(m[2], lang) : m[2];
    return i18nPick(`Fact about ${name}: ${fact}`, `小知识 · ${name}：${fact}`, `${name}の豆知識：${fact}`, `${name} 상식: ${fact}`, lang);
  }
  if ((m = normalized.match(/^ใช้เวลา (.+) · สลับ (\d+) ครั้ง · ใช้คำใบ้ (\d+) ครั้ง · ได้ (\d+) คะแนน$/))) {
    return i18nPick(
      `Time ${m[1]} · ${m[2]} moves · ${m[3]} hints · ${m[4]} points`,
      `用时 ${m[1]} · 移动 ${m[2]} 次 · 提示 ${m[3]} 次 · 得分 ${m[4]}`,
      `時間 ${m[1]} · ${m[2]} 回移動 · ヒント ${m[3]} 回 · ${m[4]} 点`,
      `시간 ${m[1]} · ${m[2]}회 이동 · 힌트 ${m[3]}회 · ${m[4]}점`,
      lang
    );
  }
  if ((m = normalized.match(/^(.+) · (\d+)×(\d+) · (\d{2}:\d{2}) · สลับ (\d+) ครั้ง · (\d+) คะแนน · (.*)$/))) {
    const name = I18N_WORDS[m[1]] ? i18nWord(m[1], lang) : m[1];
    return i18nPick(
      `${name} · ${m[2]}×${m[3]} · ${m[4]} · ${m[5]} moves · ${m[6]} points · ${m[7]}`,
      `${name} · ${m[2]}×${m[3]} · ${m[4]} · 移动 ${m[5]} 次 · ${m[6]} 分 · ${m[7]}`,
      `${name} · ${m[2]}×${m[3]} · ${m[4]} · ${m[5]} 回移動 · ${m[6]} 点 · ${m[7]}`,
      `${name} · ${m[2]}×${m[3]} · ${m[4]} · ${m[5]}회 이동 · ${m[6]}점 · ${m[7]}`,
      lang
    );
  }
  if ((m = normalized.match(/^รหัสตั้งรหัสผ่านใหม่: (\d+) \(หมดอายุใน 15 นาที\) กรุณาจดรหัสไว้$/))) {
    return i18nPick(
      `Reset code: ${m[1]} (expires in 15 minutes). Please write it down.`,
      `重置密码验证码：${m[1]}（15分钟内有效），请记下验证码。`,
      `再設定コード：${m[1]}（15分で期限切れ）。メモしてください。`,
      `재설정 코드: ${m[1]} (15분 후 만료). 꼭 적어 두세요.`,
      lang
    );
  }
  if ((m = normalized.match(/^สร้างรหัสตั้งรหัสผ่านใหม่แล้ว \(หมดอายุใน 15 นาที\)$/))) {
    return i18nPick(
      `Reset code created (expires in 15 minutes)`,
      `已生成重置密码验证码（15分钟内有效）`,
      `再設定コードを作成しました（15分で期限切れ）`,
      `재설정 코드를 만들었습니다 (15분 후 만료)`,
      lang
    );
  }
  return normalized;
}

const i18nTextSources = new WeakMap();
const i18nAttrSources = new WeakMap();
const I18N_SKIP = ".lang-switch, script, style, svg, #stars, .dream-castle, .user-theme-bg, [data-no-i18n]";
let currentLang = (() => {
  try {
    const saved = localStorage.getItem("studymate_lang");
    return I18N_LANGS.some((item) => item.code === saved) ? saved : "th";
  } catch {
    return "th";
  }
})();

function translateRawText(raw) {
  if (!raw || !/[\u0E00-\u0E7F]/.test(raw)) return raw;
  const parts = raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
  const lead = parts[1] || "";
  const core = parts[2] || "";
  const trail = parts[3] || "";
  return lead + translateCore(core, currentLang) + trail;
}

function processI18nTextNode(node) {
  const parent = node.parentElement;
  if (!parent || parent.closest(I18N_SKIP)) return;
  let source = i18nTextSources.get(node);
  if (source === undefined) {
    if (!/[\u0E00-\u0E7F]/.test(node.nodeValue || "")) return;
    source = node.nodeValue;
    i18nTextSources.set(node, source);
  }
  const next = translateRawText(source);
  if (node.nodeValue !== next) node.nodeValue = next;
}

function processI18nAttributes(element) {
  if (!(element instanceof Element) || element.closest(I18N_SKIP)) return;
  for (const attr of ["placeholder", "title", "aria-label"]) {
    if (!element.hasAttribute(attr)) continue;
    let map = i18nAttrSources.get(element);
    if (!map) {
      map = new Map();
      i18nAttrSources.set(element, map);
    }
    let source = map.get(attr);
    if (source === undefined) {
      source = element.getAttribute(attr) || "";
      if (!/[\u0E00-\u0E7F]/.test(source)) continue;
      map.set(attr, source);
    }
    const next = translateRawText(source);
    if (element.getAttribute(attr) !== next) element.setAttribute(attr, next);
  }
}

function processI18nTree(root) {
  if (!root) return;
  if (root.nodeType === Node.TEXT_NODE) {
    processI18nTextNode(root);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;
  if (root.nodeType === Node.ELEMENT_NODE) processI18nAttributes(root);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    if (node.nodeType === Node.TEXT_NODE) processI18nTextNode(node);
    else processI18nAttributes(node);
    node = walker.nextNode();
  }
}

function applyLanguage(code) {
  currentLang = code;
  const meta = I18N_LANGS.find((item) => item.code === code) || I18N_LANGS[0];
  document.documentElement.lang = meta.htmlLang;
  processI18nTree(document.documentElement);
  const select = document.getElementById("language-select");
  if (select && select.value !== code) select.value = code;
}

function setupLanguageSwitch() {
  const nav = document.querySelector(".site-nav");
  if (!nav) return;
  const wrap = document.createElement("label");
  wrap.className = "lang-switch";
  wrap.setAttribute("data-no-i18n", "true");
  const globe = document.createElement("span");
  globe.className = "lang-globe";
  globe.setAttribute("aria-hidden", "true");
  globe.textContent = "🌐";
  const select = document.createElement("select");
  select.id = "language-select";
  select.setAttribute("aria-label", "เลือกภาษา");
  I18N_LANGS.forEach((item) => {
    const option = document.createElement("option");
    option.value = item.code;
    option.textContent = item.label;
    if (item.code === currentLang) option.selected = true;
    select.appendChild(option);
  });
  select.addEventListener("change", () => {
    try {
      localStorage.setItem("studymate_lang", select.value);
    } catch {
      // เก็บค่าไม่ได้ก็ยังเปลี่ยนภาษาได้ชั่วคราว
    }
    applyLanguage(select.value);
  });
  wrap.append(globe, select);
  nav.appendChild(wrap);
}

setupLanguageSwitch();
if (currentLang !== "th") {
  applyLanguage(currentLang);
} else {
  document.documentElement.lang = "th";
}

const i18nObserver = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    if (mutation.type === "childList") {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) processI18nTextNode(node);
        else if (node.nodeType === Node.ELEMENT_NODE) processI18nTree(node);
      });
    } else if (mutation.type === "characterData") {
      processI18nTextNode(mutation.target);
    } else if (mutation.type === "attributes") {
      processI18nAttributes(mutation.target);
    }
  }
});
i18nObserver.observe(document.body, {
  childList: true,
  subtree: true,
  characterData: true,
  attributes: true,
  attributeFilter: ["placeholder", "title", "aria-label"],
});

(function setupStudyMatePwa() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) return;

  let deferredPrompt = null;
  const button = document.createElement("button");
  button.type = "button";
  button.id = "pwa-install-btn";
  button.className = "pwa-install-btn";
  button.textContent = "📲 ติดตั้งแอป StudyMate";
  button.hidden = true;
  button.setAttribute("data-no-i18n", "true");
  document.body.appendChild(button);

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    button.hidden = false;
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    button.hidden = true;
  });

  button.addEventListener("click", async () => {
    if (!deferredPrompt) {
      button.hidden = true;
      return;
    }
    button.hidden = true;
    try {
      await deferredPrompt.prompt();
      await deferredPrompt.userChoice;
    } catch {
      // ผู้ใช้ปิดหน้าต่างติดตั้ง
    }
    deferredPrompt = null;
  });
})();
