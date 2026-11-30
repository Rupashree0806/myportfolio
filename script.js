const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');

if (menuButton && nav) {
  const closeMenu = () => {
    menuButton.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  };

  menuButton.addEventListener('click', () => {
    const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isExpanded));
    nav.classList.toggle('is-open', !isExpanded);
  });

  nav.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuButton.focus();
    }
  });
}

if (nav && 'IntersectionObserver' in window) {
  const sections = Array.from(document.querySelectorAll('main section[id]'))
    .filter((section) => nav.querySelector(`a[href="#${section.id}"]`));

  const sectionObserver = new IntersectionObserver((entries) => {
    const activeSection = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => {
        const activationLine = window.innerHeight * 0.18;
        return Math.abs(a.boundingClientRect.top - activationLine)
          - Math.abs(b.boundingClientRect.top - activationLine);
      })[0];

    if (!activeSection) return;

    nav.querySelectorAll('a[aria-current="location"]').forEach((link) => {
      link.removeAttribute('aria-current');
    });

    const activeLink = nav.querySelector(`a[href="#${activeSection.target.id}"]`);
    if (activeLink) activeLink.setAttribute('aria-current', 'location');
  }, { rootMargin: '-18% 0px -65% 0px' });

  sections.forEach((section) => sectionObserver.observe(section));
}

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());
