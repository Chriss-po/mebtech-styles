/* MebTech PDP — image click zoom test
 * TEST ONLY. Does not modify the existing PDP bundle.
 * Rollback: remove this script include from PrestaShop.
 */
(function () {
  'use strict';

  var ROOT_SELECTOR = '#main-product-wrapper.mt-pdp-v5, #main-product-wrapper.mt-pdp-v4';
  var IMAGE_SELECTOR = ROOT_SELECTOR + ' #product-images-large .product-lmage-large > img';

  if (window.MTPDPImageClickZoomTest) return;
  window.MTPDPImageClickZoomTest = true;

  document.addEventListener('click', function (event) {
    // Do not intercept EasyZoom's own trigger: it must run its native handler.
    var clickedTrigger = event.target && event.target.closest
      ? event.target.closest('.js-easyzoom-trigger')
      : null;
    if (clickedTrigger) return;

    var image = event.target && event.target.closest
      ? event.target.closest(IMAGE_SELECTOR)
      : null;
    if (!image) return;

    var slide = image.closest('.slick-slide');
    if (!slide) return;

    // Desktop: the EasyZoom container is a sibling of the image container
    // inside the same Slick slide, not a descendant of the image.
    var easyZoomTrigger = slide.querySelector('.easyzoom-product > .js-easyzoom-trigger');
    if (easyZoomTrigger) {
      event.preventDefault();
      easyZoomTrigger.click();
      return;
    }

    // Mobile/fallback: use the existing IQIT/PrestaShop expander.
    var nativeExpander = slide.querySelector('.product-lmage-large > .expander');
    if (nativeExpander) {
      event.preventDefault();
      nativeExpander.click();
    }
  }, true);
})();
