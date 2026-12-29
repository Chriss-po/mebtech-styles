/* MebTech PDP — image click opens the native product modal
 * TEST ONLY. Does not modify the existing PDP bundle.
 * Rollback: remove this script include from PrestaShop.
 */
(function () {
  'use strict';

  var ROOT_SELECTOR = '#main-product-wrapper.mt-pdp-v5, #main-product-wrapper.mt-pdp-v4';
  var GALLERY_SELECTOR = ROOT_SELECTOR + ' #product-images-large';

  if (window.MTPDPImageClickZoomTest) return;
  window.MTPDPImageClickZoomTest = true;

  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!target || !target.closest) return;

    var gallery = target.closest(GALLERY_SELECTOR);
    if (!gallery) return;

    // Preserve native controls: arrows and the native expander itself.
    if (target.closest('.slick-arrow, .expander')) return;

    // Only image-area clicks should open the viewer. Thumbnail controls,
    // toolbar, and other gallery UI remain untouched.
    var imageArea = target.closest('.product-lmage-large');
    if (!imageArea) return;

    var slide = imageArea.closest('.slick-slide');
    if (!slide || slide.classList.contains('slick-cloned')) return;

    // Use the same native IQIT/PrestaShop modal trigger as the original
    // PDP "Збільшити" button. EasyZoom's empty sibling anchor is not the
    // viewer used by the existing PDP toolbar.
    var nativeExpander = slide.querySelector(':scope > div > .product-lmage-large > .expander') ||
      imageArea.querySelector(':scope > .expander') ||
      slide.querySelector('.product-lmage-large > .expander');

    if (!nativeExpander) return;

    event.preventDefault();
    nativeExpander.click();
  }, true);
})();
