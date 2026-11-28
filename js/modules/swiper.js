/**
 * ============================================================
 *  NIKA AUTOSERWIS - BRANDS SWIPER MODULE (js/modules/swiper.js)
 *  Native, dependency-free infinite marquee for partner logos.
 *  Uses a CSS @keyframes animation for a truly seamless loop.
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

const SCROLL_DURATION = 18; // seconds for one full loop

function createSlides(track, logos, isClone) {
  logos.forEach(function (logo) {
    const slide = document.createElement('li');
    slide.className = 'swiper-slide' + (isClone ? ' swiper-slide--clone' : '');
    if (isClone) slide.setAttribute('aria-hidden', 'true');

    const image = document.createElement('img');
    image.src = 'assets/logos/' + logo.file;
    image.alt = isClone ? '' : logo.alt;
    image.loading = 'lazy';
    if (isClone) image.setAttribute('aria-hidden', 'true');

    slide.appendChild(image);
    track.appendChild(slide);
  });
}

function injectKeyframes(loopPx) {
  const existing = document.getElementById('swiper-keyframes');
  if (existing) existing.remove();

  const style = document.createElement('style');
  style.id = 'swiper-keyframes';
  style.textContent = [
    '@keyframes swiperMarquee {',
    '  from { transform: translate3d(0, 0, 0); }',
    '  to   { transform: translate3d(-' + loopPx + 'px, 0, 0); }',
    '}'
  ].join('\n');
  document.head.appendChild(style);
}

function getLoopWidth(track) {
  const slides = track.querySelectorAll('.swiper-slide:not(.swiper-slide--clone)');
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

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  createSlides(track, LOGOS, false);
  createSlides(track, LOGOS, true);

  function applyAnimation() {
    const loopPx = getLoopWidth(track);
    if (!loopPx) return;

    injectKeyframes(loopPx);
    track.style.animation = 'swiperMarquee ' + SCROLL_DURATION + 's linear infinite';
  }

  function pauseAnimation() {
    track.style.animationPlayState = 'paused';
  }

  function resumeAnimation() {
    track.style.animationPlayState = 'running';
  }

  swiper.addEventListener('mouseenter', pauseAnimation);
  swiper.addEventListener('mouseleave', resumeAnimation);
  swiper.addEventListener('focusin', pauseAnimation);
  swiper.addEventListener('focusout', function (event) {
    if (!swiper.contains(event.relatedTarget)) resumeAnimation();
  });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) pauseAnimation(); else resumeAnimation();
  });

  window.addEventListener('resize', function () {
    track.style.animation = 'none';
    requestAnimationFrame(applyAnimation);
  });

  // Wait for images to give slides their real widths before measuring
  requestAnimationFrame(applyAnimation);
}

if (typeof window !== 'undefined') {
  window.NikaSwiper = { init: initSwiper };
}

