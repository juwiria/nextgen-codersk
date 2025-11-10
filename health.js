// ================== Notes ==================
const noteBtn = document.getElementById('note-btn');
const notePopup = document.getElementById('note-popup');
const closeNote = document.getElementById('close-note');

if (noteBtn && notePopup && closeNote) {
  noteBtn.addEventListener('click', () => notePopup.classList.toggle('active'));
  closeNote.addEventListener('click', () => notePopup.classList.remove('active'));
}


  const modeToggle = document.getElementById('modeToggle');
 
  function applyTheme(isDark) {
    document.body.classList.toggle('dark-mode', isDark);
    modeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }
 
  // Detect system preference
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const savedTheme = localStorage.getItem('theme');
 
  // Apply saved or system preference
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    applyTheme(true);
  }
 
  // Toggle manually
  modeToggle.addEventListener('click', () => {
    const isDark = !document.body.classList.contains('dark-mode');
    applyTheme(isDark);
  });
 
  // React to system changes (if user hasn’t overridden)
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    const userTheme = localStorage.getItem('theme');
    if (!userTheme) {
      applyTheme(e.matches);
    }
  });




    // Motivational Text
    const quotes = [
      "Health is wealth — take care of your body.",
      "Consistency is key.",
      "Hydrate, move, repeat.",
      "Small steps every day lead to big changes.",
      "Energy flows where attention goes."
    ];
    document.getElementById("motivational-text").textContent =
      quotes[Math.floor(Math.random() * quotes.length)];

    // Water Tracker with Progress
    let waterCount = 0;
    const waterDisplay = document.getElementById("water-count");
    const progressFill = document.getElementById("progress-fill");
    document.getElementById("drink-water").addEventListener("click", () => {
      waterCount++;
      waterDisplay.textContent = `Glasses drunk: ${waterCount}`;
      let progress = Math.min((waterCount / 8) * 100, 100);
      progressFill.style.width = `${progress}%`;
      if (waterCount % 8 === 0) alert("Great! You've hit 8 glasses today! 💧");
    });

    // Quick Fitness Log
    const fitnessLog = document.getElementById("fitness-log");
    document.getElementById("add-workout").addEventListener("click", () => {
      const workout = prompt("What workout did you do?");
      if (workout) {
        const li = document.createElement("li");
        li.textContent = `${workout} ✅`;
        fitnessLog.appendChild(li);
      }
    });

    // Meal Tracker Function
    function logMeal(mealId) {
      const meal = prompt("Enter your meal:");
      if (meal) {
        document.querySelector(`#${mealId} span`).textContent = meal;
      }
    }

    // Daily Challenge Logic (Updated)
    const challenges = [
      "Do 20 squats right now!",
      "Stretch for 3 minutes.",
      "Drink one more glass of water.",
      "Take a 5-minute walk outside.",
      "Hold a 30-second plank!"
    ];
    const challengeTextElement = document.getElementById("challenge-text");
    const newChallengeButton = document.getElementById("new-challenge-btn");
    
    // Function to select and display a challenge
    function setRandomChallenge() {
      challengeTextElement.textContent =
        challenges[Math.floor(Math.random() * challenges.length)];
    }

    // Set the initial challenge when the page loads
    setRandomChallenge();

    // Attach the function to the new button for on-demand change
    if (newChallengeButton) {
        newChallengeButton.addEventListener("click", setRandomChallenge);
    }