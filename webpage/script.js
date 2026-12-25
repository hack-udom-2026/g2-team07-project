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

// ---------- หน้า ตาราง & การบ้าน ----------

if (document.getElementById("add-form")) {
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

  saveButton.addEventListener("click", () => {
    clearInterval(timerId);
    timerId = null;
    const at = new Date().toISOString();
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
      at.textContent =
        "บันทึกเมื่อ " +
        new Date(log.at).toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" });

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
    let totalSeconds = 0;
    const perDay = new Map();
    studyLogs.forEach((log) => {
      totalSeconds += log.seconds;
      const key = startOfDay(new Date(log.at)).getTime();
      perDay.set(key, (perDay.get(key) || 0) + log.seconds);
    });

    const hours = Math.floor(totalSeconds / 3600);

    const today = startOfDay(new Date());
    let days = 0;
    const cursor = new Date(today);
    if (!perDay.has(cursor.getTime())) cursor.setDate(cursor.getDate() - 1);
    while (perDay.has(cursor.getTime())) {
      days++;
      cursor.setDate(cursor.getDate() - 1);
    }

    fireScene.classList.remove("burn", "risk", "dead");
    fireHeading.classList.remove("mood-happy", "mood-angry");
    fireHeading.classList.add(hours >= 1 ? "mood-happy" : "mood-angry");

    const growth = Math.min(0.6 + Math.max(days - 1, 0) * 0.1, 1);
    bigRabbitBody.style.transform = "scale(" + growth + ")";

    if (hours < 1) {
      fireScene.classList.add("dead");
      fireFlame.style.transform = "";
      if (totalSeconds === 0) {
        fireStatus.textContent = "ยังไม่ได้จุดไฟเลย อ่านครบ 1 ชั่วโมงแล้วไฟจะเริ่มขึ้นนะ";
      } else {
        fireStatus.textContent = "อ่านไปแล้ว " + durationText(totalSeconds) + " ยังไม่ครบ 1 ชั่วโมง ไฟยังไม่ขึ้น สู้ ๆ อีกนิดเดียว!";
      }
    } else {
      fireScene.classList.add("burn");
      const size = Math.min(1.6 + (hours - 1) * 0.3, 2.4);
      fireFlame.style.transform = "scale(" + size + ")";
      fireStatus.textContent = "อ่านครบ " + hours + " ชั่วโมงแล้ว ทุกชั่วโมงที่อ่านเพิ่ม ไฟจะสูงขึ้นทีละนิด";
    }

    fireDays.textContent = "อ่านต่อเนื่องกัน " + days + " วัน · กระต่ายค่อย ๆ โตขึ้นทุกวันที่อ่าน";

    const blooms = document.querySelectorAll(".bloom");
    const show = Math.min(days, blooms.length);
    blooms.forEach((bloom, i) => bloom.classList.toggle("bloomed", i < show));
  }

  renderChart();
  renderFire();
}

// ---------- หน้า โน้ตกำลังใจ ----------

if (document.getElementById("note-form")) {
  let notes = [];
  const noteColors = ["sticky-pink", "sticky-yellow", "sticky-purple", "sticky-mint"];

  const noteForm = document.getElementById("note-form");
  const noteInput = document.getElementById("note-input");
  const noteBoard = document.getElementById("note-board");

  noteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = noteInput.value.trim();
    if (!text) return;
    const note = { text, at: new Date().toISOString() };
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

  renderNotes();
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

  groupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = groupTaskInput.value.trim();
    if (!title) return;
    groupTasks.push({
      title,
      subject: groupSubjectInput.value.trim(),
      detail: groupDetailInput.value.trim(),
      owner: groupMemberInput.value.trim() || "ยังไม่ได้มอบหมาย",
      due: groupDueInput.value,
      steps: [],
    });
    groupForm.reset();
    renderGroupTasks();
  });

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
      check.addEventListener("change", () => {
        step.done = check.checked;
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
      deleteStep.addEventListener("click", () => {
        task.steps.splice(stepIndex, 1);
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
    deleteButton.addEventListener("click", () => {
      groupTasks.splice(taskIndex, 1);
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
    stepForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = nameInput.value.trim();
      if (!name) return;
      task.steps.push({
        name,
        owner: ownerInput.value.trim() || "ยังไม่ได้มอบหมาย",
        done: false,
      });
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

  renderGroupTasks();
}
