import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ====================================================
// CONFIG
// ====================================================
const FRAME_COUNT = 192;
const FRAME_FOLDER = '/frames/';

// Build filenames from the folder: frame_000_delay-0.041s.jpg ... frame_191_delay-0.041s.jpg
function framePath(index) {
  const padded = String(index).padStart(3, '0');
  return `${FRAME_FOLDER}frame_${padded}_delay-0.041s.jpg`;
}

// ====================================================
// CANVAS SETUP
// ====================================================
const canvas = document.getElementById('scroll-canvas');
const ctx = canvas.getContext('2d');

function setCanvasSize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
setCanvasSize();
window.addEventListener('resize', () => {
  setCanvasSize();
  if (images[currentFrame]?.complete) drawFrame(currentFrame);
});

// ====================================================
// IMAGE PRELOADING
// ====================================================
const images = new Array(FRAME_COUNT);
let loadedCount = 0;
let currentFrame = 0;

function drawFrame(index) {
  const img = images[index];
  if (!img || !img.complete) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Cover-fit the image on canvas
  const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
  const w = img.naturalWidth * scale;
  const h = img.naturalHeight * scale;
  const x = (canvas.width - w) / 2;
  const y = (canvas.height - h) / 2;
  ctx.drawImage(img, x, y, w, h);
}

// Preload all frames
for (let i = 0; i < FRAME_COUNT; i++) {
  images[i] = new Image();
  images[i].src = framePath(i);
  images[i].onload = () => {
    loadedCount++;
    // Draw first frame as soon as it's ready
    if (i === 0) drawFrame(0);
  };
}

// ====================================================
// GSAP SCROLL → CANVAS SCRUB
// ====================================================
const obj = { frame: 0 };

ScrollTrigger.create({
  trigger: '#canvas-section',
  start: 'top top',
  end: 'bottom bottom',
  scrub: 0.5,
  onUpdate: (self) => {
    const frame = Math.min(
      FRAME_COUNT - 1,
      Math.floor(self.progress * FRAME_COUNT)
    );
    if (frame !== currentFrame) {
      currentFrame = frame;
      drawFrame(currentFrame);
    }
  }
});

// ====================================================
// NAVBAR
// ====================================================
// User requested navbar to remain permanently transparent.
// No background/blur changes on scroll anymore.

// ====================================================
// HERO CANVAS TEXT (fade in on load)
// ====================================================
const heroTL = gsap.timeline({ delay: 0.5 });
heroTL
  .from('#hero-label', { y: 20, opacity: 0, duration: 1, ease: 'power3.out' })
  .from('#hero-headline', { y: 30, opacity: 0, duration: 1.2, ease: 'power3.out', stagger: 0.1 }, '-=0.5')
  .from('#hero-sub', { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
  .from('#hero-ctas', { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
  .from('#scroll-hint', { opacity: 0, duration: 1, ease: 'power2.out' }, '-=0.2');

// Fix: make elements visible before animating from
gsap.set(['#hero-label', '#hero-headline', '#hero-sub', '#hero-ctas'], { opacity: 1 });

// ====================================================
// SCROLL REVEAL — all .reveal elements
// ====================================================
gsap.utils.toArray('.reveal').forEach((el) => {
  gsap.fromTo(el,
    { autoAlpha: 0, y: 40 },
    {
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
      y: 0,
      autoAlpha: 1,
      duration: 1,
      ease: 'power3.out',
    }
  );
});

// ====================================================
// PARALLAX — editorial divider
// ====================================================
gsap.to('.parallax-bg', {
  scrollTrigger: {
    trigger: '#showcase',
    start: 'top bottom',
    end: 'bottom top',
    scrub: 1.5,
  },
  y: '-12%',
  ease: 'none',
});
