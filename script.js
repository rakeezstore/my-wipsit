/* ================= WORKS SLIDER ================= */
const cards = Array.from(document.querySelectorAll('.work-card'));
let current = 0;
let autoSlide;

function updateSlider() {
  if (!cards.length) return;

  cards.forEach(card => {
    card.classList.remove('active', 'prev', 'next');
  });

  const prev = (current - 1 + cards.length) % cards.length;
  const next = (current + 1) % cards.length;

  cards[prev].classList.add('prev');
  cards[current].classList.add('active');
  cards[next].classList.add('next');
}

function slide(dir = 1) {
  if (!cards.length) return;

  current = (current + dir + cards.length) % cards.length;
  updateSlider();
}

function startAutoSlide() {
  stopAutoSlide();
  autoSlide = setInterval(() => slide(1), 4200);
}

function stopAutoSlide() {
  clearInterval(autoSlide);
}

if (cards.length) {
  updateSlider();
  startAutoSlide();

  const worksSlider = document.querySelector('.works-slider');

  if (worksSlider) {
    worksSlider.addEventListener('mouseenter', stopAutoSlide);
    worksSlider.addEventListener('mouseleave', startAutoSlide);
  }
}

/* ================= SCROLL REVEAL ================= */
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

reveals.forEach(item => observer.observe(item));

/* ================= NAV ACTIVE ================= */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a');

function setActiveNav() {
  let active = '';

  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 150) {
      active = section.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');

    if (link.getAttribute('href') === `#${active}`) {
      link.classList.add('active');
    }
  });
}

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.forEach(item => item.classList.remove('clicked'));
    link.classList.add('clicked');

    setTimeout(() => {
      link.classList.remove('clicked');
    }, 450);
  });
});

window.addEventListener('scroll', setActiveNav);
window.addEventListener('load', setActiveNav);

/* ================= HEADER SCROLL ANIMATION ================= */
const header = document.getElementById('siteHeader');

function headerScrollEffect() {
  if (!header) return;

  if (window.scrollY > 40) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', headerScrollEffect);
window.addEventListener('load', headerScrollEffect);