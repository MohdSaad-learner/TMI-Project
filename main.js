document.addEventListener('DOMContentLoaded', () => {

  /* ---------------- FAQ accordion ---------------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-q');
    if (!btn) return;
    btn.addEventListener('click', () => {
      item.classList.toggle('open');
      btn.setAttribute('aria-expanded', item.classList.contains('open'));
    });
  });

  /* ---------------- Generic horizontal scroll carousels ---------------- */
  document.querySelectorAll('[data-carousel]').forEach(root => {
    const track = root.querySelector('.carousel-track, .testi-track');
    const prev = root.querySelector('[data-prev]');
    const next = root.querySelector('[data-next]');
    if (!track) return;
    const scrollAmount = () => (track.firstElementChild ? track.firstElementChild.offsetWidth + 24 : 300);
    if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -scrollAmount(), behavior: 'smooth' }));
    if (next) next.addEventListener('click', () => track.scrollBy({ left: scrollAmount(), behavior: 'smooth' }));
  });

  /* ---------------- Gallery tab filters ---------------- */
  const tabs = document.querySelectorAll('.gallery-tabs button');
  if (tabs.length) {
    const groups = document.querySelectorAll('.gallery-group');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const filter = tab.dataset.filter;
        groups.forEach(g => {
          g.hidden = filter !== 'all' && g.dataset.group !== filter;
        });
      });
    });
  }

  /* ---------------- Animated stat counters ---------------- */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        let current = 0;
        const step = Math.max(1, Math.round(target / 60));
        const tick = () => {
          current = Math.min(target, current + step);
          el.textContent = '+' + current.toLocaleString() + suffix;
          if (current < target) requestAnimationFrame(tick);
        };
        tick();
        io.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(c => io.observe(c));
  }

  /* ---------------- Contact form validation ---------------- */
  const form = document.getElementById('contactForm');
  if (form) {
    const status = document.getElementById('formStatus');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      form.querySelectorAll('[data-required]').forEach(field => {
        const wrap = field.closest('.field');
        const value = field.value.trim();
        let ok = value.length > 0;
        if (ok && field.type === 'email') {
          ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        }
        if (ok && field.type === 'tel') {
          ok = /^[0-9+\-\s]{7,15}$/.test(value);
        }
        wrap.classList.toggle('error', !ok);
        if (!ok) valid = false;
      });

      if (!valid) {
        status.textContent = 'Please fix the highlighted fields and try again.';
        status.className = 'form-status show';
        return;
      }

      status.textContent = 'Thank you! Your message has been received — we will get back to you shortly.';
      status.className = 'form-status show ok';
      form.reset();
    });
  }

  /* ---------------- Awards "more" toggle on About page ---------------- */
  const moreAwardsBtn = document.getElementById('moreAwardsToggle');
  const extraAwards = document.getElementById('extraAwards');
  if (moreAwardsBtn && extraAwards) {
    moreAwardsBtn.addEventListener('click', () => {
      const showing = extraAwards.hidden;
      extraAwards.hidden = !showing;
      moreAwardsBtn.textContent = showing ? 'Show fewer awards' : '8 More Awards';
    });
  }
});
