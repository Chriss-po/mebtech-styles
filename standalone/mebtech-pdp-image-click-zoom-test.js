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
