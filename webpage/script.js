// JavaScript: สิ่งที่เกิดขึ้นตอนกด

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

let homeworks = [];

const form = document.getElementById("add-form");
const list = document.getElementById("homework-list");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = document.getElementById("title").value.trim();
  if (!title) return;
  homeworks.push({
    title,
    due: document.getElementById("due").value,
    exam: document.getElementById("exam").value,
  });
  form.reset();
  renderHomeworks();
});

function renderHomeworks() {
  list.innerHTML = "";
  homeworks.forEach((item, index) => {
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
    deleteButton.addEventListener("click", () => {
      homeworks.splice(index, 1);
      renderHomeworks();
    });
    row.appendChild(deleteButton);

    list.appendChild(row);
  });
}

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

saveButton.addEventListener("click", () => {
  clearInterval(timerId);
  timerId = null;
  const at = new Date().toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" });
  studyLogs.push({ seconds: timerSeconds, at });
  timerSeconds = 0;
  timerDisplay.textContent = formatTime(0);
  saveButton.disabled = true;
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
    at.textContent = "บันทึกเมื่อ " + log.at;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "ลบ";
    deleteButton.className = "delete-btn";
    deleteButton.addEventListener("click", () => {
      studyLogs.splice(index, 1);
      renderStudyLogs();
    });

    row.append(text, at, deleteButton);
    studyLog.appendChild(row);
  });
}
