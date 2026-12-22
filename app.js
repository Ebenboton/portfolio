const root = document.documentElement;
const themeButton = document.getElementById('themeToggle');
const menuButton = document.getElementById('menuToggle');
const navigation = document.getElementById('navLinks');

const themeIcons = {
  dark: '<svg class="fi" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/></svg>',
  light: '<svg class="fi" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/></svg>',
};

function updateThemeButton() {
  themeButton.innerHTML = themeIcons[root.dataset.theme] || themeIcons.light;
}

themeButton.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  updateThemeButton();

  try {
    localStorage.setItem('theme', root.dataset.theme);
  } catch {
    // The theme still works for this page view when storage is unavailable.
  }
});

updateThemeButton();

function setMenuOpen(isOpen) {
  navigation.classList.toggle('open', isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
}

menuButton.addEventListener('click', () => {
  setMenuOpen(!navigation.classList.contains('open'));
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenuOpen(false);
});

const sections = [...document.querySelectorAll('main section[id]')];
const navigationLinks = [...navigation.querySelectorAll('a')];

function updateActiveSection() {
  let activeSection = 'accueil';

  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= 140) {
      activeSection = section.id;
    }
  });

  navigationLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${activeSection}`;
    link.classList.toggle('active', isActive);
    if (isActive) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', updateActiveSection, { passive: true });
window.addEventListener('resize', updateActiveSection);
updateActiveSection();

const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  document.getElementById('formStatus').textContent =
    'La maquette est prête. Le formulaire sera connecté au serveur lors du développement.';
});

const shareStatus = document.getElementById('shareStatus');

document.getElementById('shareButton').addEventListener('click', async () => {
  try {
    if (navigator.share) {
      await navigator.share({
        title: document.title,
        text: 'Découvrez mon portfolio professionnel.',
        url: location.href,
      });
    } else {
      await navigator.clipboard.writeText(location.href);
      shareStatus.textContent = 'Lien copié.';
    }
  } catch {
    shareStatus.textContent = 'Partage annulé.';
  }
});

document.getElementById('copyButton').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    shareStatus.textContent = 'Lien copié.';
  } catch {
    shareStatus.textContent = 'Copie non disponible dans ce navigateur.';
  }
});

const revealTargets = document.querySelectorAll(
  '.section-head, .about-grid, .skill-card, .experience-card, .project-card, .contact-panel',
);
revealTargets.forEach((element) => element.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add('is-visible'));
}

const socialLinks = {
  github: '',
  linkedin: '',
};

document.querySelectorAll('[data-social]').forEach((link) => {
  const url = socialLinks[link.dataset.social];

  if (url) {
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  } else {
    link.addEventListener('click', (event) => event.preventDefault());
  }
});

