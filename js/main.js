const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');
const mobileLayout = matchMedia('(max-width: 84rem)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const navGroups = [...nav.querySelectorAll('details')];
const siteHeader = document.querySelector('.site-header');
const headerSlot = document.querySelector('.site-header-slot');
let headerScrollFrame = 0;
let headerWidthAnimation;

function updateStickyHeader() {
  headerScrollFrame = 0;
  const { top } = headerSlot.getBoundingClientRect();
  const inset = parseFloat(getComputedStyle(siteHeader).getPropertyValue('--sticky-header-inset'));
  const sticky = top <= inset;
  if (sticky === siteHeader.classList.contains('is-sticky')) return;

  const startWidth = siteHeader.getBoundingClientRect().width;
  headerWidthAnimation?.cancel();
  siteHeader.classList.toggle('is-sticky', sticky);

  if (reducedMotion.matches || typeof siteHeader.animate !== 'function') return;
  const endWidth = siteHeader.getBoundingClientRect().width;
  headerWidthAnimation = siteHeader.animate(
    [{ width: `${startWidth}px` }, { width: `${endWidth}px` }],
    { duration: 280, easing: 'cubic-bezier(.2, .65, .3, 1)' }
  );
}

function scheduleStickyHeader() {
  if (!headerScrollFrame) headerScrollFrame = requestAnimationFrame(updateStickyHeader);
}

function setMenu(open) {
  const mobile = mobileLayout.matches;
  menuButton.hidden = !mobile;
  menuButton.setAttribute('aria-expanded', String(mobile && open));
  nav.hidden = mobile && !open;
}

function closeGroups(except) {
  navGroups.forEach(group => {
    if (group !== except) group.open = false;
  });
}

setMenu(false);
updateStickyHeader();
window.addEventListener('scroll', scheduleStickyHeader, { passive: true });
window.addEventListener('resize', () => {
  headerWidthAnimation?.cancel();
  scheduleStickyHeader();
});
reducedMotion.addEventListener('change', event => {
  if (event.matches) headerWidthAnimation?.cancel();
});
mobileLayout.addEventListener('change', () => {
  const focusedHeader = siteHeader.contains(document.activeElement);
  const focusedMobileNav = nav.contains(document.activeElement);
  const focusedButton = document.activeElement === menuButton;
  closeGroups();
  setMenu(false);
  if (mobileLayout.matches && focusedHeader && !document.activeElement.getClientRects().length) menuButton.focus();
  if (!mobileLayout.matches && (focusedButton || focusedMobileNav)) nav.querySelector('summary').focus();
});

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  if (isOpen) closeGroups();
  setMenu(!isOpen);
});

siteHeader.addEventListener('click', event => {
  const summary = event.target.closest('.nav-group > summary');
  if (summary) closeGroups(summary.parentElement);

  const link = event.target.closest('a');
  if (!link) return;
  closeGroups();
  if (mobileLayout.matches) setMenu(false);

  // Move focus to the destination after closing a mobile or dropdown menu.
  if (link.hash && link.getAttribute('href').startsWith('#')) {
    const target = document.getElementById(link.hash.slice(1));
    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  }
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const openGroup = navGroups.find(group => group.open);
  if (openGroup && nav.contains(document.activeElement)) {
    openGroup.open = false;
    openGroup.querySelector('summary').focus();
  } else if (menuButton.getAttribute('aria-expanded') === 'true') {
    closeGroups();
    setMenu(false);
    menuButton.focus();
  }
});

document.addEventListener('click', event => {
  if (!siteHeader.contains(event.target)) {
    const focusedMenu = nav.contains(document.activeElement);
    closeGroups();
    if (mobileLayout.matches && !nav.hidden) {
      setMenu(false);
      if (focusedMenu) menuButton.focus({ preventScroll: true });
    }
  }
});

const heroVideo = document.querySelector('.hero-video');
const videoToggle = document.querySelector('.hero-video-toggle');
let heroVideoVisible = !('IntersectionObserver' in window);
let heroVideoPaused = false;

function updateVideoToggle() {
  const playing = !heroVideo.paused;
  videoToggle.toggleAttribute('data-playing', playing);
  videoToggle.setAttribute('aria-label', playing ? 'Pause background video' : 'Play background video');
}

function updateHeroVideo() {
  videoToggle.hidden = reducedMotion.matches || Boolean(heroVideo.error);
  if (!videoToggle.hidden && heroVideoVisible && !heroVideoPaused && !document.hidden) {
    heroVideo.play().catch(updateVideoToggle);
  } else {
    heroVideo.pause();
  }
}

videoToggle.addEventListener('click', () => {
  heroVideoPaused = !heroVideo.paused;
  updateHeroVideo();
});
heroVideo.addEventListener('play', updateVideoToggle);
heroVideo.addEventListener('pause', updateVideoToggle);
heroVideo.addEventListener('error', updateHeroVideo);
document.addEventListener('visibilitychange', updateHeroVideo);
reducedMotion.addEventListener('change', updateHeroVideo);
if ('IntersectionObserver' in window) {
  const videoVisibilityThreshold = .15;
  const heroVideoObserver = new IntersectionObserver(([entry]) => {
    heroVideoVisible = entry.intersectionRatio >= videoVisibilityThreshold;
    updateHeroVideo();
  }, { threshold: videoVisibilityThreshold });
  heroVideoObserver.observe(heroVideo);
}
updateHeroVideo();

const pestField = document.querySelector('#pest');
let suggestedPest = '';
pestField.addEventListener('change', () => { suggestedPest = ''; });
document.addEventListener('click', event => {
  const link = event.target.closest('a[data-pest][href="#contact"]');
  if (!link || (pestField.value && pestField.value !== suggestedPest)) return;

  const option = [...pestField.options].find(item => item.value === link.dataset.pest);
  if (option) {
    pestField.value = option.value;
    suggestedPest = option.value;
  }
});

const requiredTextFields = document.querySelectorAll('.contact-form input[required]:not([type])');
requiredTextFields.forEach(field => {
  field.addEventListener('input', () => {
    const whitespaceOnly = field.value.length > 0 && field.value.trim() === '';
    field.setCustomValidity(whitespaceOnly ? 'Please enter a value.' : '');
  });
});

const phone = document.querySelector('#phone');
phone.addEventListener('input', () => {
  const digits = phone.value.replace(/\D/g, '');
  phone.setCustomValidity(phone.value && digits.length < 7 ? 'Enter a phone number with at least seven digits.' : '');
});

const inspectionDate = document.querySelector('#inspection-date');
const businessDate = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/New_York',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
});

function updateInspectionDateMinimum() {
  const parts = Object.fromEntries(businessDate.formatToParts(new Date()).map(({ type, value }) => [type, value]));
  inspectionDate.min = parts.year + '-' + parts.month + '-' + parts.day;
}

updateInspectionDateMinimum();
window.addEventListener('pageshow', updateInspectionDateMinimum);
inspectionDate.addEventListener('focus', updateInspectionDateMinimum);
inspectionDate.addEventListener('input', updateInspectionDateMinimum);
inspectionDate.form.addEventListener('submit', event => {
  updateInspectionDateMinimum();
  if (!inspectionDate.reportValidity()) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
}, { capture: true });

// Netlify removes data-netlify when it successfully detects the static form.
document.querySelectorAll('form[data-netlify]').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const status = form.querySelector('.form-status');
    status.hidden = false;
    status.textContent = form.name === 'service-request'
      ? 'Your request was not sent. Please call (781) 333-1998 or use the official contact page linked above. Online requests through this form are currently unavailable.'
      : 'Newsletter signup is currently unavailable.';
  });
});

const revealTargets = document.querySelectorAll('[data-reveal]');

if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const target = entry.target;
      revealObserver.unobserve(target);
      if (target.contains(document.activeElement)) continue;

      target.classList.add('reveal-in');
    }
  }, { rootMargin: '0px 0px 12px' });

  revealTargets.forEach(target => revealObserver.observe(target));

  // A keyboard user can interact with a card immediately, even mid-reveal.
  document.addEventListener('focusin', event => {
    const target = event.target.closest('[data-reveal]');
    if (!target) return;
    revealObserver.unobserve(target);
    target.classList.remove('reveal-in');
  });

  reducedMotion.addEventListener('change', event => {
    if (!event.matches) return;
    revealObserver.disconnect();
    revealTargets.forEach(target => target.classList.remove('reveal-in'));
  });
}
