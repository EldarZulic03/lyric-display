const lyrics = `When I met you in the summer
Took my heart beat sound
We fell in love,
As the leaves turned brown
And we could be together baby
As long as skies are blue
You act so innocent now
But you lied so soon
When I met you in the summer

When I met you in the summer
Took my heart beat sound
We fell in love
As the leaves turned brown
And we could be together baby
As long as skies are blue
You act so innocent now
But you lied so soon
When I met you in the summer

Summer

When I met you in the summer`
  .split('\n')
  .map(l => l.trim() === '' ? '♪' : l);

let current = 0;
let isPlaying = false;
let playInterval = null;
let speedMultiplier = 1;

const display      = document.getElementById('lyric-display');
const lineNum      = document.getElementById('line-number');
const progress     = document.getElementById('progress');
const barFill      = document.getElementById('progress-bar-fill');
const btnPrev      = document.getElementById('btn-prev');
const btnNext      = document.getElementById('btn-next');
const btnPlay      = document.getElementById('btn-play');
const speedSlider  = document.getElementById('speed-slider');
const speedValue   = document.getElementById('speed-value');

function updateUI() {
  lineNum.textContent  = `line ${current + 1}`;
  progress.textContent = `Line ${current + 1} of ${lyrics.length}`;
  barFill.style.width  = `${(current / (lyrics.length - 1)) * 100}%`;
  btnPrev.disabled = isPlaying || current === 0;
  btnNext.disabled = isPlaying || current === lyrics.length - 1;
  btnPlay.textContent = isPlaying ? 'Pause' : 'Play';
  btnPlay.setAttribute('aria-label', isPlaying ? 'Pause (Space)' : 'Play (Space)');
  btnPlay.classList.toggle('playing', isPlaying);
}

function showLine(index, animate = true) {
  const isSpacer = lyrics[index] === '♪';
  if (!animate) {
    display.textContent = lyrics[index];
    display.classList.toggle('is-spacer', isSpacer);
    updateUI();
    return;
  }
  display.classList.add('fade');
  setTimeout(() => {
    display.textContent = lyrics[index];
    display.classList.toggle('is-spacer', isSpacer);
    display.classList.remove('fade');
    updateUI();
  }, 350);
}

function stopPlay() {
  clearInterval(playInterval);
  playInterval = null;
  isPlaying = false;
  updateUI();
}

function getDelay() {
  return Math.round(2000 / speedMultiplier);
}

function updateSliderFill() {
  const min = parseFloat(speedSlider.min);
  const max = parseFloat(speedSlider.max);
  const pct = ((speedMultiplier - min) / (max - min)) * 100;
  speedSlider.style.setProperty('--fill', `${pct}%`);
}

function startInterval() {
  playInterval = setInterval(() => {
    if (current < lyrics.length - 1) {
      current++;
      showLine(current);
    } else {
      stopPlay();
    }
  }, getDelay());
}

function startPlay() {
  isPlaying = true;
  updateUI();
  startInterval();
}

btnPrev.addEventListener('click', () => {
  if (current > 0) { current--; showLine(current); }
});

btnNext.addEventListener('click', () => {
  if (current < lyrics.length - 1) { current++; showLine(current); }
});

btnPlay.addEventListener('click', () => {
  if (isPlaying) {
    stopPlay();
  } else {
    if (current === lyrics.length - 1) current = 0;
    startPlay();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;

  if (e.key === ' ') {
    e.preventDefault();
    btnPlay.click();
    btnPlay.focus();
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    if (!btnPrev.disabled) { btnPrev.click(); btnPrev.focus(); }
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    if (!btnNext.disabled) { btnNext.click(); btnNext.focus(); }
  }
});

speedSlider.addEventListener('input', () => {
  speedMultiplier = parseFloat(speedSlider.value);
  const label = `${speedMultiplier}×`;
  speedValue.textContent = label;
  speedSlider.setAttribute('aria-valuetext', label);
  updateSliderFill();
  if (isPlaying) {
    clearInterval(playInterval);
    startInterval();
  }
});

// Initial render
updateSliderFill();
showLine(current, false);
