(function () {
  'use strict';

  // Mobile navigation
  var toggle = document.querySelector('[data-nav-toggle]');
  var root = document.documentElement;

  function closeNav() {
    root.setAttribute('data-nav-open', 'false');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  }

  function openNav() {
    root.setAttribute('data-nav-open', 'true');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      var isOpen = root.getAttribute('data-nav-open') === 'true';
      if (isOpen) {
        closeNav();
      } else {
        openNav();
      }
    });

    var closeBtn = document.querySelector('[data-nav-close]');
    if (closeBtn) closeBtn.addEventListener('click', closeNav);

    document.querySelectorAll('.mobile-nav a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeNav();
    });
  }

  // Reveal-on-scroll: content is visible by default in CSS/HTML. Only once
  // JS runs do we opt elements into the pre-reveal state, then flip them
  // visible as they enter the viewport. A no-JS visitor never sees this.
  var revealTargets = document.querySelectorAll('[data-reveal]');

  if (revealTargets.length && 'IntersectionObserver' in window) {
    var groups = {};
    var revealed = false;

    revealTargets.forEach(function (el) {
      el.classList.add('js-reveal');
      var group = el.getAttribute('data-reveal-group');
      if (group) {
        groups[group] = groups[group] || [];
        groups[group].push(el);
      }
    });

    Object.keys(groups).forEach(function (key) {
      groups[key].forEach(function (el, index) {
        el.style.transitionDelay = index * 90 + 'ms';
      });
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px' }
    );

    revealTargets.forEach(function (el) {
      observer.observe(el);
    });

    // Safety net: below-the-fold sections rely on the user actually
    // scrolling to trigger IntersectionObserver. Anything that hasn't
    // fired within 2s (headless renderers, odd viewports, a user who
    // jumps via anchor link/scrollbar-drag instead of scrolling) gets
    // force-revealed so content can never ship permanently invisible.
    window.setTimeout(function () {
      if (revealed) return;
      revealed = true;
      observer.disconnect();
      revealTargets.forEach(function (el) {
        el.classList.add('is-visible');
      });
    }, 1200);
  }

  // Header scroll state (subtle shadow once the page has scrolled)
  var siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    var updateHeaderState = function () {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });
  }

  // Scroll-to-top
  var scrollTopBtn = document.querySelector('[data-scroll-top]');
  if (scrollTopBtn) {
    var updateScrollTopVisibility = function () {
      scrollTopBtn.classList.toggle('is-visible', window.scrollY > 700);
    };
    updateScrollTopVisibility();
    window.addEventListener('scroll', updateScrollTopVisibility, { passive: true });

    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      });
    });
  }

  // Carousel (horizontal gallery)
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('.carousel').forEach(function (carousel) {
    var track = carousel.querySelector('.carousel__track');
    var item = carousel.querySelector('.carousel__item');
    var prevBtn = carousel.querySelector('[data-carousel-prev]');
    var nextBtn = carousel.querySelector('[data-carousel-next]');
    if (!track || !item) return;

    function scrollByOne(direction) {
      var itemWidth = item.getBoundingClientRect().width;
      var gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || '0');
      track.scrollBy({
        left: direction * (itemWidth + gap),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { scrollByOne(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { scrollByOne(1); });

    function updateNavState() {
      var maxScroll = track.scrollWidth - track.clientWidth - 1;
      if (prevBtn) prevBtn.disabled = track.scrollLeft <= 0;
      if (nextBtn) nextBtn.disabled = track.scrollLeft >= maxScroll;
    }

    track.addEventListener('scroll', updateNavState, { passive: true });
    window.addEventListener('resize', updateNavState);
    updateNavState();
  });

  // Contact form: no email/backend configured yet, so submissions route
  // through WhatsApp (the site's real, working contact channel) instead
  // of a mailto: link that would point nowhere.
  var contactForm = document.querySelector('[data-contact-form]');
  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var nome = contactForm.nome.value.trim();
      var email = contactForm.email.value.trim();
      var assunto = contactForm.assunto.value.trim();
      var mensagem = contactForm.mensagem.value.trim();

      var lines = ['Olá! Meu nome é ' + nome + '.'];
      if (assunto) lines.push('Assunto: ' + assunto);
      lines.push('Mensagem: ' + mensagem);
      if (email) lines.push('Meu e-mail: ' + email);

      var url = 'https://wa.me/5521979073205?text=' + encodeURIComponent(lines.join('\n'));
      window.location.href = url;
    });
  }

  // WhatsApp float: fades out once the footer scrolls into view, so it
  // never sits on top of the footer content at the bottom of the page.
  var whatsappFloat = document.querySelector('.whatsapp-float');
  var siteFooter = document.querySelector('.site-footer');
  if (whatsappFloat && siteFooter && 'IntersectionObserver' in window) {
    var footerObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          whatsappFloat.classList.toggle('is-hidden', entry.isIntersecting);
        });
      },
      { rootMargin: '0px 0px -15% 0px' }
    );
    footerObserver.observe(siteFooter);
  }

  // Ripple click feedback on buttons — a small tactile detail.
  if (!prefersReducedMotion) {
    document.querySelectorAll('.btn').forEach(function (btn) {
      btn.addEventListener('click', function (event) {
        var rect = btn.getBoundingClientRect();
        var size = Math.max(rect.width, rect.height);
        var ripple = document.createElement('span');
        ripple.className = 'btn-ripple';
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = event.clientX - rect.left - size / 2 + 'px';
        ripple.style.top = event.clientY - rect.top - size / 2 + 'px';
        btn.appendChild(ripple);
        ripple.addEventListener('animationend', function () {
          ripple.remove();
        });
      });
    });
  }

  // Magnetic hover + tilt: desktop-pointer-only micro-interactions that
  // give primary CTAs and card content extra presence and immersion.
  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.btn, .frente-card__link').forEach(function (el) {
      el.addEventListener('mousemove', function (event) {
        var rect = el.getBoundingClientRect();
        var x = (event.clientX - rect.left - rect.width / 2) * 0.25;
        var y = (event.clientY - rect.top - rect.height / 2) * 0.25;
        el.style.transform = 'translate(' + x.toFixed(1) + 'px, ' + y.toFixed(1) + 'px)';
      });
      el.addEventListener('mouseleave', function () {
        el.style.transform = '';
      });
    });

    var enableTilt = function (el, maxTilt, smoothLeave) {
      el.addEventListener('mousemove', function (event) {
        var rect = el.getBoundingClientRect();
        var px = (event.clientX - rect.left) / rect.width - 0.5;
        var py = (event.clientY - rect.top) / rect.height - 0.5;
        el.style.transform =
          'perspective(900px) rotateX(' + (py * -maxTilt).toFixed(2) + 'deg) rotateY(' +
          (px * maxTilt).toFixed(2) + 'deg)';
      });
      el.addEventListener('mouseleave', function () {
        if (smoothLeave) {
          el.style.transition = 'transform 420ms ' + 'cubic-bezier(0.16, 1, 0.3, 1)';
          window.setTimeout(function () {
            el.style.transition = '';
          }, 420);
        }
        el.style.transform = '';
      });
    };

    document.querySelectorAll('.frente-card').forEach(function (el) {
      enableTilt(el, 6, false);
    });
    document.querySelectorAll('.timeline__step').forEach(function (el) {
      enableTilt(el, 5, true);
    });
  }
})();
