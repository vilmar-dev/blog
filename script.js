
// Mobile navigation
const menuToggle = document.querySelector('#menuToggle');
const nav = document.querySelector('#nav');
const navLinks = [...document.querySelectorAll('.nav-link')];

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');

  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute(
    'aria-label',
    isOpen ? 'Close navigation' : 'Open navigation'
  );
});

// Close mobile menu after clicking a link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Scroll progress bar
const progressBar = document.querySelector('#progressBar');

function updateProgress() {
  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = scrollable > 0
    ? (window.scrollY / scrollable) * 100
    : 0;

  progressBar.style.width = `${progress}%`;
}

window.addEventListener('scroll', updateProgress, {
  passive: true
});

updateProgress();

// Scroll reveal animations
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach(element => {
  revealObserver.observe(element);
});

// Active navigation highlighting
const sections = [
  ...document.querySelectorAll(
    '#home, #journey, #about, #contact'
  )
];

const sectionObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${entry.target.id}`
          );
        });
      }
    });
  },
  {
    rootMargin: '-35% 0px -55% 0px'
  }
);

sections.forEach(section => {
  sectionObserver.observe(section);
});

// Automatically display current year in footer
document.querySelector('#yearNow').textContent =
  new Date().getFullYear();
