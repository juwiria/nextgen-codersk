// ====== Dark Mode ======
const modeToggle = document.getElementById('modeToggle');

function applyTheme(isDark) {
  document.body.classList.toggle('dark-mode', isDark);
  modeToggle.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark' || (!savedTheme && prefersDark)) applyTheme(true);

if (modeToggle) {
  modeToggle.addEventListener('click', () => {
    applyTheme(!document.body.classList.contains('dark-mode'));
  });
}

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
  if (!localStorage.getItem('theme')) applyTheme(e.matches);
});

// ====== Live Clock ======
function updateClock() {
  const clockEl = document.getElementById("clock");
  if (!clockEl) return;
  const now = new Date();
  clockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
setInterval(updateClock, 1000);
updateClock();

// ====== Motivational Text ======
const quotes = [
  "Start small, stay consistent.",
  "Time is what you make it.",
  "Discipline equals freedom.",
  "Every minute counts — use it well.",
  "Balance is the secret to success."
];

function showRandomQuote() {
  const quoteEl = document.getElementById("motivational-text");
  if (!quoteEl) return;
  const quote = quotes[Math.floor(Math.random() * quotes.length)];
  quoteEl.textContent = quote;
}
showRandomQuote();

// ====== Add Task ======
const taskList = document.getElementById("task-list");
const addTaskBtn = document.getElementById("add-task");

if (addTaskBtn && taskList) {
  addTaskBtn.addEventListener("click", () => {
    const newTask = prompt("Add a new task:");
    if (newTask) {
      const li = document.createElement("li");
      li.textContent = newTask + " ✅";
      taskList.appendChild(li);
      // Optional: call TTS if tts.js is loaded
      if (typeof speak === "function") speak(`New task added: ${newTask}`);
    }
  });
}

// ====== Goal Click Popup ======
const goals = document.querySelectorAll(".goal");
goals.forEach(goal => {
  goal.addEventListener("click", () => {
    alert(`Goal Selected: ${goal.dataset.goal}`);
    goal.classList.add("completed");
    setTimeout(() => goal.classList.remove("completed"), 1000);

    // Optional: call TTS if tts.js is loaded
    if (typeof speak === "function") speak(`Goal selected: ${goal.dataset.goal}`);
  });
});

// ====== Notes Popup ======
const noteBtn = document.getElementById('note-btn');
const notePopup = document.getElementById('note-popup');
const closeNote = document.getElementById('close-note');

if (noteBtn && notePopup && closeNote) {
  noteBtn.addEventListener('click', () => notePopup.classList.toggle('active'));
  closeNote.addEventListener('click', () => notePopup.classList.remove('active'));
}
