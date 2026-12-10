// 1. Floating Flowers & Petals Generator
function createFlowers() {
  const container = document.getElementById('flowers');
  const flowerIcons = ['🌸', '🌹', '🌷', '🌺', '💐', '🌼'];

  for (let i = 0; i < 22; i++) {
    const flower = document.createElement('div');
    flower.className = 'floating-flower';
    flower.textContent = flowerIcons[Math.floor(Math.random() * flowerIcons.length)];
    flower.style.left = Math.random() * 100 + 'vw';
    flower.style.fontSize = (Math.random() * 1.1 + 1.2) + 'rem';
    flower.style.animationDuration = (Math.random() * 7 + 8) + 's';
    flower.style.animationDelay = (Math.random() * 6) + 's';
    container.appendChild(flower);
  }
}
createFlowers();

// 2. Interactive Gift Box Unwrap
let giftOpened = false;
function openGift() {
  if (giftOpened) return;
  giftOpened = true;

  const giftBox = document.getElementById('gift-box');
  const giftHint = document.getElementById('gift-hint');
  const giftSurprise = document.getElementById('gift-surprise');

  giftBox.classList.add('opened');
  giftHint.textContent = "🎉 Surprise! Happy Birthday! 🎉";
  giftSurprise.classList.add('show');
  launchConfetti();
}

// 3. Blow Out Candles Interaction
let blownCount = 0;
function blowCandle(flameElement) {
  if (!flameElement.classList.contains('out')) {
    flameElement.classList.add('out');
    blownCount++;

    if (blownCount === 3) {
      document.getElementById('cake-hint').textContent = "🌸 Wish granted! Happy December 11! 🌸";
      launchConfetti();
    }
  }
}

// 4. Add Photos Directly from Device
const photoUpload = document.getElementById('photo-upload');
const photoGrid = document.getElementById('photo-grid');

photoUpload.addEventListener('change', function (event) {
  const files = event.target.files;

  for (const file of files) {
    if (!file.type.startsWith('image/')) continue;

    const reader = new FileReader();
    reader.onload = function (e) {
      const card = document.createElement('div');
      card.className = 'polaroid';
      card.setAttribute('onclick', 'openLightbox(this)');

      const img = document.createElement('img');
      img.src = e.target.result;
      img.alt = 'Birthday Memory';

      const caption = document.createElement('p');
      caption.className = 'caption';
      caption.textContent = 'December 11 Memory 🌸';

      card.appendChild(img);
      card.appendChild(caption);
      photoGrid.prepend(card);
    };
    reader.readAsDataURL(file);
  }
});

// 5. Lightbox Fullscreen Photo Viewer
function openLightbox(polaroidElement) {
  const imgSrc = polaroidElement.querySelector('img').src;
  const captionText = polaroidElement.querySelector('.caption').textContent;

  document.getElementById('lightbox-img').src = imgSrc;
  document.getElementById('lightbox-caption').textContent = captionText;
  document.getElementById('lightbox').classList.add('active');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
}

// 6. Confetti & Petal Burst Animation
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function launchConfetti() {
  const colors = ['#ff4d8d', '#ff85a1', '#ffd166', '#ffccd5', '#ffffff'];
  for (let i = 0; i < 130; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      size: Math.random() * 8 + 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: Math.random() * 3 + 2,
      speedX: Math.random() * 2 - 1,
      angle: Math.random() * 360
    });
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, index) => {
    p.y += p.speedY;
    p.x += p.speedX;
    p.angle += 4;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.angle * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size / 2, p.size, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (p.y > canvas.height) {
      particles.splice(index, 1);
    }
  });

  requestAnimationFrame(animateConfetti);
}

document.getElementById('celebrate-btn').addEventListener('click', launchConfetti);

// Trigger initial celebration on load
animateConfetti();
launchConfetti();