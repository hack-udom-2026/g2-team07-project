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
  const init = { ...options };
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
      if (isLoginPage) {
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
    try {
      await api("/api/auth/login", { method: "POST", body: { email, password } });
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
    if (password !== confirm) {
      showAuthMessage(message, "รหัสผ่านทั้งสองช่องไม่ตรงกัน", "error");
      return;
    }
    try {
      await api("/api/auth/register", {
        method: "POST",
        body: { display_name, email, password },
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
  const avatarInput = document.getElementById("profile-avatar-input");
  const logoutButton = document.getElementById("logout-button");

  function fillProfile(user) {
    document.getElementById("profile-avatar").textContent = user.avatar || "🌸";
    document.getElementById("profile-display-name").textContent = user.display_name;
    document.getElementById("profile-email").textContent = user.email;
    document.getElementById("profile-bio").textContent = user.bio || "ยังไม่มีคำแนะนำตัว";
    document.getElementById("profile-school").textContent = user.school || "-";
    document.getElementById("profile-grade").textContent = user.grade || "-";
    document.getElementById("profile-name-input").value = user.display_name || "";
    document.getElementById("profile-school-input").value = user.school || "";
    document.getElementById("profile-grade-input").value = user.grade || "";
    document.getElementById("profile-bio-input").value = user.bio || "";
    avatarInput.value = user.avatar || "🌸";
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
      avatarInput.value = button.dataset.avatar;
      document.getElementById("profile-avatar").textContent = button.dataset.avatar;
    });
  });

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
          avatar: avatarInput.value.trim(),
        },
      });
      fillProfile(updated);
      showAuthMessage(message, "บันทึกข้อมูลผู้ใช้เรียบร้อยแล้ว", "success");
    } catch (error) {
      showAuthMessage(message, error.message || "บันทึกข้อมูลไม่สำเร็จ", "error");
    }
  });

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
      });
      row.appendChild(deleteButton);

      list.appendChild(row);
    });
  }

  async function loadHomeworks() {
    homeworks = await api("/api/homeworks");
    renderHomeworks();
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
    const goalSeconds = 300;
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

    const growth = Math.min(0.6 + Math.max(days - 1, 0) * 0.1, 1);
    bigRabbitBody.style.transform = "scale(" + growth + ")";

    if (fireLevel < 1) {
      fireScene.classList.add("dead");
      fireFlame.style.transform = "";
      if (todaySeconds === 0) {
        fireStatus.textContent = "วันนี้ยังไม่ได้อ่านหนังสือ อ่านครบ 5 นาทีแล้วไฟจะเริ่มขึ้นนะ";
      } else {
        fireStatus.textContent =
          "วันนี้อ่านไปแล้ว " + durationText(todaySeconds) + " ขาดอีก " +
          durationText(goalSeconds - todaySeconds) + " ไฟจึงจะขึ้น";
      }
    } else {
      fireScene.classList.add("burn");
      const size = Math.min(1 + (fireLevel - 1) * 0.08, 2.4);
      fireFlame.style.transform = "scale(" + size + ")";
      fireStatus.textContent =
        todaySeconds >= goalSeconds
          ? "วันนี้อ่านครบ 5 นาทีแล้ว ไฟสว่างขึ้น " + fireLevel +
            " ระดับ กระต่ายโตขึ้นอีกนิด ทุกวันที่อ่านครบ 5 นาทีไฟจะโตขึ้น"
          : "วันนี้ยังไม่ครบ 5 นาที (อ่านไปแล้ว " + durationText(todaySeconds) +
            ") แต่ไฟยังติดจากวันก่อน อ่านครบ 5 นาทีวันนี้เพื่อไม่ให้ไฟดับนะ";
    }

    fireDays.textContent =
      "อ่านต่อเนื่องกัน " + days + " วัน (วันละ 5 นาที) · ถ้าขาดอ่านหนึ่งวัน ไฟดับและกระต่ายจะเริ่มใหม่หมด";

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
  "เกมจิ๊กซอว์": "puzzle",
  "Homework & Exam Calendar": "calendar",
  "ตารางเรียนประจำสัปดาห์": "table",
  "Focus Room": "book",
  "กองไฟความขยัน (วันละ 5 นาที)": "fire",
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
