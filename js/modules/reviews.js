/**
 * ============================================================
 *  NIKA AUTOSERWIS - GOOGLE REVIEWS MODULE (js/modules/reviews.js)
 *  Renders the compact Google rating summary in the hero column.
 * ============================================================
 */

const SVG_NS = 'http://www.w3.org/2000/svg';
const STAR_PATH = 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z';

/**
 * Builds a single star SVG with a fill percentage between 0 and 100.
 * @param {number} fillPercent
 * @param {number} index
 * @returns {SVGSVGElement}
 */
function createStarSvg(fillPercent, index) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', '18');
  svg.setAttribute('height', '18');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('hero-reviews__star');

  const clamped = Math.max(0, Math.min(100, fillPercent));

  if (clamped > 0 && clamped < 100) {
    const gradId = 'hero-star-grad-' + index;
    const defs = document.createElementNS(SVG_NS, 'defs');
    const grad = document.createElementNS(SVG_NS, 'linearGradient');
    grad.setAttribute('id', gradId);

    const stopFilled = document.createElementNS(SVG_NS, 'stop');
    stopFilled.setAttribute('offset', clamped + '%');
    stopFilled.setAttribute('stop-color', '#fbbc04');

    const stopEmpty = document.createElementNS(SVG_NS, 'stop');
    stopEmpty.setAttribute('offset', clamped + '%');
    stopEmpty.setAttribute('stop-color', 'rgba(255, 255, 255, 0.25)');

    grad.appendChild(stopFilled);
    grad.appendChild(stopEmpty);
    defs.appendChild(grad);
    svg.appendChild(defs);

    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', STAR_PATH);
    path.setAttribute('fill', 'url(#' + gradId + ')');
    svg.appendChild(path);
    return svg;
  }

  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', STAR_PATH);
  path.setAttribute('fill', clamped === 100 ? '#fbbc04' : 'rgba(255, 255, 255, 0.25)');
  svg.appendChild(path);
  return svg;
}

/**
 * Renders the 0-5 star rating, numeric score, approximate count, and Google link.
 * @param {Object} [cfg]
 */
export function initReviews(cfg) {
  const config = cfg || (typeof window !== 'undefined' ? window.NIKA_CONFIG : {}) || {};
  const reviews = config.reviews;
  const container = document.getElementById('hero-reviews');
  if (!container || !reviews) return;

  const rawRating = Number(reviews.rating);
  const rating = Number.isFinite(rawRating) ? Math.max(0, Math.min(5, rawRating)) : 0;

  const starsEl = document.getElementById('hero-reviews-stars');
  if (starsEl) {
    starsEl.replaceChildren();
    for (let i = 0; i < 5; i += 1) {
      const rem = rating - i;
      let fill = 0;
      if (rem > 0.7) fill = 100;
      else if (rem >= 0.3) fill = 50;
      starsEl.appendChild(createStarSvg(fill, i));
    }
    starsEl.setAttribute('aria-label', rating.toFixed(1) + ' / 5');
  }

  const scoreEl = document.getElementById('hero-reviews-score');
  if (scoreEl) {
    const count = Number(reviews.totalCount);
    scoreEl.textContent = Number.isFinite(count) && count > 0
      ? rating.toFixed(1) + ' (~' + Math.round(count) + ')'
      : rating.toFixed(1);
  }

  const linkEl = document.getElementById('hero-reviews-link');
  if (linkEl && reviews.reviewUrl) {
    linkEl.href = reviews.reviewUrl;
  }
}

if (typeof window !== 'undefined') {
  window.NikaReviews = { init: initReviews };
}
