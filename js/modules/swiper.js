/**
 * ============================================================
 *  NIKA AUTOSERWIS - BRANDS SWIPER MODULE (js/modules/swiper.js)
 *  Native, dependency-free carousel for partner logos.
 * ============================================================
 */

const LOGOS = [
  { file: 'filtron-1.svg', alt: 'Filtron logo' },
  { file: 'hengst-filtration-logo-2020.svg', alt: 'Hengst Filtration logo' },
  { file: 'liqui-moly-1.svg', alt: 'Liqui Moly logo' },
  { file: 'logo-hart_5d9aee0c948023_94441528.webp', alt: 'Hart logo' },
  { file: 'motul-logo-1.svg', alt: 'Motul logo' },
  { file: 'textar-3.svg', alt: 'Textar logo' }
];

const SCROLL_SPEED = 45; // pixels per second

function createSlides(track, logos, isClone) {
  logos.forEach(function (logo) {
    const slide = document.createElement('li');
    slide.className = 'swiper-slide' + (isClone ? ' swiper-slide--clone' : '');
    if (isClone) slide.setAttribute('aria-hidden', 'true');

    const image = document.createElement('img');
    image.src = 'assets/logos/' + logo.file;
    image.alt = logo.alt;
    image.loading = 'lazy';
    if (isClone) image.setAttribute('aria-hidden', 'true');

    slide.appendChild(image);
    track.appendChild(slide);
  });
}

function getLoopWidth(track) {
  const slides = track.querySelectorAll('.swiper-slide');
  if (!slides.length) return 0;

  const gap = parseFloat(window.getComputedStyle(track).gap) || 0;
  const slideWidth = slides[0].getBoundingClientRect().width;
  return LOGOS.length * (slideWidth + gap);
}

export function initSwiper() {
  const swiper = document.querySelector('[data-swiper="brands"]');
  if (!swiper) return;

  const track = swiper.querySelector('.swiper-wrapper');
  if (!track) return;

  createSlides(track, LOGOS, false);
  createSlides(track, LOGOS, true);

  let offset = 0;
  let loopWidth = getLoopWidth(track);
  let rafId = null;
  let lastTime = null;
  let paused = false;

  function applyTransform() {
    track.style.transform = 'translate3d(-' + offset + 'px, 0, 0)';
  }

  function handleResize() {
    const prevWidth = loopWidth;
    loopWidth = getLoopWidth(track);
    if (prevWidth > 0 && loopWidth > 0) {
      offset = (offset / prevWidth) * loopWidth;
    } else {
      offset = 0;
    }
    applyTransform();
  }

  function stopAutoplay() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTime = null;
  }

  function step(timestamp) {
    if (paused) return;

    if (lastTime !== null && loopWidth > 0) {
      const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
      offset += SCROLL_SPEED * dt;
      if (offset >= loopWidth) {
        offset -= loopWidth;
      }
      applyTransform();
    }

    lastTime = timestamp;
    rafId = window.requestAnimationFrame(step);
  }

  function startAutoplay() {
    stopAutoplay();
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    rafId = window.requestAnimationFrame(step);
  }

  function setPaused(value) {
    paused = value;
    if (paused) stopAutoplay();
    else startAutoplay();
  }

  swiper.addEventListener('mouseenter', function () { setPaused(true); });
  swiper.addEventListener('mouseleave', function () { setPaused(false); });
  swiper.addEventListener('focusin', function () { setPaused(true); });
  swiper.addEventListener('focusout', function (event) {
    if (!swiper.contains(event.relatedTarget)) setPaused(false);
  });
  document.addEventListener('visibilitychange', function () {
    setPaused(document.hidden);
  });
  window.addEventListener('resize', handleResize);

  applyTransform();
  startAutoplay();
}

if (typeof window !== 'undefined') {
  window.NikaSwiper = { init: initSwiper };
}
