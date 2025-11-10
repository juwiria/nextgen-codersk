// Notes popup functionality
const noteBtn = document.getElementById('note-btn');
const notePopup = document.getElementById('note-popup');
const closeNote = document.getElementById('close-note');

noteBtn.addEventListener('click', () => notePopup.classList.toggle('active'));
closeNote.addEventListener('click', () => notePopup.classList.remove('active'));

// Dark mode toggle
const modeToggle = document.getElementById('modeToggle');
function applyTheme(isDark) {
  document.body.classList.toggle('dark-mode', isDark);
  modeToggle.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark' || (!savedTheme && prefersDark)) applyTheme(true);

modeToggle.addEventListener('click', () => applyTheme(!document.body.classList.contains('dark-mode')));
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
  if (!localStorage.getItem('theme')) applyTheme(e.matches);
});

// Goal and step tracking
const goalList = document.getElementById('goal-list');
const stepList = document.getElementById('step-list');
const addGoalBtn = document.getElementById('add-goal');
const addStepBtn = document.getElementById('add-step');

function calculateProgress() {
  const totalGoals = goalList.querySelectorAll('li').length;
  const totalSteps = stepList.querySelectorAll('li').length;
  const completedGoals = goalList.querySelectorAll('input:checked').length;
  const completedSteps = stepList.querySelectorAll('input:checked').length;
  return { total: totalGoals + totalSteps, completed: completedGoals + completedSteps };
}

const ctx = document.getElementById('goalChart').getContext('2d');
const progressData = calculateProgress();
const goalChart = new Chart(ctx, {
  type: 'doughnut',
  data: {
    labels: ['Completed', 'Remaining'],
    datasets: [{ data: [progressData.completed, progressData.total - progressData.completed], backgroundColor: ['#3b7a57', '#c8d9e6'], borderWidth: 1 }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'bottom', labels: { color: '#2f4156', font: { size: 14 } } } }
  }
});

function updateChart() {
  const progress = calculateProgress();
  goalChart.data.datasets[0].data = [progress.completed, progress.total - progress.completed];
  goalChart.update();
}

document.addEventListener('change', (e) => { if (e.target.type === 'checkbox') updateChart(); });

addGoalBtn.addEventListener('click', () => {
  const newGoal = prompt("Enter a new goal:");
  if (newGoal && newGoal.trim() !== "") {
    const li = document.createElement('li');
    li.innerHTML = `<input type="checkbox" aria-label="${newGoal}"> ${newGoal}`;
    goalList.appendChild(li);
    updateChart();
  }
});

addStepBtn.addEventListener('click', () => {
  const newStep = prompt("Enter a new step to achieve your goals:");
  if (newStep && newStep.trim() !== "") {
    const li = document.createElement('li');
    li.innerHTML = `<input type="checkbox" aria-label="${newStep}"> ${newStep}`;
    stepList.appendChild(li);
    updateChart();
  }
});

updateChart();