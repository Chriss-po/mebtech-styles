(function () {
  'use strict';

  var ROOT = '#main-product-wrapper.mt-pdp-v5, #main-product-wrapper.mt-pdp-v4';
  var root = document.querySelector(ROOT);
  if (!root || window.MebTechPDPQuantityTotalTest) return;
  window.MebTechPDPQuantityTotalTest = true;

  var row = null;
  var valueNode = null;

  function getPriceNode() {
    return root.querySelector('.product-prices [itemprop="price"].product-price, .product-prices .product-price');
  }

  function getPrice() {
    var node = getPriceNode();
    if (!node) return NaN;
    var raw = node.getAttribute('content');
    if (raw == null || raw === '') return NaN;
    var amount = Number(raw);
    return Number.isFinite(amount) && amount > 0 ? amount : NaN;
  }

  function getCurrencyLabel() {
    var meta = root.querySelector('.product-prices [itemprop="priceCurrency"]') ||
      root.querySelector('.product-prices meta[itemprop="priceCurrency"]');
    var currency = meta && meta.getAttribute('content');
    if (currency === 'UAH') return 'грн.';
    return currency || 'грн.';
  }

  function formatAmount(amount) {
    return new Intl.NumberFormat('ru-RU', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  }

  function ensurePlusSymbol() {
    var button = root.querySelector('.product-quantity .bootstrap-touchspin-up');
    if (!button) return;
    if (!button.querySelector('.mt-pdp-qty-plus')) {
      var symbol = document.createElement('span');
      symbol.className = 'mt-pdp-qty-plus';
      symbol.setAttribute('aria-hidden', 'true');
      symbol.textContent = '+';
      button.appendChild(symbol);
    }
  }

  function ensureRow() {
    var quantityWrap = root.querySelector('.product-quantity .col-add-qty .qty');
    if (!quantityWrap) return null;

    if (!row || !row.isConnected) {
      row = document.createElement('div');
      row.className = 'mt-pdp-qty-total';
      row.setAttribute('aria-live', 'polite');
      var label = document.createElement('span');
      label.className = 'mt-pdp-qty-total__label';
      label.textContent = 'Итого за количество';
      valueNode = document.createElement('strong');
      valueNode.className = 'mt-pdp-qty-total__value';
      row.append(label, valueNode);
    }

    if (row.parentElement !== quantityWrap.parentElement || row.previousElementSibling !== quantityWrap) {
      quantityWrap.insertAdjacentElement('afterend', row);
    }
    return row;
  }

  function refresh() {
    ensurePlusSymbol();
    var input = root.querySelector('#quantity_wanted');
    var priceNode = getPriceNode();
    var price = getPrice();
    var quantity = input ? Number(input.value) : NaN;
    var valid = Number.isFinite(price) && Number.isFinite(quantity) && quantity > 0;

    if (!priceNode || !valid) {
      if (row) row.hidden = true;
      return;
    }

    ensureRow();
    if (!row || !valueNode || !row.isConnected) return;
    row.hidden = false;
    valueNode.textContent = formatAmount(price * quantity) + '\u00a0' + getCurrencyLabel();
  }

  var timer = null;
  function schedule() {
    window.clearTimeout(timer);
    timer = window.setTimeout(refresh, 40);
  }

  document.addEventListener('input', function (event) {
    if (event.target && event.target.id === 'quantity_wanted' && root.contains(event.target)) schedule();
  });
  document.addEventListener('change', function (event) {
    if (!event.target || !root.contains(event.target)) return;
    if (event.target.id === 'quantity_wanted' || event.target.closest('.product-variants')) schedule();
  });
  document.addEventListener('click', function (event) {
    if (event.target && event.target.closest && event.target.closest('.bootstrap-touchspin') && root.contains(event.target)) {
      window.setTimeout(refresh, 0);
      window.setTimeout(refresh, 100);
    }
  }, true);

  if (window.prestashop && typeof window.prestashop.on === 'function') {
    window.prestashop.on('updatedProduct', function () {
      schedule();
      window.setTimeout(refresh, 180);
      window.setTimeout(refresh, 600);
    });
  }

  var observer = new MutationObserver(schedule);
  observer.observe(root, { subtree: true, childList: true, characterData: true, attributes: true,
    attributeFilter: ['content', 'value'] });

  refresh();
  window.MebTechPDPQuantityTotalTestAPI = { refresh: refresh };
}());
