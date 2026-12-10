const modalTriggers = document.querySelectorAll('a[href="#reg-free"], a[href="#reg-vip"], a[href="#hero-video"]');
let activeModal = null;
let lastTrigger = null;

function closeModal() {
  if (!activeModal) return;
  activeModal.querySelector('video')?.pause();
  activeModal.classList.remove('is-open');
  activeModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  document.body.style.overflow = '';
  activeModal = null;
  lastTrigger?.focus();
}

modalTriggers.forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    const modal = document.querySelector(trigger.getAttribute('href'));
    if (!modal) return;
    document.querySelector('.mobile-nav')?.removeAttribute('open');
    closeModal();
    lastTrigger = trigger;
    activeModal = modal;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal-x').focus();
    const video = modal.querySelector('video');
    if (video) {
      if (!video.getAttribute('src')) video.src = video.dataset.src;
      if (video.ended) video.currentTime = 0;
      video.play().catch(() => {
        // Native controls allow playback when the browser requires a second click.
      });
    }
  });
});

document.querySelectorAll('[data-close-registration]').forEach((control) => {
  control.addEventListener('click', closeModal);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeModal();
    const menu = document.querySelector('.mobile-nav[open]');
    if (menu) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  }
  if (event.key === 'Tab' && activeModal) {
    const controls = [...activeModal.querySelectorAll('button, a[href], input, select, textarea, iframe, video[controls]')]
      .filter((element) => !element.disabled && element.getClientRects().length);
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

document.querySelectorAll('.mobile-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    document.querySelector('.mobile-nav').open = false;
  });
});

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.getElementById('totop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
});

const dock = document.getElementById('dock');
if ('IntersectionObserver' in window) {
  let heroOut = false;
  let atTickets = false;
  const visibleActions = new Set();
  const paintDock = () => {
    const visible = heroOut && !atTickets && visibleActions.size === 0;
    dock.classList.toggle('on', visible);
    document.body.classList.toggle('dock-on', visible);
  };
  const actionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) visibleActions.add(entry.target);
      else visibleActions.delete(entry.target);
    });
    paintDock();
  }, { rootMargin: '0px 0px 80px 0px' });
  document.querySelectorAll('main .ctas, .plan .btn').forEach((action) => {
    actionObserver.observe(action);
  });
  new IntersectionObserver(([entry]) => {
    heroOut = !entry.isIntersecting;
    paintDock();
  }).observe(document.getElementById('hero'));
  new IntersectionObserver(([entry]) => {
    atTickets = entry.isIntersecting;
    paintDock();
  }).observe(document.getElementById('tariffs'));
}

