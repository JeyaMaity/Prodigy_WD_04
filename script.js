// Smooth Scroll for nav links
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const id = link.getAttribute('href').slice(1);
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
    // Highlight active link
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

// Scroll-triggered fade-in animations
const faders = document.querySelectorAll('.fade-in');

const options = {
  threshold: 0.2,
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.style.animationPlayState = 'running';
    appearOnScroll.unobserve(entry.target);
  });
}, options);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});

// Contact form validation and submission
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  if(!name) {
    alert('Please enter your name.');
    return;
  }
  if(!email || !validateEmail(email)) {
    alert('Please enter a valid email address.');
    return;
  }
  if(!message) {
    alert('Please enter your message.');
    return;
  }

  alert('Thank you for contacting me. I will get back to you shortly!');
  contactForm.reset();
});

function validateEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}
