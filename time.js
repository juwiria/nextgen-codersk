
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






    // ================== Timer ==================
    let timerInterval;
    let totalSeconds = 0;
    function updateTimer() {
      totalSeconds++;
      const hrs = String(Math.floor(totalSeconds/3600)).padStart(2,'0');
      const mins = String(Math.floor((totalSeconds%3600)/60)).padStart(2,'0');
      const secs = String(totalSeconds%60).padStart(2,'0');
      document.getElementById('timer').textContent = `${hrs}:${mins}:${secs}`;
    }
    function startTimer(){ if(!timerInterval) timerInterval = setInterval(updateTimer,1000);}
    function stopTimer(){ clearInterval(timerInterval); timerInterval=null;}
    function resetTimer(){ stopTimer(); totalSeconds=0; document.getElementById('timer').textContent="00:00:00"; }

    // ================== Notes ==================
    const noteBtn = document.getElementById('note-btn');
    const notePopup = document.getElementById('note-popup');
    const closeNote = document.getElementById('close-note');
    noteBtn.addEventListener('click', () => notePopup.classList.toggle('active'));
    closeNote.addEventListener('click', () => notePopup.classList.remove('active'));

    // ================== Tasks ==================
    const taskList = document.getElementById('task-list');
    document.getElementById('add-task-btn').addEventListener('click', () => {
      const taskText = prompt("Enter your new task:");
      if(taskText){
        const taskDiv = document.createElement('div');
        taskDiv.classList.add('task-box');
        taskDiv.innerHTML = `${taskText} <button class="delete-task">❌</button>`;
        taskList.appendChild(taskDiv);
        attachTaskDelete(taskDiv.querySelector('.delete-task'));
      }
    });

    function attachTaskDelete(btn){
      btn.addEventListener('click', () => btn.parentElement.remove());
    }

    document.querySelectorAll('.delete-task').forEach(attachTaskDelete);

    // ================== Sleep Tracker ==================
    document.getElementById('calculate-sleep').addEventListener('click', () => {
      const start = document.getElementById('sleep-start').value;
      const end = document.getElementById('sleep-end').value;
      if(!start || !end){ alert("Please enter both start and end times!"); return;}
      let startTime = new Date(`1970-01-01T${start}:00`);
      let endTime = new Date(`1970-01-01T${end}:00`);
      let diff = (endTime - startTime)/3600000;
      if(diff<0) diff+=24;
      document.getElementById('sleep-output').textContent = `You slept: ${diff.toFixed(2)} hours 🌙`;
    });