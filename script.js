document.addEventListener('DOMContentLoaded', () => {
  /* ========== MAIN HERO CAROUSEL (arrows call prevSlide/nextSlide) ========== */
  (() => {
    const slides = document.querySelectorAll('.main-carousel img');
    if (!slides.length) return;

    let i = Array.from(slides).findIndex(s => s.classList.contains('active'));
    if (i < 0) { i = 0; slides[0].classList.add('active'); }

    const show = n => slides.forEach((s, idx) => s.classList.toggle('active', idx === n));

    window.nextSlide = () => { i = (i + 1) % slides.length; show(i); };
    window.prevSlide = () => { i = (i - 1 + slides.length) % slides.length; show(i); };

    if (slides.length > 1) setInterval(window.nextSlide, 3000);
  })();

  /* ========== SIDE AUTO CAROUSELS (#sideAuto, #bottomAuto if present) ========== */
  const autoCarousel = (selector, interval = 3000) => {
    const container = document.querySelector(selector);
    if (!container) return; // safe exit if not on this page

    const managers = container.querySelectorAll('.intro');
    if (managers.length <= 1) {
      if (managers.length === 1) managers[0].classList.add('active');
      return;
    }

    let i = Array.from(managers).findIndex(m => m.classList.contains('active'));
    if (i < 0) { i = 0; managers[0].classList.add('active'); }

    setInterval(() => {
      managers[i].classList.remove('active');
      i = (i + 1) % managers.length;
      managers[i].classList.add('active');
    }, interval);
  };
  autoCarousel('#sideAuto', 2500);
  autoCarousel('#bottomAuto', 2000);

  /* ========== MODAL (only if modal exists) ========== */
  (() => {
    const modal = document.getElementById('modal');
    if (!modal) return;

    const modalClose = document.getElementById('modalClose');
    const modalName = document.getElementById('modalName');
    const modalLocation = document.getElementById('modalLocation');
    const modalPhone = document.getElementById('modalPhone');
    const modalDays = document.getElementById('modalDays');
    const modalDescription = document.getElementById('modalDescription');
    const modalImage = document.getElementById('modalImage');
    const modalCall = document.getElementById('modalCall');
    const modalRoute = document.getElementById('modalRoute');

    document.querySelectorAll('.view-details').forEach(btn => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.campus-card');
        if (!card) return;

        if (modalName) modalName.textContent = card.dataset.name || '';
        if (modalLocation) modalLocation.textContent = card.dataset.location || '';
        if (modalPhone) modalPhone.textContent = card.dataset.phone || '';
        if (modalDays) modalDays.textContent = card.dataset.days || '';
        if (modalDescription) modalDescription.textContent = card.dataset.description || '';

        const media = card.querySelector('.card-media');
        if (modalImage && media) {
          // Copy computed background-image to modal
          modalImage.style.backgroundImage = getComputedStyle(media).backgroundImage;
        }

        if (modalCall && card.dataset.phone) {
          modalCall.href = `tel:${card.dataset.phone.replace(/\s+/g, '')}`;
        }
        if (modalRoute && card.dataset.location) {
          modalRoute.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(card.dataset.location)}`;
        }

        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      });
    });

    const closeModal = () => {
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    if (modalClose) modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', e => {
      if (e.target === modal) closeModal();
    });
  })();

  /* ========== MOBILE MENU (exposed for inline onclick) ========== */
  window.toggleMenu = function () {
    const m = document.getElementById('menu');
    if (m) m.classList.toggle('active');
  };

  /* ========== STATS COUNTERS (start when visible) ========== */
  (() => {
    const counters = document.querySelectorAll('.counter');
    const statsSection = document.getElementById('stats');
    if (!counters.length || !statsSection) return;

    const speed = 200;
    let started = false;

    const start = () => {
      counters.forEach(c => {
        c.textContent = '0';
        const target = parseInt(c.getAttribute('data-target'), 10) || 0;
        const step = Math.max(1, Math.ceil(target / speed));

        const tick = () => {
          const val = parseInt(c.textContent, 10) || 0;
          if (val < target) {
            c.textContent = String(Math.min(val + step, target));
            setTimeout(tick, 20);
          } else {
            c.textContent = `${target}+`;
          }
        };
        tick();
      });
    };

    const observer = new IntersectionObserver((entries, obs) => {
      if (entries.some(en => en.isIntersecting) && !started) {
        started = true;
        start();
        obs.disconnect();
      }
    }, { threshold: 0.3 });

    observer.observe(statsSection);
  })();

  /* ========== SIMPLE HORIZONTAL CAROUSEL (track/buttons must exist) ========== */
  (() => {
    const track = document.querySelector('.carousel-track');
    const nextBtn = document.querySelector('.btn-next');
    const prevBtn = document.querySelector('.btn-prev');
    if (!track || !nextBtn || !prevBtn) return;

    const slides = Array.from(track.children);
    if (!slides.length) return;

    let idx = 0;
    const update = () => { track.style.transform = `translateX(-${idx * 100}%)`; };

    nextBtn.addEventListener('click', () => { idx = (idx + 1) % slides.length; update(); });
    prevBtn.addEventListener('click', () => { idx = (idx - 1 + slides.length) % slides.length; update(); });

    setInterval(() => { idx = (idx + 1) % slides.length; update(); }, 5000);
  })();

  /* ========== FAQ ACCORDION (safe) ========== */
  (() => {
    const items = document.querySelectorAll('.faq-item');
    items.forEach(item => {
      const q = item.querySelector('.faq-question');
      if (!q) return;
      q.addEventListener('click', () => {
        const open = item.classList.toggle('active');
        if (open) items.forEach(o => { if (o !== item) o.classList.remove('active'); });
      });
    });
  })();

  /* ========== SWIPER (only if library + element exist) ========== */
  (() => {
    if (typeof Swiper === 'undefined') return;
    if (!document.querySelector('.mySwiper')) return;

    new Swiper('.mySwiper', {
      slidesPerView: 3,
      spaceBetween: 30,
      loop: true,
      autoplay: { delay: 2500, disableOnInteraction: false },
      speed: 800,
      navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
      breakpoints: {
        0: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
      }
    });
  })();
});
