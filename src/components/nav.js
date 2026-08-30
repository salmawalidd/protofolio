export function initNav() {
  const nav = document.getElementById('topnav');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const logoHome = document.getElementById('logoHome');
  const navAnchors = document.querySelectorAll('.nl');

  // background/border once the page is scrolled
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // mobile menu open/close
  const closeMenu = () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  };
  const toggleMenu = () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  };
  hamburger.addEventListener('click', toggleMenu);

  // smooth scroll for every nav link + close mobile menu after clicking
  navAnchors.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.dataset.target;
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.pushState(null, '', `#${targetId}`);
      }
      closeMenu();
    });
  });

  // logo always returns to Home
  logoHome.addEventListener('click', () => {
    document.getElementById('home').scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.pushState(null, '', '#home');
    closeMenu();
  });

  // close mobile menu on Escape, and if the user resizes past the breakpoint
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) closeMenu();
  });

  // active nav item follows scroll position
  const sections = document.querySelectorAll('main section[id]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navAnchors.forEach((a) => a.classList.remove('active'));
          const active = document.querySelector(`.nl[data-target="${entry.target.id}"]`);
          if (active) active.classList.add('active');
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  sections.forEach((s) => observer.observe(s));

  return { closeMenu };
}

/** Generic smooth-scroll helper for any element with data-scroll="sectionId" */
export function initScrollButtons() {
  document.querySelectorAll('[data-scroll]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(el.dataset.scroll);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}
