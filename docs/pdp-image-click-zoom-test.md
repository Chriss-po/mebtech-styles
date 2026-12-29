# PDP image click-to-zoom — isolated test

Status: TEST / NOT APPROVED FOR PRODUCTION

This branch contains an opt-in patch for the MebTech PrestaShop/IQIT product gallery.
It does not change the existing PDP source files or production bundles.

## Files
- `standalone/mebtech-pdp-image-click-zoom-test.js` — delegates image clicks to the original native expander inside the clicked Slick slide.
- `standalone/mebtech-pdp-image-click-zoom-test.css` — hides the generated “Збільшити” toolbar and changes the image cursor.

## Enable in PrestaShop
Load both assets independently on product pages only:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Chriss-po/mebtech-styles@pdp-image-click-zoom-test/standalone/mebtech-pdp-image-click-zoom-test.css">
<script defer src="https://cdn.jsdelivr.net/gh/Chriss-po/mebtech-styles@pdp-image-click-zoom-test/standalone/mebtech-pdp-image-click-zoom-test.js"></script>
```

If the PrestaShop/IQIT field accepts raw JavaScript only, do not paste the HTML script tag there. Use an external-script field/HTML-capable footer integration.

## Rollback
Remove/disable both asset includes. No existing production file needs to be restored.

## QA checklist
- [ ] Desktop: click main image opens native IQIT viewer.
- [ ] Mobile: tap main image opens native IQIT viewer.
- [ ] Selected/current slide opens the matching image.
- [ ] Gallery arrows, thumbnails and dots still work.
- [ ] Wishlist/favorite action still works.
- [ ] Old “Збільшити” toolbar is not visible.
- [ ] No console errors or duplicate viewer instances.

Do not merge into main or replace the existing PDP module until all checks pass.
