const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const archiveUnlockForm = document.querySelector('#archive-unlock');
const archivePasswordInput = document.querySelector('#archive-password');
const archivePassword = 'brother';

if (document.body.classList.contains('memories-page') && sessionStorage.getItem('archiveUnlocked') !== 'true') {
  window.location.replace('index.html#archive-unlock');
}

if (archiveUnlockForm && archivePasswordInput) {
  const passcodeDots = [...archiveUnlockForm.querySelectorAll('.passcode-dots span')];
  const passcodeStatus = archiveUnlockForm.querySelector('#passcode-status');
  const resetDelay = 650;

  const updatePasscode = () => {
    passcodeDots.forEach((dot, index) => {
      dot.classList.toggle('filled', index < archivePasswordInput.value.length);
    });
  };

  const clearPasscode = () => {
    archivePasswordInput.value = '';
    updatePasscode();
  };

  const tryUnlock = () => {
    if (archivePasswordInput.value.trim().toLowerCase() === archivePassword) {
      sessionStorage.setItem('archiveUnlocked', 'true');
      window.location.href = 'memories.html';
      return;
    }

    passcodeStatus.textContent = 'Incorrect password';
    archiveUnlockForm.classList.add('incorrect');
    window.setTimeout(() => {
      archiveUnlockForm.classList.remove('incorrect');
      clearPasscode();
    }, resetDelay);
  };

  const addCharacter = (character) => {
    if (archivePasswordInput.value.length >= passcodeDots.length) return;
    archivePasswordInput.value += character.toLowerCase();
    updatePasscode();
    passcodeStatus.textContent = `${archivePasswordInput.value.length} of ${passcodeDots.length} characters entered`;
    if (archivePasswordInput.value === archivePassword) tryUnlock();
  };

  archiveUnlockForm.querySelectorAll('[data-key]').forEach((key) => {
    key.addEventListener('click', () => addCharacter(key.dataset.key));
  });
  archiveUnlockForm.querySelector('[data-action="backspace"]')?.addEventListener('click', () => {
    archivePasswordInput.value = archivePasswordInput.value.slice(0, -1);
    updatePasscode();
  });
  archiveUnlockForm.querySelector('[data-action="clear"]')?.addEventListener('click', clearPasscode);

  archiveUnlockForm.addEventListener('submit', (event) => {
    event.preventDefault();
    tryUnlock();
  });

  document.addEventListener('keydown', (event) => {
    if (document.body.classList.contains('home-page') && /^[a-z]$/i.test(event.key)) {
      addCharacter(event.key);
    } else if (document.body.classList.contains('home-page') && event.key === 'Backspace') {
      archivePasswordInput.value = archivePasswordInput.value.slice(0, -1);
      updatePasscode();
    } else if (document.body.classList.contains('home-page') && event.key === 'Enter') {
      event.preventDefault();
      tryUnlock();
    } else if (document.body.classList.contains('home-page') && event.key === 'Escape') {
      clearPasscode();
    }
  });
}

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', open);
  });
}

const musicToggle = document.querySelector('.music-toggle');
let musicContext;
let musicTimer;
let chordIndex = 0;
const chords = [
  [261.63, 329.63, 392],
  [220, 261.63, 329.63],
  [174.61, 220, 261.63],
  [196, 246.94, 293.66],
];

const playChord = () => {
  if (!musicContext) return;
  const start = musicContext.currentTime;
  const chord = chords[chordIndex % chords.length];
  chordIndex += 1;

  chord.forEach((frequency, index) => {
    const oscillator = musicContext.createOscillator();
    const volume = musicContext.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;
    volume.gain.setValueAtTime(0, start);
    volume.gain.linearRampToValueAtTime(0.012, start + 0.7);
    volume.gain.setValueAtTime(0.012, start + 2.4);
    volume.gain.linearRampToValueAtTime(0, start + 3.8);
    oscillator.connect(volume);
    volume.connect(musicContext.destination);
    oscillator.start(start + index * 0.12);
    oscillator.stop(start + 3.9);
  });
};

musicToggle?.addEventListener('click', async () => {
  if (musicContext) {
    clearInterval(musicTimer);
    await musicContext.close();
    musicContext = undefined;
    musicToggle.setAttribute('aria-pressed', 'false');
    musicToggle.querySelector('.music-label').textContent = 'Music off';
    return;
  }

  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) {
    musicToggle.querySelector('.music-label').textContent = 'Audio unavailable';
    return;
  }

  musicContext = new AudioContext();
  await musicContext.resume();
  playChord();
  musicTimer = window.setInterval(playChord, 3600);
  musicToggle.setAttribute('aria-pressed', 'true');
  musicToggle.querySelector('.music-label').textContent = 'Music on';
});

const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox?.querySelector('img');
const lightboxCaption = lightbox?.querySelector('p');
let lastFocusedPhoto;
const closeLightbox = () => {
  if (!lightbox) return;
  const wasOpen = lightbox.classList.contains('open');
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  if (wasOpen) lastFocusedPhoto?.focus();
};
document.querySelectorAll('.memory-card').forEach((card) => {
  card.addEventListener('click', () => {
    if (!lightbox || !lightboxImage || !lightboxCaption) return;
    lastFocusedPhoto = card;
    lightboxImage.src = card.dataset.image;
    lightboxImage.alt = card.querySelector('img').alt;
    lightboxCaption.textContent = card.dataset.caption;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    lightbox.querySelector('.lightbox-close')?.focus();
  });
});
lightbox?.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeLightbox();
});
