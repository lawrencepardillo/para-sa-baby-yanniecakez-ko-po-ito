const PASSCODE = "1113";

const lockScreen = document.getElementById('lock-screen');
const form = document.getElementById('passcode-form');
const input = document.getElementById('passcode-input');
const error = document.getElementById('lock-error');
const audio = document.getElementById('bg-audio');
const playBtn = document.getElementById('play-btn');
let playing = false;

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (input.value.trim() === PASSCODE) {
    lockScreen.classList.add('unlocked');
    setTimeout(() => { lockScreen.style.display = 'none'; }, 1000);
    audio.play().then(() => { playBtn.textContent = '❚❚'; playing = true; }).catch(() => {});
  } else {
    error.classList.add('show');
    input.value = '';
    setTimeout(() => error.classList.remove('show'), 1600);
  }
});

const slides = document.querySelectorAll('.slide');
const dotsWrap = document.getElementById('slide-dots');
let current = 0;
let slideTimer;

slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = 'slide-dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', () => goTo(i));
  dotsWrap.appendChild(dot);
});
const dots = document.querySelectorAll('.slide-dot');

function goTo(i) {
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  current = (i + slides.length) % slides.length;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
  resetTimer();
}

function resetTimer() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => goTo(current + 1), 4000);
}

document.getElementById('next-btn').addEventListener('click', () => goTo(current + 1));
document.getElementById('prev-btn').addEventListener('click', () => goTo(current - 1));
resetTimer();

playBtn.addEventListener('click', () => {
  if (playing) { audio.pause(); playBtn.textContent = '▶'; }
  else { audio.play(); playBtn.textContent = '❚❚'; }
  playing = !playing;
});