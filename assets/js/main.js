(() => {
  'use strict';

  const header = document.getElementById('site-header');
  const navToggle = document.querySelector('.nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const backToTop = document.getElementById('back-to-top');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------------ */
  const closeNavigation = () => {
    if (!navToggle || !primaryNav) return;
    document.body.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', '打开导航菜单');
  };

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = document.body.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? '关闭导航菜单' : '打开导航菜单');
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNavigation);
    });

    document.addEventListener('click', (event) => {
      if (!document.body.classList.contains('nav-open')) return;
      if (!header.contains(event.target)) closeNavigation();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && document.body.classList.contains('nav-open')) {
        closeNavigation();
        navToggle.focus();
      }
    });

    const desktopQuery = window.matchMedia('(min-width: 981px)');
    const handleDesktopChange = (event) => {
      if (event.matches) closeNavigation();
    };
    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', handleDesktopChange);
    } else if (typeof desktopQuery.addListener === 'function') {
      desktopQuery.addListener(handleDesktopChange);
    }
  }

  /* ------------------------------------------------------------------------
     Reveal-on-scroll
     ------------------------------------------------------------------------ */
  const revealItems = Array.from(document.querySelectorAll('.reveal'));

  if ('IntersectionObserver' in window && !prefersReducedMotion.matches) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -24px 0px', threshold: 0.01 }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     Header state, back-to-top button and scroll-spy navigation
     ------------------------------------------------------------------------ */
  const sectionLinks = primaryNav
    ? Array.from(primaryNav.querySelectorAll('a[href^="#"]'))
    : [];
  const navSections = sectionLinks
    .map((link) => ({
      link,
      section: document.querySelector(link.getAttribute('href'))
    }))
    .filter((item) => item.section);

  let scrollTicking = false;

  const updateOnScroll = () => {
    const scrollY = window.scrollY || window.pageYOffset;

    if (header) header.classList.toggle('is-scrolled', scrollY > 12);
    if (backToTop) backToTop.classList.toggle('is-visible', scrollY > 620);

    let activeId = '';
    navSections.forEach(({ link, section }) => {
      if (section.getBoundingClientRect().top <= 150) {
        activeId = link.getAttribute('href');
      }
    });

    sectionLinks.forEach((link) => {
      const isActive = activeId !== '' && link.getAttribute('href') === activeId;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    scrollTicking = false;
  };

  const requestScrollUpdate = () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateOnScroll);
  };

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate, { passive: true });
  updateOnScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion.matches ? 'auto' : 'smooth'
      });
    });
  }

  /* ------------------------------------------------------------------------
     Publications: type filters + full-text search
     ------------------------------------------------------------------------ */
  const pubList = document.getElementById('pub-list');
  if (pubList) {
    const pubItems = Array.from(pubList.querySelectorAll('.pub-item'));
    const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
    const searchInput = document.getElementById('pub-search');
    const resultText = document.getElementById('pub-result');
    const emptyState = document.getElementById('pub-empty');
    const resetButton = document.getElementById('pub-reset');
    let activeFilter = 'all';

    const normalize = (value) =>
      value
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[\u2010-\u2015]/g, '-')
        .replace(/\s+/g, ' ')
        .trim()
        .toLowerCase();

    const searchIndex = new Map(
      pubItems.map((item) => [item, normalize(item.textContent)])
    );

    const counts = {
      all: pubItems.length,
      journal: 0,
      preprint: 0,
      thesis: 0
    };
    pubItems.forEach((item) => {
      const type = item.dataset.type;
      if (type in counts) counts[type] += 1;
    });

    filterButtons.forEach((button) => {
      const countLabel = button.querySelector('span');
      if (countLabel && counts[button.dataset.filter] !== undefined) {
        countLabel.textContent = String(counts[button.dataset.filter]);
      }
    });

    const applyFilters = () => {
      const query = normalize(searchInput ? searchInput.value : '');
      let visible = 0;

      pubItems.forEach((item) => {
        const matchesType =
          activeFilter === 'all' || item.dataset.type === activeFilter;
        const matchesQuery =
          query === '' || (searchIndex.get(item) || '').includes(query);
        const shouldShow = matchesType && matchesQuery;
        item.hidden = !shouldShow;
        if (shouldShow) visible += 1;
      });

      if (emptyState) emptyState.hidden = visible !== 0;

      if (resultText) {
        if (visible === pubItems.length) {
          resultText.textContent = `显示全部 ${pubItems.length} 条记录`;
        } else if (visible === 0) {
          resultText.textContent = `未找到匹配的记录（共 ${pubItems.length} 条）`;
        } else {
          resultText.textContent = `显示 ${visible} 条记录，共 ${pubItems.length} 条`;
        }
      }
    };

    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        activeFilter = button.dataset.filter || 'all';
        filterButtons.forEach((other) => {
          const isActive = other === button;
          other.classList.toggle('is-active', isActive);
          other.setAttribute('aria-pressed', String(isActive));
        });
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', applyFilters);
      searchInput.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        if (searchInput.value !== '') {
          searchInput.value = '';
          applyFilters();
          event.preventDefault();
        } else {
          searchInput.blur();
        }
      });
    }

    if (resetButton) {
      resetButton.addEventListener('click', () => {
        activeFilter = 'all';
        if (searchInput) searchInput.value = '';
        filterButtons.forEach((button) => {
          const isActive = button.dataset.filter === 'all';
          button.classList.toggle('is-active', isActive);
          button.setAttribute('aria-pressed', String(isActive));
        });
        applyFilters();
        if (searchInput) searchInput.focus();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Copy e-mail address
     ------------------------------------------------------------------------ */
  const copyButton = document.getElementById('copy-email');
  const copyStatus = document.getElementById('copy-status');
  let copyResetTimer;

  const fallbackCopy = (text) => {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.setAttribute('readonly', '');
    textArea.style.position = 'fixed';
    textArea.style.top = '-1000px';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.select();
    let succeeded = false;
    try {
      succeeded = document.execCommand('copy');
    } catch (error) {
      succeeded = false;
    }
    textArea.remove();
    return succeeded;
  };

  if (copyButton) {
    copyButton.addEventListener('click', async () => {
      const email = copyButton.dataset.email || '';
      const label = copyButton.querySelector('span');
      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch (error) {
          copied = false;
        }
      }
      if (!copied) copied = fallbackCopy(email);

      window.clearTimeout(copyResetTimer);
      if (copied) {
        if (label) label.textContent = '已复制邮箱';
        if (copyStatus) copyStatus.textContent = '邮箱地址已复制到剪贴板。';
      } else {
        if (label) label.textContent = '复制邮箱';
        if (copyStatus) copyStatus.textContent = '复制失败，请手动选择邮箱地址。';
      }

      copyResetTimer = window.setTimeout(() => {
        if (label) label.textContent = '复制邮箱';
        if (copyStatus) copyStatus.textContent = '';
      }, 2800);
    });
  }

  /* ------------------------------------------------------------------------
     Footer year
     ------------------------------------------------------------------------ */
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
