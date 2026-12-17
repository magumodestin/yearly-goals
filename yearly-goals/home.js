// ========== home.js - Yearly Goals (Supabase version) ==========
const CURRENT_YEAR = new Date().getFullYear();
let goals = [];
let theme = localStorage.getItem("themeYearlyGoals") || "light";
let editingIndex = -1;
let loggedIn = false;

// Escape text so goals can't inject HTML
function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function save() {
  render();
}

// --- THEME ---
function applyTheme() {
  document.body.classList.toggle("dark", theme === "dark");
  document.getElementById("moonIcon").style.display =
    theme === "dark" ? "none" : "block";
  document.getElementById("sunIcon").style.display =
    theme === "dark" ? "block" : "none";
}
function toggleTheme() {
  theme = theme === "dark" ? "light" : "dark";
  localStorage.setItem("themeYearlyGoals", theme);
  applyTheme();
}

// --- GOALS ---
async function addGoal() {
  let input = document.getElementById("goalInput");
  let text = input.value.trim();
  if (!text) return;

  if (!loggedIn) {
    location.href = "login.html";
    return;
  }

  input.value = "";
  const row = await dbAddGoal(CURRENT_YEAR, text);
  if (row) {
    goals.push(row);
    save();
  }
}
function focusAdd() {
  document.getElementById("goalInput").focus();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
async function toggleGoal(i) {
  goals[i].done = !goals[i].done;
  save();
  await dbUpdateGoal(goals[i].id, { done: goals[i].done });
}
async function deleteGoal(i) {
  const id = goals[i].id;
  goals.splice(i, 1);
  if (editingIndex === i) editingIndex = -1;
  save();
  await dbDeleteGoal(id);
}
async function clearDone() {
  if (!loggedIn) return;
  goals = goals.filter((g) => !g.done);
  editingIndex = -1;
  save();
  await dbDeleteDone(CURRENT_YEAR);
}
function startEdit(i) {
  editingIndex = i;
  render();
  let input = document.getElementById("edit-" + i);
  if (input) {
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  }
}
async function saveEdit(i) {
  let input = document.getElementById("edit-" + i);
  if (!input) return;
  let text = input.value.trim();
  editingIndex = -1;
  if (text && text !== goals[i].text) {
    goals[i].text = text;
    save();
    await dbUpdateGoal(goals[i].id, { text: text });
  } else {
    save();
  }
}

// --- HISTORY ---
async function openHistory() {
  let content = document.getElementById("historyContent");
  document.getElementById("historyModal").classList.add("open");

  if (!loggedIn) {
    content.innerHTML = "<p>Log in to see your history.</p>";
    return;
  }

  content.innerHTML = "<p>Loading...</p>";
  const rows = await dbLoadHistory(CURRENT_YEAR);

  if (!rows.length) {
    content.innerHTML = "<p>No history yet. Finish this year first.</p>";
    return;
  }

  const byYear = {};
  rows.forEach((r) => {
    (byYear[r.year] = byYear[r.year] || []).push(r);
  });

  content.innerHTML = "";
  Object.keys(byYear)
    .sort((a, b) => b - a)
    .forEach((y) => {
      const list = byYear[y];
      const done = list.filter((g) => g.done).length;
      const div = document.createElement("div");
      div.className = "history-year";
      div.innerHTML =
        `<h3>${y} — ${done} / ${list.length} achieved</h3>` +
        list
          .map(
            (g) =>
              `<p class="${g.done ? "done" : ""}">${g.done ? "✓ " : "• "}${esc(g.text)}</p>`,
          )
          .join("");
      content.appendChild(div);
    });
}
function closeHistory() {
  document.getElementById("historyModal").classList.remove("open");
}

// --- RENDER ---
function render() {
  document.getElementById("titleText").textContent =
    "My " + CURRENT_YEAR + " Goals";
  document.getElementById("goalInput").placeholder =
    "Write a new goal for " + CURRENT_YEAR + "...";
  document.getElementById("yearBadge").textContent =
    "Current Year • " + CURRENT_YEAR;
  document.getElementById("celebrationText").textContent =
    "You did it for " + CURRENT_YEAR + ". Proud of you.";
  document.title = "My " + CURRENT_YEAR + " Goals";

  let list = document.getElementById("goalList");
  list.innerHTML = "";
  let doneCount = goals.filter((g) => g.done).length;
  document.getElementById("progress").textContent =
    doneCount + " / " + goals.length + " achieved";
  document.getElementById("fill").style.width = goals.length
    ? (doneCount / goals.length) * 100 + "%"
    : "0%";
  let celebration = document.getElementById("celebration");
  if (goals.length > 0 && doneCount === goals.length)
    celebration.classList.add("show");
  else celebration.classList.remove("show");

  goals.forEach((g, i) => {
    let li = document.createElement("li");
    if (g.done) li.className = "done";
    if (editingIndex === i) {
      li.innerHTML = `
        <input type="checkbox" ${g.done ? "checked" : ""} onchange="toggleGoal(${i})">
        <input id="edit-${i}" class="edit-input" type="text" value="${esc(g.text)}" onkeypress="if(event.key==='Enter') saveEdit(${i})" onblur="saveEdit(${i})">
        <button class="icon-btn save-btn" onclick="saveEdit(${i})" aria-label="Save"><svg viewBox="0 0 24 24" fill="none" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg></button>
      `;
    } else {
      li.innerHTML = `
        <input type="checkbox" ${g.done ? "checked" : ""} onchange="toggleGoal(${i})">
        <span>${esc(g.text)}</span>
        <button class="icon-btn edit-btn" onclick="startEdit(${i})" aria-label="Edit goal"><svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg></button>
        <button class="icon-btn del" onclick="deleteGoal(${i})" aria-label="Delete goal"><svg viewBox="0 0 24 24" fill="none" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>
      `;
    }
    list.appendChild(li);
  });
}

document.getElementById("goalInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") addGoal();
});

// --- START ---
(async function init() {
  const { data } = db ? await db.auth.getSession() : { data: {} };
  loggedIn = !!data.session;

  document.getElementById("loginBtn").style.display = loggedIn
    ? "none"
    : "flex";
  document.getElementById("logoutBtn").style.display = loggedIn
    ? "flex"
    : "none";

  goals = loggedIn ? await dbLoadGoals(CURRENT_YEAR) : [];
  applyTheme();
  render();
})();
