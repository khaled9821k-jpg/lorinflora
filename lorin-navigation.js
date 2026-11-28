(function () {
  'use strict';

  const SUPABASE_URL = 'https://dptincirgzfwrlrpxajl.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_DbYCExpNFypVQARATbdeVw_hipYS1Oa';
  const CATEGORY_URL = 'category.html?name=';
  // Place the five section images at these paths or update this map.
  const MENU_BANNER_IMAGE_SOURCES = Object.freeze({
    happyBirthday: '/assets/menu/birthday.jpg',
    iLoveYou: '/assets/menu/i-love-you.jpg',
    plants: '/assets/menu/plants.jpg',
    perfumes: '/assets/menu/perfume.jpg',
    watches: '/assets/menu/watches.jpg'
  });
  // Set true after adding those five image files to the configured paths.
  const MENU_BANNER_IMAGES_READY = false;
  const MENU_BANNERS = Object.freeze([
    { key: 'happyBirthday', category: 'Happy Birthday', i18nKey: 'nav_banner_happy_birthday', fallback: 'Happy Birthday' },
    { key: 'iLoveYou', category: 'I Love You', i18nKey: 'nav_banner_i_love_you', fallback: 'I Love You' },
    { key: 'plants', category: 'Plants', i18nKey: 'nav_banner_plants', fallback: 'Plants' },
    { key: 'perfumes', category: 'Perfumes', i18nKey: 'nav_banner_perfumes', fallback: 'Perfumes' },
    { key: 'watches', category: 'Watches', i18nKey: 'nav_banner_watches', fallback: 'Watches' }
  ]);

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

  function categoryLink(item, fallbackName) {
    const routeName = item
      ? String(item.title || item.category || item.name || item.title_ar || item.category_ar || item.name_ar || '')
      : fallbackName;
    return CATEGORY_URL + encodeURIComponent(routeName);
  }

  function findBannerCategory(categoryName) {
    const expected = categoryName.trim().toLowerCase();
    return categories.find((item) => [
      item.title, item.category, item.name, item.title_ar, item.category_ar, item.name_ar
    ].some((value) => String(value || '').trim().toLowerCase() === expected));
  }

  function renderBanner(banner) {
    const category = findBannerCategory(banner.category);
    const categoryImageUrl = category && safeImageUrl(category.image_url || category.image || category.image_url_1);
    const title = translate(banner.i18nKey, banner.fallback);
    const imagePath = MENU_BANNER_IMAGES_READY
      ? MENU_BANNER_IMAGE_SOURCES[banner.key]
      : categoryImageUrl;
    const fallbackAttribute = MENU_BANNER_IMAGES_READY && categoryImageUrl
      ? `data-fallback="${escapeHtml(categoryImageUrl)}"`
      : '';
    return `<a class="lorin-menu-banner" href="${escapeHtml(categoryLink(category, banner.category))}"
        aria-label="${escapeHtml(title)}" title="${escapeHtml(title)}"
        data-i18n-aria-label="${banner.i18nKey}" data-i18n-title="${banner.i18nKey}">
      ${imagePath ? `<img class="lorin-menu-banner-image" src="${escapeHtml(imagePath)}" ${fallbackAttribute} alt="" aria-hidden="true" loading="lazy">` : ''}
      <span class="lorin-menu-banner-title" data-i18n="${banner.i18nKey}">${escapeHtml(title)}</span>
      <svg class="lorin-menu-banner-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m9 18 6-6-6-6"/>
      </svg>
    </a>`;
  }

  function renderMenu() {
    const direction = getCurrentDirection();
    drawer.dir = direction;
    drawer.innerHTML = `
      <div class="lorin-menu-header">
        <button class="lorin-menu-close" id="btn-close-menu" type="button"
          aria-label="${escapeHtml(translate('nav_close_menu', 'Close menu'))}"
          title="${escapeHtml(translate('nav_close_menu', 'Close menu'))}"
          data-i18n-aria-label="nav_close_menu" data-i18n-title="nav_close_menu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
        </button>
      </div>
      <div class="lorin-menu-scroll">
        ${hasNavigationLoadError ? `<p class="lorin-menu-empty" role="status" data-i18n="nav_menu_load_error">${escapeHtml(translate('nav_menu_load_error', 'Store navigation is temporarily unavailable.'))}</p>` : ''}
        <nav class="lorin-menu-banner-list" aria-label="${escapeHtml(translate('nav_menu_categories', 'Store categories'))}" data-i18n-aria-label="nav_menu_categories">
          ${MENU_BANNERS.map(renderBanner).join('')}
        </nav>
      </div>`;
    drawer.querySelectorAll('.lorin-menu-banner-image').forEach((image) => {
      image.addEventListener('error', () => {
        const fallback = image.dataset.fallback;
        if (fallback && image.dataset.fallbackUsed !== 'true') {
          image.dataset.fallbackUsed = 'true';
          image.src = fallback;
        } else {
          image.remove();
        }
      });
    });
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
    const categoryResult = await loadTable('categories');
    if (categoryResult.error) {
      hasNavigationLoadError = true;
      console.error('Unable to load navigation categories:', categoryResult.error);
    }

    categories = categoryResult.data || [];
    renderMenu();
  }

  renderMenu();
  loadMenuData();
  window.addEventListener('lorin:langchange', renderMenu);
})();
