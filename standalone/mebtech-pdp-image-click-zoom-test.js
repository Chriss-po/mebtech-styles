/* MebTech PDP — image click zoom test
 * TEST ONLY. Does not modify the existing PDP bundle.
 * Rollback: remove this script include from PrestaShop.
 */
(function () {
  'use strict';

  var ROOT_SELECTOR = '#main-product-wrapper.mt-pdp-v5, #main-product-wrapper.mt-pdp-v4';
  var IMAGE_SELECTOR = ROOT_SELECTOR + ' #product-images-large .product-lmage-large > img';
  var EASYZOOM_SELECTOR = ROOT_SELECTOR + ' #product-images-large .easyzoom-product';

  if (window.MTPDPImageClickZoomTest) return;
  window.MTPDPImageClickZoomTest = true;

  document.addEventListener('click', function (event) {
    // Desktop gallery uses EasyZoom's own trigger link instead of .expander.
    // Ignore direct clicks on the trigger to avoid recursively handling its click.
    var easyZoom = event.target && event.target.closest
      ? event.target.closest(EASYZOOM_SELECTOR)
      : null;
    var clickedTrigger = event.target && event.target.closest
      ? event.target.closest('.js-easyzoom-trigger')
      : null;

    if (easyZoom && !clickedTrigger) {
      var easyZoomTrigger = easyZoom.querySelector('.js-easyzoom-trigger');
      if (easyZoomTrigger) {
        event.preventDefault();
        easyZoomTrigger.click();
        return;
      }
    }

    var image = event.target && event.target.closest
      ? event.target.closest(IMAGE_SELECTOR)
      : null;

    if (!image) return;

    var slide = image.closest('.slick-slide');
    if (!slide) return;

    var nativeExpander = slide.querySelector('.product-lmage-large > .expander');
    if (!nativeExpander) return;

    // Use the original IQIT/PrestaShop expander for the clicked slide.
    // No custom modal, gallery reinitialization, or wishlist interception.
    event.preventDefault();
    nativeExpander.click();
  }, true);
})();
