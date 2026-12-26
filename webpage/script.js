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
  if (!response.ok) throw new Error("API error " + response.status);
  if (response.status === 204) return null;
  return response.json();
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
      categories: ["วิทยาศาสตร์", "ธรรมชาติ", "อวกาศ"],
      fact: "โลกของเราเป็นดาวเคราะห์ดวงที่ 3 นับจากดวงอาทิตย์ และใช้เวลาประมาณ 365 วันโคจรรอบดวงอาทิตย์ 1 รอบ",
      svg: `<svg viewBox="0 0 360 240" preserveAspectRatio="none" role="img" aria-label="ระบบสุริยะ มีดวงอาทิตย์และดาวเคราะห์">
        <rect width="360" height="240" fill="#33305e"/>
        <g fill="#ffffff">
          <circle cx="18" cy="22" r="1.6"/><circle cx="88" cy="14" r="1.2"/><circle cx="150" cy="30" r="1.5"/>
          <circle cx="232" cy="18" r="1.3"/><circle cx="298" cy="26" r="1.6"/><circle cx="346" cy="58" r="1.2"/>
          <circle cx="58" cy="202" r="1.3"/><circle cx="132" cy="214" r="1.5"/><circle cx="252" cy="212" r="1.2"/>
          <circle cx="332" cy="198" r="1.5"/><circle cx="202" cy="58" r="1.1"/><circle cx="266" cy="54" r="1.2"/>
          <circle cx="120" cy="80" r="1.1"/><circle cx="30" cy="120" r="1.2"/>
        </g>
        <circle cx="44" cy="54" r="34" fill="#ffd166" opacity="0.28"/>
        <circle cx="44" cy="54" r="24" fill="#ffd166"/>
        <circle cx="44" cy="54" r="16" fill="#ffe29a"/>
        <text x="44" y="98" font-size="9" font-weight="bold" fill="#ffd166" text-anchor="middle">ดวงอาทิตย์</text>
        <circle cx="106" cy="140" r="6" fill="#c3bed6"/>
        <circle cx="134" cy="140" r="9" fill="#f2a65a"/>
        <circle cx="170" cy="140" r="10" fill="#5cb8e6"/>
        <ellipse cx="166" cy="136" rx="4.5" ry="2.5" fill="#7cc26b"/>
        <ellipse cx="175" cy="144" rx="4" ry="2" fill="#7cc26b"/>
        <circle cx="204" cy="140" r="8" fill="#e2634f"/>
        <circle cx="248" cy="140" r="15" fill="#e8c39a"/>
        <rect x="236" y="131" width="24" height="4" rx="2" fill="#d8a973"/>
        <rect x="238" y="143" width="22" height="4" rx="2" fill="#d8a973"/>
        <circle cx="303" cy="140" r="12" fill="#f5d78e"/>
        <ellipse cx="303" cy="140" rx="23" ry="6" fill="none" stroke="#d9b46a" stroke-width="4" transform="rotate(-16 303 140)"/>
        <g font-size="8" fill="#ffffff" text-anchor="middle">
          <text x="106" y="164">ดาวพุธ</text>
          <text x="134" y="164">ดาวศุกร์</text>
          <text x="170" y="166">โลก</text>
          <text x="204" y="164">ดาวอังคาร</text>
          <text x="250" y="172">ดาวพฤหัสบดี</text>
          <text x="303" y="172">ดาวเสาร์</text>
        </g>
        <text x="180" y="228" font-size="9" fill="#ffffff" opacity="0.75" text-anchor="middle">ดาวเคราะห์โคจรรอบดวงอาทิตย์</text>
      </svg>`,
    },
    {
      name: "วัฏจักรน้ำ",
      categories: ["วิทยาศาสตร์", "ธรรมชาติ", "โลก"],
      fact: "น้ำในทะเลระเหยขึ้นไปเป็นเมฆ ตกลงมาเป็นฝน แล้วไหลกลับสู่ทะเล วนแบบนี้ต่อเนื่องไม่มีวันหมด",
      svg: `<svg viewBox="0 0 360 240" preserveAspectRatio="none" role="img" aria-label="วัฏจักรน้ำ ทะเล ไอน้ำ เมฆ ฝน และน้ำไหลกลับสู่ทะเล">
        <rect width="360" height="240" fill="#cfe9ff"/>
        <text x="12" y="24" font-size="11" font-weight="bold" fill="#1d4f82">วัฏจักรน้ำ</text>
        <circle cx="314" cy="40" r="17" fill="#ffd166"/>
        <g stroke="#ffd166" stroke-width="3" stroke-linecap="round">
          <line x1="314" y1="13" x2="314" y2="20"/>
          <line x1="314" y1="60" x2="314" y2="67"/>
          <line x1="287" y1="40" x2="294" y2="40"/>
          <line x1="334" y1="40" x2="341" y2="40"/>
          <line x1="295" y1="21" x2="300" y2="26"/>
          <line x1="333" y1="59" x2="328" y2="54"/>
          <line x1="333" y1="21" x2="328" y2="26"/>
          <line x1="295" y1="59" x2="300" y2="54"/>
        </g>
        <polygon points="298,240 338,182 360,240" fill="#7cb56e"/>
        <polygon points="196,240 258,116 330,240" fill="#8fbf7f"/>
        <polygon points="238,164 258,116 278,164" fill="#ffffff"/>
        <path d="M0 196 Q30 186 60 196 T120 196 T180 196 L180 240 L0 240 Z" fill="#5aa9e6"/>
        <path d="M20 208 Q35 202 50 208 T80 208" fill="none" stroke="#bfe0f7" stroke-width="2"/>
        <path d="M90 220 Q105 214 120 220 T150 220" fill="none" stroke="#bfe0f7" stroke-width="2"/>
        <g fill="#ffffff">
          <ellipse cx="148" cy="54" rx="21" ry="13"/>
          <ellipse cx="174" cy="47" rx="17" ry="12"/>
          <ellipse cx="197" cy="56" rx="15" ry="10"/>
          <ellipse cx="168" cy="61" rx="22" ry="10"/>
        </g>
        <g stroke="#4d9fdb" stroke-width="2.5" stroke-linecap="round">
          <line x1="150" y1="76" x2="146" y2="94"/>
          <line x1="166" y1="78" x2="162" y2="96"/>
          <line x1="182" y1="78" x2="178" y2="96"/>
          <line x1="198" y1="76" x2="194" y2="94"/>
        </g>
        <text x="172" y="28" font-size="9" font-weight="bold" fill="#1d4f82" text-anchor="middle">ไอน้ำรวมกันเป็นเมฆ</text>
        <text x="172" y="114" font-size="9" font-weight="bold" fill="#1d4f82" text-anchor="middle">ฝนตกลงมา</text>
        <line x1="66" y1="180" x2="88" y2="106" stroke="#2d6fb0" stroke-width="2.5"/>
        <polygon points="90,99 81,108 93,111" fill="#2d6fb0"/>
        <text x="10" y="140" font-size="9" font-weight="bold" fill="#2d6fb0">น้ำระเหยขึ้น</text>
        <line x1="268" y1="170" x2="196" y2="216" stroke="#2d6fb0" stroke-width="2.5"/>
        <polygon points="192,219 198,208 204,218" fill="#2d6fb0"/>
        <text x="210" y="232" font-size="9" font-weight="bold" fill="#1d4f82">น้ำไหลกลับสู่ทะเล</text>
      </svg>`,
    },
    {
      name: "ส่วนประกอบของดอกไม้",
      categories: ["ธรรมชาติ", "พืช"],
      fact: "รากดูดน้ำและแร่ธาตุจากดิน ลำต้นส่งน้ำขึ้นไปเลี้ยงใบและดอก ส่วนใบทำแสงแดดเป็นอาหารได้เอง",
      svg: `<svg viewBox="0 0 360 240" preserveAspectRatio="none" role="img" aria-label="ส่วนประกอบของดอกไม้ ดอก ใบ ลำต้น ราก และดิน">
        <rect width="360" height="240" fill="#eaf6ff"/>
        <rect x="0" y="172" width="360" height="68" fill="#c49a6c"/>
        <g fill="#a97b4e">
          <circle cx="42" cy="200" r="2"/><circle cx="120" cy="216" r="2"/><circle cx="252" cy="206" r="2"/>
          <circle cx="322" cy="222" r="2"/><circle cx="84" cy="226" r="2"/><circle cx="204" cy="224" r="2"/>
        </g>
        <rect x="0" y="166" width="360" height="8" fill="#7cc26b"/>
        <g stroke="#f2e6d4" stroke-width="3" fill="none" stroke-linecap="round">
          <path d="M182 176 C 172 188 158 194 148 204"/>
          <path d="M182 176 C 192 190 206 196 214 206"/>
          <path d="M182 176 C 180 192 178 202 176 214"/>
          <path d="M182 176 C 196 182 210 178 222 184"/>
          <path d="M182 176 C 168 182 154 178 142 184"/>
        </g>
        <line x1="182" y1="176" x2="182" y2="86" stroke="#4e9b4e" stroke-width="6" stroke-linecap="round"/>
        <ellipse cx="150" cy="124" rx="22" ry="9" fill="#63b95f" transform="rotate(-18 150 124)"/>
        <ellipse cx="214" cy="140" rx="22" ry="9" fill="#63b95f" transform="rotate(14 214 140)"/>
        <g fill="#ff9ec4">
          <ellipse cx="182" cy="52" rx="9" ry="16"/>
          <ellipse cx="182" cy="88" rx="9" ry="16"/>
          <ellipse cx="160" cy="70" rx="16" ry="9"/>
          <ellipse cx="204" cy="70" rx="16" ry="9"/>
          <ellipse cx="166" cy="55" rx="14" ry="8" transform="rotate(-45 166 55)"/>
          <ellipse cx="198" cy="55" rx="14" ry="8" transform="rotate(45 198 55)"/>
          <ellipse cx="166" cy="85" rx="14" ry="8" transform="rotate(45 166 85)"/>
          <ellipse cx="198" cy="85" rx="14" ry="8" transform="rotate(-45 198 85)"/>
        </g>
        <circle cx="182" cy="70" r="10" fill="#ffd166"/>
        <g stroke="#4a3b63" stroke-width="1" stroke-dasharray="3 3">
          <line x1="216" y1="60" x2="250" y2="44"/>
          <line x1="98" y1="152" x2="130" y2="130"/>
          <line x1="186" y1="128" x2="250" y2="128"/>
          <line x1="110" y1="218" x2="148" y2="203"/>
          <line x1="296" y1="192" x2="268" y2="196"/>
        </g>
        <g font-size="10" font-weight="bold" fill="#4a3b63">
          <text x="254" y="47">ดอก</text>
          <text x="74" y="156">ใบ</text>
          <text x="254" y="131">ลำต้น</text>
          <text x="84" y="224">ราก</text>
          <text x="302" y="196">ดิน</text>
        </g>
      </svg>`,
    },
    {
      name: "สีรุ้งเจ็ดสี",
      categories: ["วิทยาศาสตร์", "ธรรมชาติ", "แสงสี"],
      fact: "สีรุ้งเกิดเมื่อแสงแดดผ่านหยดน้ำในอากาศแล้วแยกออกเป็น 7 สี คือ แดง ส้ม เหลือง เขียว ฟ้า น้ำเงิน ม่วง",
      svg: `<svg viewBox="0 0 360 240" preserveAspectRatio="none" role="img" aria-label="สีรุ้งเจ็ดสี แดง ส้ม เหลือง เขียว ฟ้า น้ำเงิน ม่วง">
        <rect width="360" height="240" fill="#e8f4ff"/>
        <rect x="0" y="196" width="360" height="44" fill="#a8e08c"/>
        <circle cx="34" cy="36" r="16" fill="#ffd166"/>
        <g stroke="#ffd166" stroke-width="3" stroke-linecap="round">
          <line x1="34" y1="12" x2="34" y2="18"/>
          <line x1="34" y1="54" x2="34" y2="60"/>
          <line x1="10" y1="36" x2="16" y2="36"/>
          <line x1="52" y1="36" x2="58" y2="36"/>
          <line x1="17" y1="19" x2="21" y2="23"/>
          <line x1="47" y1="49" x2="51" y2="53"/>
          <line x1="51" y1="19" x2="47" y2="23"/>
          <line x1="17" y1="49" x2="21" y2="53"/>
        </g>
        <g fill="none" stroke-width="11">
          <path d="M30 196 A150 150 0 0 1 330 196" stroke="#e84a4a"/>
          <path d="M41 196 A139 139 0 0 1 319 196" stroke="#f2913d"/>
          <path d="M52 196 A128 128 0 0 1 308 196" stroke="#ffd166"/>
          <path d="M63 196 A117 117 0 0 1 297 196" stroke="#7cc26b"/>
          <path d="M74 196 A106 106 0 0 1 286 196" stroke="#5cb8e6"/>
          <path d="M85 196 A95 95 0 0 1 275 196" stroke="#4a6fe8"/>
          <path d="M96 196 A84 84 0 0 1 264 196" stroke="#9b6bd8"/>
        </g>
        <g font-size="8" font-weight="bold" text-anchor="middle">
          <text x="180" y="49" fill="#ffffff">แดง</text>
          <text x="180" y="60" fill="#ffffff">ส้ม</text>
          <text x="180" y="71" fill="#8a6d1e">เหลือง</text>
          <text x="180" y="82" fill="#ffffff">เขียว</text>
          <text x="180" y="93" fill="#ffffff">ฟ้า</text>
          <text x="180" y="104" fill="#ffffff">น้ำเงิน</text>
          <text x="180" y="115" fill="#ffffff">ม่วง</text>
        </g>
        <g fill="#ffffff">
          <ellipse cx="40" cy="193" rx="44" ry="20"/>
          <ellipse cx="14" cy="202" rx="24" ry="14"/>
          <ellipse cx="84" cy="203" rx="30" ry="16"/>
          <ellipse cx="320" cy="193" rx="44" ry="20"/>
          <ellipse cx="346" cy="202" rx="24" ry="14"/>
          <ellipse cx="276" cy="203" rx="30" ry="16"/>
        </g>
        <circle cx="140" cy="212" r="3.5" fill="#ff9ec4"/>
        <circle cx="154" cy="218" r="2.5" fill="#ffd166"/>
        <circle cx="230" cy="212" r="3.5" fill="#9b6bd8"/>
        <circle cx="244" cy="218" r="2.5" fill="#ff9ec4"/>
      </svg>`,
    },
    {
      name: "วงจรชีวิตผีเสื้อ",
      categories: ["ธรรมชาติ", "สัตว์"],
      fact: "ผีเสื้อเริ่มจากไข่ ฟักออกมาเป็นหนอนกินใบไม้จนโต แล้วเข้าดักแด้ ก่อนกลายเป็นผีเสื้อเต็มวัยและออกวางไข่ต่อ วนแบบนี้เรื่อยไป",
      svg: `<svg viewBox="0 0 360 240" preserveAspectRatio="none" role="img" aria-label="วงจรชีวิตผีเสื้อ ไข่ หนอน ดักแด้ ผีเสื้อ">
        <rect width="360" height="240" fill="#eaf6ff"/>
        <rect x="0" y="200" width="360" height="40" fill="#a8e08c"/>
        <ellipse cx="75" cy="78" rx="26" ry="12" fill="#7cc26b" transform="rotate(-12 75 78)"/>
        <ellipse cx="75" cy="70" rx="7" ry="9" fill="#ffffff" stroke="#d9ccf7" stroke-width="1"/>
        <circle cx="73" cy="67" r="0.9" fill="#d9ccf7"/>
        <circle cx="77" cy="72" r="0.9" fill="#d9ccf7"/>
        <g fill="#7cc26b">
          <circle cx="225" cy="80" r="8"/>
          <circle cx="240" cy="76" r="8.5"/>
          <circle cx="255" cy="74" r="9"/>
          <circle cx="270" cy="76" r="8.5"/>
        </g>
        <circle cx="285" cy="79" r="10" fill="#63b95f"/>
        <circle cx="282" cy="76" r="1.6" fill="#2d5b2d"/>
        <circle cx="288" cy="76" r="1.6" fill="#2d5b2d"/>
        <path d="M282 70 Q278 62 272 60" fill="none" stroke="#2d5b2d" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M288 70 Q292 62 298 60" fill="none" stroke="#2d5b2d" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M320 130 Q290 140 268 152" fill="none" stroke="#8a6d3b" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="268" cy="172" rx="10" ry="24" fill="#c9a06b" stroke="#a97b4e" stroke-width="1.5" transform="rotate(8 268 172)"/>
        <line x1="260" y1="160" x2="277" y2="156" stroke="#a97b4e" stroke-width="1.5"/>
        <line x1="259" y1="170" x2="277" y2="167" stroke="#a97b4e" stroke-width="1.5"/>
        <line x1="259" y1="180" x2="276" y2="178" stroke="#a97b4e" stroke-width="1.5"/>
        <ellipse cx="58" cy="158" rx="14" ry="10" fill="#ff9ec4" transform="rotate(-30 58 158)"/>
        <ellipse cx="102" cy="158" rx="14" ry="10" fill="#ff9ec4" transform="rotate(30 102 158)"/>
        <ellipse cx="62" cy="186" rx="10" ry="8" fill="#b3a1ec" transform="rotate(-20 62 186)"/>
        <ellipse cx="98" cy="186" rx="10" ry="8" fill="#b3a1ec" transform="rotate(20 98 186)"/>
        <circle cx="55" cy="156" r="2" fill="#ffffff"/>
        <circle cx="105" cy="156" r="2" fill="#ffffff"/>
        <ellipse cx="80" cy="172" rx="4" ry="16" fill="#4a3b63"/>
        <circle cx="80" cy="152" r="4" fill="#4a3b63"/>
        <path d="M78 149 Q72 138 66 134" fill="none" stroke="#4a3b63" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M82 149 Q88 138 94 134" fill="none" stroke="#4a3b63" stroke-width="1.5" stroke-linecap="round"/>
        <g stroke="#4a6fe8" stroke-width="2.5" fill="none">
          <line x1="112" y1="86" x2="198" y2="80"/>
          <line x1="283" y1="95" x2="277" y2="138"/>
          <line x1="240" y1="175" x2="120" y2="175"/>
          <line x1="108" y1="148" x2="100" y2="100"/>
        </g>
        <g fill="#4a6fe8">
          <polygon points="205,80 194,75 194,85"/>
          <polygon points="277,144 282,135 274,134"/>
          <polygon points="114,175 125,170 125,180"/>
          <polygon points="99,96 104,105 97,106"/>
        </g>
        <g font-size="9" font-weight="bold" fill="#4a3b63" text-anchor="middle">
          <text x="75" y="105">1 ไข่</text>
          <text x="252" y="110">2 หนอน</text>
          <text x="268" y="220">3 ดักแด้</text>
          <text x="80" y="220">4 ผีเสื้อ</text>
        </g>
      </svg>`,
    },
    {
      name: "สามสถานะของน้ำ",
      categories: ["วิทยาศาสตร์", "ธรรมชาติ", "โลก"],
      fact: "น้ำมี 3 สถานะ คือ ของแข็ง (น้ำแข็ง) ของเหลว (น้ำ) และแก๊ส (ไอน้ำ) อุ่นขึ้นน้ำจะหลอมเหลวและระเหยเป็นไอ เย็นลงไอน้ำจะกลั่นตัวและแข็งตัวเป็นน้ำแข็งได้",
      svg: `<svg viewBox="0 0 360 240" preserveAspectRatio="none" role="img" aria-label="สามสถานะของน้ำ น้ำแข็ง น้ำ และไอน้ำ">
        <rect width="360" height="240" fill="#eaf6ff"/>
        <polygon points="38,118 80,118 80,162 38,162" fill="#cfe9ff" stroke="#7fb8dd" stroke-width="1.5"/>
        <polygon points="38,118 54,102 96,102 80,118" fill="#eef7ff" stroke="#7fb8dd" stroke-width="1.5"/>
        <polygon points="80,118 96,102 96,146 80,162" fill="#a8d4f0" stroke="#7fb8dd" stroke-width="1.5"/>
        <line x1="52" y1="112" x2="64" y2="112" stroke="#7fb8dd" stroke-width="1"/>
        <line x1="66" y1="112" x2="78" y2="112" stroke="#7fb8dd" stroke-width="1"/>
        <line x1="54" y1="140" x2="70" y2="140" stroke="#7fb8dd" stroke-width="1"/>
        <path d="M162 112 L198 112 L192 166 L168 166 Z" fill="none" stroke="#4a3b63" stroke-width="2" stroke-linejoin="round"/>
        <path d="M167 134 L193 134 L189.5 162 L170.5 162 Z" fill="#5cb8e6"/>
        <circle cx="176" cy="145" r="1.6" fill="#bfe0f7"/>
        <circle cx="186" cy="152" r="1.6" fill="#bfe0f7"/>
        <path d="M272 162 Q272 132 300 132 Q328 132 328 162 Z" fill="#f2a65a" stroke="#d88b3f" stroke-width="1.5"/>
        <path d="M286 132 Q300 118 314 132" fill="none" stroke="#4a3b63" stroke-width="3" stroke-linecap="round"/>
        <polygon points="326,150 344,140 340,155" fill="#f2a65a" stroke="#d88b3f" stroke-width="1"/>
        <g stroke="#8aa8c8" stroke-width="2.5" fill="none" stroke-linecap="round">
          <path d="M346 132 q4 -6 0 -12 q-4 -6 0 -12"/>
          <path d="M354 126 q4 -6 0 -12"/>
          <path d="M300 124 q4 -6 0 -12"/>
        </g>
        <g stroke="#4a6fe8" stroke-width="2.5" fill="none">
          <line x1="100" y1="132" x2="152" y2="132"/>
          <line x1="202" y1="132" x2="258" y2="132"/>
          <line x1="264" y1="172" x2="202" y2="172"/>
          <line x1="158" y1="172" x2="100" y2="172"/>
        </g>
        <g fill="#4a6fe8">
          <polygon points="158,132 148,127 148,137"/>
          <polygon points="264,132 254,127 254,137"/>
          <polygon points="196,172 206,167 206,177"/>
          <polygon points="94,172 104,167 104,177"/>
        </g>
        <g font-size="9" font-weight="bold" fill="#4a3b63" text-anchor="middle">
          <text x="128" y="124">หลอมเหลว</text>
          <text x="235" y="124">ระเหย</text>
          <text x="235" y="188">กลั่นตัว</text>
          <text x="128" y="188">แข็งตัว</text>
        </g>
        <g font-size="10" font-weight="bold" fill="#4a3b63" text-anchor="middle">
          <text x="60" y="196">น้ำแข็ง</text>
          <text x="180" y="196">น้ำ</text>
          <text x="300" y="196">ไอน้ำ</text>
        </g>
        <g font-size="7.5" fill="#1d4f82" text-anchor="middle">
          <text x="60" y="208">ของแข็ง</text>
          <text x="180" y="208">ของเหลว</text>
          <text x="300" y="208">แก๊ส</text>
        </g>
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
