/* MebTech PDP — image click zoom test
 * TEST ONLY. Does not modify the existing PDP bundle.
 * Rollback: remove this script include from PrestaShop.
 */
(function () {
  'use strict';

  var ROOT_SELECTOR = '#main-product-wrapper.mt-pdp-v5, #main-product-wrapper.mt-pdp-v4';
  var IMAGE_SELECTOR = ROOT_SELECTOR + ' #product-images-large .product-lmage-large > img';
  var EASYZOOM_SELECTOR = ROOT_SELECTOR + ' .easyzoom-product';

  if (window.MTPDPImageClickZoomTest) return;
  window.MTPDPImageClickZoomTest = true;

  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!target || !target.closest) return;

    // Let EasyZoom's own anchor handler run without recursion.
    if (target.closest('.js-easyzoom-trigger')) return;

    // In the current page DOM, clicks on the visible gallery area can land
    // on the EasyZoom DIV itself rather than on the IMG element.
    var easyZoom = target.closest(EASYZOOM_SELECTOR);
    if (easyZoom) {
      var easyZoomTrigger = easyZoom.querySelector('.js-easyzoom-trigger');
      if (easyZoomTrigger) {
        event.preventDefault();
        easyZoomTrigger.click();
      }
      return;
    }

    // Fallback for layouts where the image receives the click directly.
    var image = target.closest(IMAGE_SELECTOR);
    if (!image) return;

    var slide = image.closest('.slick-slide');
    if (!slide) return;

    var slideEasyZoomTrigger = slide.querySelector('.easyzoom-product > .js-easyzoom-trigger');
    if (slideEasyZoomTrigger) {
      event.preventDefault();
      slideEasyZoomTrigger.click();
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
