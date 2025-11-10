    // ===== Notes =====
    const noteBtn = document.getElementById('note-btn');
    const notePopup = document.getElementById('note-popup');
    const closeNote = document.getElementById('close-note');
    if (noteBtn && notePopup && closeNote) {
      noteBtn.addEventListener('click', () => notePopup.classList.toggle('active'));
      closeNote.addEventListener('click', () => notePopup.classList.remove('active'));
    }
 
    // ===== Dark Mode =====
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
 
    // ===== Budget Tracker =====
    let totalBudget = 0;
    let spent = 0;
    const totalDisplay = document.getElementById("total-budget");
    const spentDisplay = document.getElementById("amount-spent");
 
    document.getElementById("add-budget").addEventListener("click", () => {
      const amount = parseFloat(prompt("Enter budget amount:"));
      if (!isNaN(amount)) {
        totalBudget += amount;
        totalDisplay.textContent = totalBudget.toFixed(2);
        updateChart();
      }
    });
 
    document.getElementById("log-spending").addEventListener("click", () => {
      const amount = parseFloat(prompt("Enter spending amount:"));
      if (!isNaN(amount)) {
        spent += amount;
        spentDisplay.textContent = spent.toFixed(2);
        updateChart();
        if (spent > totalBudget) alert("⚠️ You’ve exceeded your total budget!");
      }
    });
 
    // ===== Purchases =====
    const purchaseLog = document.getElementById("purchase-log");
    document.getElementById("add-purchase").addEventListener("click", () => {
      const item = prompt("Item name:");
      const useful = confirm("Was this purchase useful?");
      if (item) {
        const li = document.createElement("li");
        li.textContent = `${item} - ${useful ? "Useful ✅" : "Not useful ❌"}`;
        purchaseLog.appendChild(li);
      }
    });
 
    // ===== Spending Chart =====
    const ctx = document.getElementById("spendingChart").getContext("2d");
    const spendingChart = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: ["Spent", "Remaining"],
        datasets: [{
          data: [0,1], // empty grey chart
          backgroundColor: ["#3b7a57", "#c8d9e6"],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: "bottom" } }
      }
    });
 
    function updateChart() {
      const total = totalBudget || 1;
      spendingChart.data.datasets[0].data = [spent, Math.max(total - spent, 0)];
      spendingChart.update();
    }
 
    // ===== Savings Goal =====
    let goalName = "";
    let goalTarget = 0;
    let goalSaved = 0;
    const goalNameDisplay = document.getElementById("goal-name");
    const goalTargetDisplay = document.getElementById("goal-target");
    const goalSavedDisplay = document.getElementById("goal-saved");
    const goalProgress = document.getElementById("goal-progress");
 
    document.getElementById("set-goal").addEventListener("click", () => {
      goalName = prompt("Enter goal name:");
      goalTarget = parseFloat(prompt("Enter target amount (EGP):"));
      if (goalName && !isNaN(goalTarget)) {
        goalNameDisplay.textContent = goalName;
        goalTargetDisplay.textContent = goalTarget.toFixed(2);
        updateGoalProgress();
      }
    });
 
    document.getElementById("add-saving").addEventListener("click", () => {
      const amount = parseFloat(prompt("Enter saving amount:"));
      if (!isNaN(amount)) {
        goalSaved += amount;
        goalSavedDisplay.textContent = goalSaved.toFixed(2);
        updateGoalProgress();
      }
    });
 
    function updateGoalProgress() {
      const percent = goalTarget ? Math.min((goalSaved / goalTarget) * 100, 100) : 0;
      goalProgress.style.width = percent + "%";
    }
 