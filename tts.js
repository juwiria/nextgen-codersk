// ====== TTS Functions ======
function speak(text) {
  if ('speechSynthesis' in window) {
    stopSpeaking(); // Stop previous speech before starting new
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;   // Speed
    utterance.pitch = 1;  // Pitch
    window.speechSynthesis.speak(utterance);
  } else {
    alert('Sorry, your browser does not support text-to-speech.');
  }
}

function stopSpeaking() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

// ====== Talkative Mode Toggle ======
let ttsActive = false;
const ttsBtn = document.getElementById('tts-btn');
const ttsStopBtn = document.getElementById('tts-stop-btn');

if (ttsBtn) {
  ttsBtn.addEventListener('click', () => {
    ttsActive = !ttsActive;
    speak(ttsActive ? 'Talkative Mode activated' : 'Talkative Mode deactivated');
  });
}

// Stop button
if (ttsStopBtn) {
  ttsStopBtn.addEventListener('click', stopSpeaking);
}

// ====== Hover / Click TTS ======
// Any element with a "data-tts" attribute will speak its text on hover or click
document.querySelectorAll('[data-tts]').forEach(el => {
  el.addEventListener('mouseenter', () => {
    if (ttsActive) speak(el.dataset.tts);
  });
  el.addEventListener('click', () => {
    if (ttsActive) speak(el.dataset.tts);
  });
});
