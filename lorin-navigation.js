(function () {
  'use strict';

  const SUPABASE_URL = 'https://dptincirgzfwrlrpxajl.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_DbYCExpNFypVQARATbdeVw_hipYS1Oa';
  const CATEGORY_URL = 'category.html?name=';
  const TRACK_URL = 'track-order.html';
  const CART_URL = 'cart.html';

  const translate = (key, fallback) => window.LorinI18n
    ? window.LorinI18n.t(key, fallback)
    : fallback;
  const loadTable = async (table, filters) => {
    const query = new URLSearchParams(Object.assign({ select: '*' }, filters || {}));
    try {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${query.toString()}`, {
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`
        }
      });
      if (!response.ok) {
        const details = await response.text();
        return { data: null, error: new Error(`Supabase ${table} request failed (${response.status}): ${details}`) };
      }
      return { data: await response.json(), error: null };
    } catch (error) {
      return { data: null, error };
    }
  };
  const localized = (item, fields) => {
    if (!item) return '';
    for (const field of fields) {
      const value = window.LorinI18n ? window.LorinI18n.pick(item, field) : item[field];
      if (value) return String(value);
    }
    return '';
  };
  const escapeHtml = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
  const safeImageUrl = (value) => {
    const url = String(value || '').trim();
    if (!url) return '';
    try {
      const parsed = new URL(url, window.location.href);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? url : '';
    } catch (_) {
      return '';
    }
  };

  const drawer = document.getElementById('box-menu-drawer') || document.createElement('div');
  const backdrop = document.getElementById('box-menu-backdrop') || document.createElement('button');
  if (!drawer.isConnected) {
    drawer.id = 'box-menu-drawer';
    document.body.appendChild(drawer);
  }
  if (!backdrop.isConnected) {
    backdrop.id = 'box-menu-backdrop';
    document.body.appendChild(backdrop);
  }

  drawer.className = 'lorin-menu-drawer';
  drawer.setAttribute('role', 'dialog');
  drawer.setAttribute('aria-modal', 'true');
  drawer.setAttribute('aria-hidden', 'true');
  drawer.setAttribute('tabindex', '-1');
  backdrop.className = 'lorin-menu-backdrop';
  backdrop.setAttribute('type', 'button');
  backdrop.setAttribute('aria-label', translate('nav_close_menu', 'Close menu'));
  backdrop.setAttribute('aria-hidden', 'true');

  let categories = [];
  let subcategories = [];
  let sections = [];
  let products = [];
  let productImages = [];
  let hasNavigationLoadError = false;
  let lastTrigger = null;
  let isOpen = false;
  const triggers = Array.from(document.querySelectorAll('#btn-trigger-menu, [data-lorin-menu-trigger]'));
  triggers.forEach((trigger) => {
    trigger.classList.add('lorin-nav-trigger');
    trigger.setAttribute('aria-controls', drawer.id);
    trigger.setAttribute('aria-expanded', 'false');
  });

  function getCurrentDirection() {
    return document.documentElement.dir === 'rtl' ? 'rtl' : 'ltr';
  }

  function sectionTitle(section) {
    return localized(section, ['title', 'section_title', 'name']) || String(section.title || section.section_title || '');
  }

  function categoryTitle(category) {
    return localized(category, ['title', 'category', 'name']) ||
      String(category.title || category.category || category.name || category.title_ar || category.category_ar || category.name_ar || '');
  }

  function categoryLink(item, isSubcategory) {
    const routeName = String(item.title || item.category || item.name || item.title_ar || item.category_ar || item.name_ar || '');
    if (isSubcategory && routeName.toLowerCase() === 'view all') {
      return 'category.html?name=All';
    }
    return CATEGORY_URL + encodeURIComponent(routeName);
  }

  function renderLinks(items, className) {
    if (!items.length) {
      return `<p class="lorin-menu-empty" data-i18n="nav_menu_no_categories">${escapeHtml(translate('nav_menu_no_categories', 'No categories are available right now.'))}</p>`;
    }
    return `<div class="lorin-menu-link-list">${items.map((item) => {
      const title = categoryTitle(item);
      return `<a class="lorin-menu-link${className ? ` ${className}` : ''}" href="${escapeHtml(categoryLink(item, className === 'is-subcategory'))}">${escapeHtml(title)}</a>`;
    }).join('')}</div>`;
  }

  function getHighlights() {
    const sectionHasProducts = (section) => {
      const filters = String(section.category_filter || '')
        .split(',')
        .map((value) => value.trim().toLowerCase())
        .filter(Boolean);
      if (!filters.length || filters.includes('all')) return products.length > 0;
      return products.some((product) => String(product.category || product.category_ar || '')
        .split(',')
        .map((value) => value.trim().toLowerCase())
        .some((category) => filters.includes(category)));
    };
    const curated = sections
      .filter((section) => section.id && sectionTitle(section) && sectionHasProducts(section))
      .sort((left, right) => (Number(left.display_order) || 0) - (Number(right.display_order) || 0))
      .slice(0, 5)
      .map((section) => ({
        title: sectionTitle(section),
        href: `index.html#home-section-${encodeURIComponent(String(section.id))}`
      }));

    ['new arrival', 'occasion'].forEach((term) => {
      const category = categories.find((item) => [
        categoryTitle(item), item.title, item.category, item.name, item.title_ar, item.category_ar, item.name_ar
      ].filter(Boolean).join(' ').toLowerCase().includes(term));
      if (category && !curated.some((entry) => entry.href === categoryLink(category))) {
        curated.push({ title: categoryTitle(category), href: categoryLink(category) });
      }
    });

    if (!curated.some((entry) => /new arrival|occasion/i.test(entry.title))) {
      curated.push({
        title: translate('nav_menu_occasions', 'Occasions'),
        href: 'index.html#circular-categories-container'
      });
    }

    return curated.slice(0, 6);
  }

  function findFeaturedProduct() {
    const bestSellerSection = sections.find((section) => /best seller/i.test(sectionTitle(section)));
    const filters = String(bestSellerSection && bestSellerSection.category_filter || '')
      .split(',')
      .map((value) => value.trim().toLowerCase())
      .filter(Boolean);
    const productCategoryNames = (product) => String(product.category || product.category_ar || '')
      .split(',')
      .map((value) => value.trim().toLowerCase());
    const bestSeller = filters.length
      ? products.find((product) => filters.some((filter) => productCategoryNames(product).includes(filter)))
      : null;
    const withImage = (product) => {
      const productHasImage = product.image_url || product.image || product.image_url_1;
      const imageRecord = productImages.some((image) =>
        String(image.product_id) === String(product.id) && (image.image_url || image.url)
      );
      return Boolean(productHasImage || imageRecord);
    };
    const validPrice = (product) => Number.isFinite(Number(product.price)) && Number(product.price) > 0;
    return (bestSeller && validPrice(bestSeller) && withImage(bestSeller) ? bestSeller : null) ||
      products.find((product) => validPrice(product) && withImage(product)) ||
      null;
  }

  function renderFeatured() {
    const product = findFeaturedProduct();
    const feature = drawer.querySelector('.lorin-menu-featured');
    if (!product || !feature || !window.LorinCurrency || typeof window.LorinCurrency.format !== 'function') {
      if (feature) feature.hidden = true;
      return;
    }

    const relatedImages = productImages
      .filter((image) => String(image.product_id) === String(product.id))
      .sort((left, right) => (Number(left.sort_order) || 0) - (Number(right.sort_order) || 0));
    const imageUrl = safeImageUrl(
      relatedImages[0] && (relatedImages[0].image_url || relatedImages[0].url) ||
      product.image_url || product.image || product.image_url_1
    );
    if (!imageUrl) {
      feature.hidden = true;
      return;
    }

    const productName = localized(product, ['name', 'title']) || String(product.name || product.title || '');
    const productHref = product.slug
      ? `product.html?slug=${encodeURIComponent(String(product.slug))}`
      : `product.html?id=${encodeURIComponent(String(product.id))}`;
    feature.href = productHref;
    feature.querySelector('img').src = imageUrl;
    feature.querySelector('img').alt = productName;
    feature.querySelector('.lorin-menu-featured-title').textContent = productName;
    feature.querySelector('.lorin-menu-featured-price').textContent = window.LorinCurrency.format(Number(product.price));
    feature.hidden = false;
  }

  function renderMenu() {
    const direction = getCurrentDirection();
    const highlights = getHighlights();
    const categoryContent = renderLinks(categories, '');
    const subcategoryContent = subcategories.length
      ? `<section class="lorin-menu-section">
          <h2 class="lorin-menu-section-title" data-i18n="nav_menu_subcategories">${escapeHtml(translate('nav_menu_subcategories', 'Subcategories'))}</h2>
          ${renderLinks(subcategories, 'is-subcategory')}
        </section>`
      : '';
    const highlightContent = highlights.length
      ? `<div class="lorin-menu-link-list">${highlights.map((item) => `<a class="lorin-menu-link" href="${escapeHtml(item.href)}">${escapeHtml(item.title)}</a>`).join('')}</div>`
      : `<p class="lorin-menu-empty" data-i18n="nav_menu_no_highlights">${escapeHtml(translate('nav_menu_no_highlights', 'Curated collections will appear here when available.'))}</p>`;

    drawer.dir = direction;
    drawer.innerHTML = `
      <div class="lorin-menu-header">
        <a class="lorin-menu-brand" href="index.html" aria-label="Lorin">LORIN</a>
        <button class="lorin-menu-close" id="btn-close-menu" type="button"
          aria-label="${escapeHtml(translate('nav_close_menu', 'Close menu'))}"
          title="${escapeHtml(translate('nav_close_menu', 'Close menu'))}"
          data-i18n-aria-label="nav_close_menu" data-i18n-title="nav_close_menu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
        </button>
      </div>
      <div class="lorin-menu-scroll">
        ${hasNavigationLoadError ? `<p class="lorin-menu-empty" role="status" data-i18n="nav_menu_load_error">${escapeHtml(translate('nav_menu_load_error', 'Store navigation is temporarily unavailable.'))}</p>` : ''}
        <section class="lorin-menu-section">
          <h2 class="lorin-menu-section-title" data-i18n="nav_menu_categories">${escapeHtml(translate('nav_menu_categories', 'Main categories'))}</h2>
          ${categoryContent}
          ${subcategoryContent}
        </section>
        <section class="lorin-menu-section">
          <h2 class="lorin-menu-section-title" data-i18n="nav_menu_highlights">${escapeHtml(translate('nav_menu_highlights', 'Curated highlights'))}</h2>
          ${highlightContent}
        </section>
        <section class="lorin-menu-section">
          <h2 class="lorin-menu-section-title" data-i18n="nav_menu_featured">${escapeHtml(translate('nav_menu_featured', 'Featured'))}</h2>
          <a class="lorin-menu-featured" href="index.html" hidden>
            <img src="" alt="">
            <span class="lorin-menu-featured-copy">
              <span class="lorin-menu-featured-label" data-i18n="nav_menu_featured_product">${escapeHtml(translate('nav_menu_featured_product', 'Featured product'))}</span>
              <span class="lorin-menu-featured-title"></span>
              <span class="lorin-menu-featured-price"></span>
            </span>
          </a>
        </section>
      </div>
      <nav class="lorin-menu-footer" aria-label="${escapeHtml(translate('nav_menu_helpful', 'Helpful links'))}" data-i18n-aria-label="nav_menu_helpful">
        <span class="lorin-menu-section-title" data-i18n="nav_menu_helpful">${escapeHtml(translate('nav_menu_helpful', 'Helpful links'))}</span>
        <a class="lorin-menu-link" href="index.html" data-i18n="nav_home">${escapeHtml(translate('nav_home', 'Home'))}</a>
        <a class="lorin-menu-link" href="${TRACK_URL}" data-i18n="nav_track_order">${escapeHtml(translate('nav_track_order', 'Track order'))}</a>
        <a class="lorin-menu-link" href="${CART_URL}" data-i18n="nav_cart">${escapeHtml(translate('nav_cart', 'Cart'))}</a>
      </nav>`;
    renderFeatured();
    const closeButton = drawer.querySelector('#btn-close-menu');
    closeButton.addEventListener('click', closeMenu);
    if (isOpen) closeButton.focus();
  }

  function openMenu(trigger) {
    if (isOpen) return;
    isOpen = true;
    lastTrigger = trigger || document.activeElement;
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lorin-menu-open');
    triggers.forEach((item) => item.setAttribute('aria-expanded', 'true'));
    drawer.querySelector('.lorin-menu-close').focus();
  }

  function closeMenu() {
    if (!isOpen) return;
    isOpen = false;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lorin-menu-open');
    triggers.forEach((item) => item.setAttribute('aria-expanded', 'false'));
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (isOpen) closeMenu();
      else openMenu(trigger);
    });
  });
  backdrop.addEventListener('click', closeMenu);
  drawer.addEventListener('click', (event) => {
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (link) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (!isOpen) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusable = Array.from(drawer.querySelectorAll('a[href], button:not([disabled])'))
      .filter((element) => !element.hidden);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  async function loadMenuData() {
    let categoryResult;
    let subcategoryResult;
    let sectionResult;
    let productResult;
    let imageResult;
    try {
      [categoryResult, subcategoryResult, sectionResult, productResult, imageResult] = await Promise.all([
        loadTable('categories'),
        loadTable('sub_categories'),
        loadTable('store_sections'),
        loadTable('products', { is_hidden: 'eq.false' }),
        loadTable('product_images')
      ]);
    } catch (error) {
      hasNavigationLoadError = true;
      console.error('Unable to load store navigation data:', error);
      drawer.querySelector('.lorin-menu-scroll').innerHTML = `<p class="lorin-menu-empty" role="status">${escapeHtml(translate('nav_menu_load_error', 'Store navigation is temporarily unavailable.'))}</p>`;
      return;
    }

    if (categoryResult.error) {
      hasNavigationLoadError = true;
      console.error('Unable to load navigation categories:', categoryResult.error);
    }
    if (subcategoryResult.error) {
      hasNavigationLoadError = true;
      console.error('Unable to load navigation subcategories:', subcategoryResult.error);
    }
    if (sectionResult.error) {
      hasNavigationLoadError = true;
      console.error('Unable to load navigation highlights:', sectionResult.error);
    }
    if (productResult.error) {
      hasNavigationLoadError = true;
      console.error('Unable to load navigation featured products:', productResult.error);
    }
    if (imageResult.error) {
      hasNavigationLoadError = true;
      console.error('Unable to load navigation product images:', imageResult.error);
    }

    categories = categoryResult.data || [];
    subcategories = subcategoryResult.data || [];
    sections = sectionResult.data || [];
    products = productResult.data || [];
    productImages = imageResult.data || [];
    renderMenu();
  }

  renderMenu();
  loadMenuData();
  window.addEventListener('lorin:langchange', renderMenu);
  window.addEventListener('lorin:currencychange', renderFeatured);
})();
