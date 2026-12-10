/* MebTech PDP — Promotion Date v3.0 (standalone opt-in).
 * Presentation only. Reuses native Warehouse countdown title.
 * Independent of generated CSS/JS bundles; pin the CDN URL to a commit.
 * Initial RU browser Console QA passed; persistent deployment QA pending.
 */
(function () {
  'use strict';

  if (window.MebTechPromotionV3) {
    window.MebTechPromotionV3.refresh();
    return;
  }

  var lastResult = {status: 'NOT_STARTED'};
  var scheduled = false;

  function render() {
    var root = document.querySelector('#main-product-wrapper');
    if (!root) return;

    var prices = root.querySelector('.product-prices');
    if (!prices) return;

    var wrapper = prices.querySelector('.price-countdown-wrapper');
    var offer = prices.querySelector('.has-discount');
    var meta = offer && offer.querySelector('meta[itemprop="priceValidUntil"]');
    var timer = prices.querySelector('[data-countdown-product]');
    var raw = meta ? meta.getAttribute('content') : '';
    if (!raw && timer) raw = timer.getAttribute('data-countdown-product');

    var match = (raw || '').match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}:\d{2}:\d{2}))?$/);
    var textNode = wrapper && wrapper.querySelector('.time-txt');

    if (!wrapper || !offer || !match || raw.indexOf('0000-') === 0 ||
        !textNode || root.classList.contains('mt-pdp-v51-no-price')) {
      prices.removeAttribute('data-mt-promo-ready');
      if (wrapper) wrapper.removeAttribute('data-mt-promo');
      if (textNode && textNode.dataset.mtOriginal &&
          textNode.textContent !== textNode.dataset.mtOriginal) {
        textNode.textContent = textNode.dataset.mtOriginal;
      }
      lastResult = {status: 'NO_ACTIVE_DATED_PROMOTION'};
      return;
    }

    var lang = document.documentElement.lang || '';
    var ru = lang.toLowerCase().indexOf('ru') === 0;
    var date = match[3] + '.' + match[2] + '.' + match[1];
    var title = ru ? 'Акция действует до ' + date : 'Акція діє до ' + date;
    if (match[4] === '23:59:59') {
      title += ru ? ' включительно' : ' включно';
    } else if (match[4]) {
      title += ', ' + match[4].slice(0, 5);
    }

    if (!textNode.dataset.mtOriginal) textNode.dataset.mtOriginal = textNode.textContent;
    if (textNode.textContent !== title) textNode.textContent = title;
    if (wrapper.getAttribute('data-mt-promo') !== '1') wrapper.setAttribute('data-mt-promo', '1');
    if (prices.getAttribute('data-mt-promo-ready') !== '1') prices.setAttribute('data-mt-promo-ready', '1');

    lastResult = {
      status: 'RENDERED',
      version: '3.0-cdn',
      language: lang,
      date: raw,
      text: title,
      visible: wrapper.getBoundingClientRect().height > 0,
      timerDisplay: timer ? getComputedStyle(timer).display : null,
      grid: getComputedStyle(prices).gridTemplateAreas
    };
  }

  function refresh() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      render();
    });
  }

  function start() {
    var root = document.querySelector('#main-product-wrapper');
    if (!root || window.MebTechPromotionV3) return;

    var style = document.createElement('style');
    style.id = 'mt-promotion-v3-css';
    style.textContent = [
      '#main-product-wrapper.mt-pdp-v5:not(.mt-pdp-v51-no-price) .mt-pdp-v4-purchase .product-prices[data-mt-promo-ready="1"] {',
      "grid-template-areas:'availability' 'price' 'promotion' 'tax' !important;}",
      '#main-product-wrapper .price-countdown-wrapper[data-mt-promo="1"] {grid-area:promotion!important;display:block!important;width:100%!important;margin:4px 0 8px!important;padding:0!important;}',
      '#main-product-wrapper [data-mt-promo="1"] .price-countdown {display:inline-flex!important;align-items:center!important;background:transparent!important;border:0!important;box-shadow:none!important;margin:0!important;padding:0!important;color:#B3432F!important;font-family:Inter,sans-serif!important;font-size:13px!important;font-weight:400!important;line-height:1.6!important;white-space:normal!important;}',
      '#main-product-wrapper [data-mt-promo="1"] .price-countdown-title {display:inline-flex!important;align-items:center!important;gap:4px!important;border:0!important;margin:0!important;padding:0!important;color:inherit!important;font:inherit!important;}',
      '#main-product-wrapper [data-mt-promo="1"] .time-txt {color:inherit!important;font:inherit!important;}',
      '#main-product-wrapper [data-mt-promo="1"] .fa-clock-o {animation:none!important;font-size:14px!important;margin:0!important;}',
      '#main-product-wrapper [data-mt-promo="1"] .count-down-timer {display:none!important;}',
      '@media(max-width:767px){#main-product-wrapper [data-mt-promo="1"] .price-countdown {font-size:12px!important;}}'
    ].join('\n');
    document.head.appendChild(style);

    window.MebTechPromotionV3 = {
      refresh: render,
      status: function () {render(); return lastResult;}
    };

    render();

    var observer = new MutationObserver(function (records) {
      var relevant = records.some(function (record) {
        var target = record.target.nodeType === 1 ? record.target : record.target.parentElement;
        if (!target) return false;
        if (record.type === 'attributes') {
          return record.attributeName !== 'class' || target === root;
        }
        return !target.closest('.count-down-timer');
      });
      if (relevant) refresh();
    });

    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['content', 'data-countdown-product', 'class']
    });

    if (window.prestashop && typeof window.prestashop.on === 'function') {
      window.prestashop.on('updatedProduct', function () {
        refresh();
        setTimeout(refresh, 200);
        setTimeout(refresh, 600);
      });
    }
    console.log('[MebTech Promotion v3]', lastResult);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, {once:true});
  } else {
    start();
  }
})();
