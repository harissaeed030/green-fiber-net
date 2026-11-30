(() => {
  'use strict';

  const WHATSAPP_NUMBER = '923061035806';

  const openWhatsApp = (message) => {
    const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  document.addEventListener('DOMContentLoaded', () => {
    // Accessible mobile navigation.
    const menuButton = document.querySelector('.menu-btn');
    const navigation = document.querySelector('.nav');

    if (menuButton && navigation) {
      const closeMenu = () => {
        navigation.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        const label = menuButton.querySelector('.sr');
        if (label) label.textContent = 'Open menu';
      };

      menuButton.addEventListener('click', () => {
        const isOpen = menuButton.getAttribute('aria-expanded') !== 'true';
        menuButton.setAttribute('aria-expanded', String(isOpen));
        navigation.classList.toggle('open', isOpen);
        const label = menuButton.querySelector('.sr');
        if (label) label.textContent = isOpen ? 'Close menu' : 'Open menu';
      });

      navigation.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeMenu();
      });

      document.addEventListener('click', (event) => {
        if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
      });
    }

    // Reveal sections as they enter the viewport, with a safe fallback.
    const revealItems = document.querySelectorAll('.rv');
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

      revealItems.forEach((item) => revealObserver.observe(item));
    } else {
      revealItems.forEach((item) => item.classList.add('in'));
    }

    // Selecting a package from any package card pre-fills the application form.
    document.querySelectorAll('a[data-pkg]').forEach((link) => {
      link.addEventListener('click', () => {
        const packageSelect = document.querySelector('#apply select[name="pkg"]');
        if (!packageSelect) return;
        const requestedPackage = link.getAttribute('data-pkg');
        const matchingOption = Array.from(packageSelect.options).find((option) =>
          option.textContent.trim() === requestedPackage
        );
        if (matchingOption) {
          packageSelect.value = matchingOption.value;
          packageSelect.dispatchEvent(new Event('change', { bubbles: true }));
        }
      });
    });

    // Both forms hand off to WhatsApp; no personal data is stored by this theme.
    document.querySelectorAll('form[data-wa]').forEach((form) => {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!form.reportValidity()) return;

        const formType = form.getAttribute('data-wa');
        const values = new FormData(form);
        let message = '';

        if (formType === 'area') {
          const location = String(values.get('loc') || '').trim();
          message = 'Hello Green Fiber Net, please check fiber availability at: ' + location;
        } else {
          const name = String(values.get('name') || '').trim();
          const phone = String(values.get('phone') || '').trim();
          const address = String(values.get('address') || '').trim();
          const pkg = String(values.get('pkg') || '').trim();
          message = [
            'Hello Green Fiber Net, I want to apply for a new fiber connection.',
            'Name: ' + name,
            'Phone: ' + phone,
            'Address: ' + address,
            'Package: ' + pkg
          ].join('\n');
        }

        openWhatsApp(message);
      });
    });

    // Copy the helpline number.
    document.querySelectorAll('[data-copy]').forEach((button) => {
      button.addEventListener('click', async () => {
        const value = button.getAttribute('data-copy') || '';
        if (!value) return;
        const originalText = button.textContent;

        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(value);
          } else {
            const temporaryInput = document.createElement('textarea');
            temporaryInput.value = value;
            temporaryInput.setAttribute('readonly', '');
            temporaryInput.style.position = 'absolute';
            temporaryInput.style.left = '-9999px';
            document.body.appendChild(temporaryInput);
            temporaryInput.select();
            document.execCommand('copy');
            temporaryInput.remove();
          }
          button.textContent = 'Copied!';
          window.setTimeout(() => { button.textContent = originalText; }, 1800);
        } catch (error) {
          button.textContent = value;
        }
      });
    });

    // Back-to-top control.
    const topButton = document.querySelector('.totop');
    if (topButton) {
      const updateTopButton = () => {
        topButton.classList.toggle('show', window.scrollY > 500);
      };
      window.addEventListener('scroll', updateTopButton, { passive: true });
      updateTopButton();
    }

    // Keep the footer year current where a year span is present.
    const year = document.getElementById('yr');
    if (year) year.textContent = String(new Date().getFullYear());
  });
})();
