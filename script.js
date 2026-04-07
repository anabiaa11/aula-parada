let startTime = null;
let timerInterval = null;
let cycleInterval = null;
let cycles = 0;

function updateTimer() {
  const now = new Date();
  const diff = Math.floor((now - startTime) / 1000);

  const m = String(Math.floor(diff / 60)).padStart(2,'0');
  const s = String(diff % 60).padStart(2,'0');

  document.getElementById('timer').innerText = `${m}:${s}`;
}

function getTime() {
  return new Date().toLocaleTimeString();
}

function addEvent(text) {
  const el = document.getElementById('timeline');
  const div = document.createElement('div');
  div.className = 'event';
  div.innerText = `${getTime()} - ${text}`;
  el.prepend(div);
}

function startStop() {
  if (timerInterval) return;

  startTime = new Date();
  addEvent('🚨 Parada iniciada');

  timerInterval = setInterval(updateTimer, 1000);

  cycleInterval = setInterval(() => {
    cycles++;
    addEvent(`⚠️ Trocar reanimador (${cycles})`);
    navigator.vibrate?.(500);
    alert('Trocar reanimador!');
  }, 120000);
}

function stopTimer() {
  clearInterval(timerInterval);
  clearInterval(cycleInterval);

  const diff = Math.floor((new Date() - startTime) / 1000);
  const total = `${Math.floor(diff/60)}min ${diff%60}s`;

  document.getElementById('totalTime').innerText = `Duração: ${total}`;
  addEvent(`✅ Finalizado (${total})`);
}

function resetTimer() {
  clearInterval(timerInterval);
  clearInterval(cycleInterval);

  timerInterval = null;
  cycleInterval = null;
  startTime = null;
  cycles = 0;

  document.getElementById('timer').innerText = '00:00';
  document.getElementById('totalTime').innerText = '';
  document.getElementById('timeline').innerHTML = '';
}

function addMedication() {
  addEvent('💉 Adrenalina aplicada');
}

function addShock() {
  const j = prompt('Joules:', '200');
  if (j) addEvent(`⚡ Choque ${j}J`);
}