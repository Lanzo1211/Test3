// Change this password whenever you like.
const SECRET_PASSWORD = '1211';

function checkPassword() {
  const input = document.getElementById('password-input');
  const errorEl = document.getElementById('lock-error');
  const lockCard = document.getElementById('lock-card');
  const lockScreen = document.getElementById('lock-screen');

  if (input.value.trim() === SECRET_PASSWORD) {
    errorEl.textContent = '';
    lockScreen.classList.add('hidden');
    startIntroSequence();
  } else {
    errorEl.textContent = 'That password is not quite right. Try the December 11 date.';
    lockCard.classList.remove('shake');
    void lockCard.offsetWidth;
    lockCard.classList.add('shake');
    input.value = '';
    input.focus();
  }
}

document.getElementById('password-input').addEventListener('keydown', (event) => {
  if (event.key === 'Enter') checkPassword();
});

// Cinematic 5–4–3–2–1 countdown
let introTimers = [];

function createCountStars() {
  const holder = document.getElementById('count-stars');
  if (!holder || holder.children.length) return;

  for (let i = 0; i < 75; i++) {
    const star = document.createElement('span');
    star.className = 'count-star';
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 2.5}s`;
    star.style.animationDuration = `${1.4 + Math.random() * 2}s`;
    star.style.opacity = `${0.35 + Math.random() * 0.65}`;
    holder.appendChild(star);
  }
}

function startIntroSequence() {
  introTimers.forEach(clearTimeout);
  introTimers = [];

  const overlay = document.getElementById('intro-overlay');
  const numEl = document.getElementById('intro-number');
  const greetingEl = document.getElementById('intro-greeting');
  const subline = document.getElementById('intro-subline');
  const dots = [...document.querySelectorAll('#countdown-dots i')];
  const mainContent = document.getElementById('main-content');

  createCountStars();
  overlay.classList.remove('hidden');
  mainContent.classList.remove('visible');
  greetingEl.classList.remove('show');
  subline.style.display = 'none';
  numEl.style.display = 'block';

  function showCount(value, index) {
    numEl.style.animation = 'none';
    void numEl.offsetWidth;
    numEl.textContent = value;
    numEl.style.animation = 'countPop .85s cubic-bezier(.2,.8,.2,1)';
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
  }

  const stepDelay = 1150;

  ['5', '4', '3', '2', '1'].forEach((number, index) => {
    introTimers.push(setTimeout(() => showCount(number, index), stepDelay * index));
  });

  const greetingTime = stepDelay * 5;

  introTimers.push(setTimeout(() => {
    numEl.style.display = 'none';
    document.getElementById('countdown-dots').style.display = 'none';
    greetingEl.classList.add('show');
    subline.style.display = 'block';
    launchConfetti();
    createPetalShower(45);
  }, greetingTime));

  introTimers.push(setTimeout(() => {
    overlay.classList.add('hidden');
    mainContent.classList.add('visible');
    document.getElementById('countdown-dots').style.display = 'flex';
  }, greetingTime + 2600));
}

// Birthday melody, created locally with the Web Audio API.
let isPlayingMelody = false;
let activeAudioContext = null;

async function playBirthdayMelody() {
  if (isPlayingMelody) return;

  const AudioCtx = window.AudioContext || window.webkitAudioContext;

  if (!AudioCtx) {
    alert('Your browser does not support the birthday melody.');
    return;
  }

  isPlayingMelody = true;

  const btn = document.getElementById('music-btn');
  btn.textContent = '🎶 Playing…';

  const audioCtx = new AudioCtx();
  activeAudioContext = audioCtx;

  try {
    if (audioCtx.state === 'suspended') await audioCtx.resume();

    const melody = [
      [261.63,.32],[261.63,.22],[293.66,.55],[261.63,.55],[349.23,.55],[329.63,.9],
      [261.63,.32],[261.63,.22],[293.66,.55],[261.63,.55],[392,.55],[349.23,.9],
      [261.63,.32],[261.63,.22],[523.25,.55],[440,.55],[349.23,.55],[329.63,.55],[293.66,.9],
      [466.16,.32],[466.16,.22],[440,.55],[349.23,.55],[392,.55],[349.23,1.1]
    ];

    let at = audioCtx.currentTime + .08;

    melody.forEach(([frequency, duration]) => {
      const oscillator = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(frequency, at);

      gain.gain.setValueAtTime(.0001, at);
      gain.gain.exponentialRampToValueAtTime(.13, at + .035);
      gain.gain.exponentialRampToValueAtTime(.0001, at + duration);

      oscillator.connect(gain);
      gain.connect(audioCtx.destination);

      oscillator.start(at);
      oscillator.stop(at + duration + .02);

      at += duration + .07;
    });

    const totalMs = Math.max(0, (at - audioCtx.currentTime) * 1000);

    setTimeout(async () => {
      isPlayingMelody = false;
      btn.textContent = '🎵 Play Birthday Melody';

      if (activeAudioContext === audioCtx) {
        activeAudioContext = null;
      }

      await audioCtx.close().catch(() => {});
    }, totalMs + 100);

  } catch (error) {
    isPlayingMelody = false;
    btn.textContent = '🎵 Play Birthday Melody';
    await audioCtx.close().catch(() => {});
  }
}

// Birthday notes
const hilinaWishes = [
  {icon:'🌸',text:'"Your smile has a way of making every ordinary moment feel brighter."'},
  {icon:'✨',text:'"You bring warmth, kindness, and grace wherever you go."'},
  {icon:'🌹',text:'"December 11 is special because it celebrates someone truly wonderful."'},
  {icon:'💫',text:'"May every dream you carry in your heart find room to bloom this year."'},
  {icon:'🦋',text:'"May life surprise you with beautiful opportunities and peaceful moments."'},
  {icon:'💐',text:'"You deserve a year filled with laughter, growth, and unforgettable memories."'},
  {icon:'🌷',text:'"Never forget how much beauty a little kindness can bring into the world."'},
  {icon:'🎀',text:'"Happy Birthday, Hilina! May today be the beginning of something lovely."'}
];

let currentWishIndex = 0;

function nextWish() {
  currentWishIndex = (currentWishIndex + 1) % hilinaWishes.length;

  const wish = hilinaWishes[currentWishIndex];
  const iconEl = document.getElementById('wish-icon');
  const textEl = document.getElementById('wish-text');

  textEl.style.opacity = '0';
  iconEl.style.transform = 'scale(.6) rotate(-15deg)';

  setTimeout(() => {
    iconEl.textContent = wish.icon;
    textEl.textContent = wish.text;

    document.getElementById('wish-counter').textContent =
      `NOTE ${currentWishIndex + 1} OF ${hilinaWishes.length}`;

    textEl.style.opacity = '1';
    iconEl.style.transform = 'scale(1) rotate(0)';
  }, 220);
}

// Letter reveal
function openLetter() {
  const cover = document.getElementById('sealed-cover');
  const letter = document.getElementById('letter-content');

  if (!cover.classList.contains('opened')) {
    cover.classList.add('opened');
    letter.classList.add('show');
    launchConfetti();
  }
}

// Animated stars and glowing background
const bgCanvas = document.getElementById('bg-canvas');
const bgCtx = bgCanvas.getContext('2d');

let stars = [];
let bokehOrbs = [];
let bgAnimationId;

function initBackground() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  bgCanvas.width = Math.floor(window.innerWidth * dpr);
  bgCanvas.height = Math.floor(window.innerHeight * dpr);

  bgCanvas.style.width = `${window.innerWidth}px`;
  bgCanvas.style.height = `${window.innerHeight}px`;

  bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

  stars = Array.from({length: 95}, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    radius: Math.random() * 1.5 + .35,
    alpha: Math.random(),
    speed: Math.random() * .012 + .003
  }));

  const colors = [
    'rgba(255,77,141,.10)',
    'rgba(255,209,102,.08)',
    'rgba(181,120,255,.10)'
  ];

  bokehOrbs = Array.from({length: 12}, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    radius: Math.random() * 55 + 25,
    color: colors[Math.floor(Math.random() * colors.length)],
    vx: (Math.random() - .5) * .28,
    vy: (Math.random() - .5) * .28
  }));
}

function animateBackground() {
  bgCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  bokehOrbs.forEach(orb => {
    orb.x += orb.vx;
    orb.y += orb.vy;

    if (orb.x < -orb.radius) orb.x = window.innerWidth + orb.radius;
    if (orb.x > window.innerWidth + orb.radius) orb.x = -orb.radius;
    if (orb.y < -orb.radius) orb.y = window.innerHeight + orb.radius;
    if (orb.y > window.innerHeight + orb.radius) orb.y = -orb.radius;

    bgCtx.beginPath();
    bgCtx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
    bgCtx.fillStyle = orb.color;
    bgCtx.fill();
  });

  stars.forEach(star => {
    star.alpha += star.speed;

    if (star.alpha > 1 || star.alpha < .15) {
      star.speed = -star.speed;
    }

    bgCtx.beginPath();
    bgCtx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    bgCtx.fillStyle = `rgba(255,240,248,${star.alpha})`;
    bgCtx.fill();
  });

  bgAnimationId = requestAnimationFrame(animateBackground);
}

initBackground();
animateBackground();

// Floating flowers and a reusable petal shower
function createFlowers() {
  const container = document.getElementById('flowers');
  const icons = ['🌸', '🌹', '🌷', '🌺', '💐', '🌼', '✿'];

  for (let i = 0; i < 20; i++) {
    const flower = document.createElement('div');

    flower.className = 'floating-flower';
    flower.textContent = icons[Math.floor(Math.random() * icons.length)];
    flower.style.left = `${Math.random() * 100}vw`;
    flower.style.fontSize = `${Math.random() * .9 + 1}rem`;
    flower.style.animationDuration = `${Math.random() * 8 + 9}s`;
    flower.style.animationDelay = `${Math.random() * 8}s`;

    container.appendChild(flower);
  }
}

function createPetalShower(amount = 35) {
  const container = document.getElementById('flowers');
  const icons = ['🌸', '🌷', '🌼', '💮', '✨'];

  for (let i = 0; i < amount; i++) {
    const petal = document.createElement('div');

    petal.className = 'floating-flower';
    petal.textContent = icons[Math.floor(Math.random() * icons.length)];
    petal.style.left = `${Math.random() * 100}vw`;
    petal.style.fontSize = `${Math.random() * .9 + .9}rem`;
    petal.style.animationDuration = `${Math.random() * 4 + 5}s`;
    petal.style.animationDelay = `${Math.random() * 1.5}s`;

    container.appendChild(petal);

    setTimeout(() => petal.remove(), 11000);
  }
}

createFlowers();

document.getElementById('celebrate-btn').addEventListener('click', () => {
  launchConfetti();
  createPetalShower(60);
});

// Gift box
let giftOpened = false;

function openGift() {
  if (giftOpened) return;

  giftOpened = true;

  document.getElementById('gift-box').classList.add('opened');
  document.getElementById('gift-hint').textContent = '🎉 A little surprise, just for you!';
  document.getElementById('gift-surprise').classList.add('show');

  launchConfetti();
  createPetalShower(25);
}

document.getElementById('gift-box').addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    openGift();
  }
});

// Cake candles
let blownCount = 0;

function blowCandle(flame) {
  if (flame.classList.contains('out')) return;

  flame.classList.add('out');
  blownCount++;

  if (blownCount === 3) {
    document.getElementById('cake-hint').textContent =
      '🌸 Your wish is sent into the universe. Happy Birthday! 🌸';

    document.getElementById('relight-btn').classList.add('show');
    launchConfetti();
  }
}

function relightCandles() {
  document.querySelectorAll('.flame').forEach(flame => {
    flame.classList.remove('out');
  });

  blownCount = 0;

  document.getElementById('cake-hint').textContent =
    'Tap each little flame to make your birthday wish.';

  document.getElementById('relight-btn').classList.remove('show');
}

// Photo tilt and lightbox
document.querySelectorAll('.polaroid').forEach(card => {
  card.addEventListener('mousemove', event => {
    if (window.matchMedia('(hover: none)').matches) return;

    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    card.style.transform =
      `rotateX(${((y - rect.height / 2) / (rect.height / 2)) * -6}deg) ` +
      `rotateY(${((x - rect.width / 2) / (rect.width / 2)) * 6}deg) translateY(-3px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateX(0) rotateY(0)';
  });
});

function openLightbox(card) {
  const img = card.querySelector('img');

  document.getElementById('lightbox-img').src = img.src;

  document.getElementById('lightbox-caption').textContent =
    card.querySelector('.caption').textContent;

  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeLightbox();
});

// Confetti and click sparkles
const confettiCanvas = document.getElementById('confetti-canvas');
const ctx = confettiCanvas.getContext('2d');

let particles = [];

function resizeConfettiCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  confettiCanvas.width = Math.floor(window.innerWidth * dpr);
  confettiCanvas.height = Math.floor(window.innerHeight * dpr);

  confettiCanvas.style.width = `${window.innerWidth}px`;
  confettiCanvas.style.height = `${window.innerHeight}px`;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

resizeConfettiCanvas();

function launchConfetti() {
  const colors = [
    '#ff4d8d',
    '#ff9bb5',
    '#ffd166',
    '#ffccd5',
    '#ffffff',
    '#c9a4ff'
  ];

  for (let i = 0; i < 150; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: -Math.random() * window.innerHeight * .8,
      size: Math.random() * 7 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: Math.random() * 3 + 2,
      speedX: Math.random() * 2 - 1,
      angle: Math.random() * 360,
      life: 1,
      fade: false
    });
  }
}

document.addEventListener('click', event => {
  if (event.target.closest('button,a,.polaroid,.gift-container,.flame,.envelope-wrapper,input')) {
    return;
  }

  for (let i = 0; i < 14; i++) {
    const angle = Math.PI * 2 * i / 14;
    const speed = Math.random() * 2.5 + 1;

    particles.push({
      x: event.clientX,
      y: event.clientY,
      size: Math.random() * 5 + 2,
      color: ['#ffd166', '#ff4d8d', '#ff9bb5', '#fff'][Math.floor(Math.random() * 4)],
      speedX: Math.cos(angle) * speed,
      speedY: Math.sin(angle) * speed,
      angle: 0,
      life: 1,
      fade: true
    });
  }
});

function animateConfetti() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];

    p.y += p.speedY;
    p.x += p.speedX;
    p.angle += 4;

    if (p.fade) {
      p.life -= .025;
      p.speedY += .07;
    }

    ctx.save();
    ctx.globalAlpha = Math.max(p.life, 0);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle * Math.PI / 180);
    ctx.fillStyle = p.color;

    ctx.beginPath();
    ctx.ellipse(0, 0, p.size / 2, p.size, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    if (p.y > window.innerHeight + 20 || p.life <= 0) {
      particles.splice(i, 1);
    }
  }

  requestAnimationFrame(animateConfetti);
}

animateConfetti();

// Reading progress and back-to-top button
const progressBar = document.getElementById('scroll-progress');
const backToTop = document.getElementById('back-to-top');

function updateScrollUI() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const percent = max > 0 ? (window.scrollY / max) * 100 : 0;

  progressBar.style.width = `${percent}%`;
  backToTop.classList.toggle('show', window.scrollY > 500);
}

window.addEventListener('scroll', updateScrollUI, {passive: true});

window.addEventListener('resize', () => {
  initBackground();
  resizeConfettiCanvas();
});

updateScrollUI();

// Tiny decorative sparkles in the background
(function addSparkles() {
  const layer = document.getElementById('sparkle-layer');

  for (let i = 0; i < 16; i++) {
    const s = document.createElement('span');

    s.className = 'sparkle';
    s.textContent = '✦';
    s.style.left = `${Math.random() * 100}%`;
    s.style.top = `${Math.random() * 100}%`;
    s.style.fontSize = `${Math.random() * .65 + .45}rem`;
    s.style.animationDelay = `${Math.random() * 2}s`;

    layer.appendChild(s);
  }
})();

// Extra feature: elegant scroll-reveal animations for each birthday section.
(function addSectionReveals() {
  const sections = document.querySelectorAll('main .section-shell, main .final-wish');

  if (!('IntersectionObserver' in window)) {
    sections.forEach(section => section.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -35px 0px'
  });

  sections.forEach((section, index) => {
    section.classList.add('section-reveal');
    section.style.transitionDelay = `${Math.min(index * 55, 220)}ms`;
    observer.observe(section);
  });
})();