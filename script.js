// Mobile nav
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle?.addEventListener('click', () => navLinks.classList.toggle('show'));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Contact modal
const contactModal = document.getElementById('contactModal');
const openers = [document.getElementById('openContact'), document.getElementById('openContact2'), document.getElementById('openContact3')].filter(Boolean);
const closeBtn = document.getElementById('closeContact');

openers.forEach(btn => btn.addEventListener('click', (e) => {
  e.preventDefault();
  contactModal.hidden = false;
}));
closeBtn.addEventListener('click', () => contactModal.hidden = true);
contactModal.addEventListener('click', (e) => {
  if (e.target === contactModal) contactModal.hidden = true;
});

// Simple form validate (demo only)
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  if (!form.name.value.trim() || !form.email.value.trim() || !form.message.value.trim()) {
    alert('Please fill in Name, Email, and Message.');
    return;
  }
  alert('Thanks, your message has been captured locally (demo).');
  form.reset();
  contactModal.hidden = true;
});

// Slideshow
const slides = Array.from(document.querySelectorAll('.slide'));
const dotsContainer = document.getElementById('dots');
let index = 0;

// Build dots
slides.forEach((_, i) => {
  const b = document.createElement('button');
  b.setAttribute('aria-label', `Go to slide ${i+1}`);
  b.addEventListener('click', () => goTo(i));
  dotsContainer.appendChild(b);
});
const dots = Array.from(dotsContainer.children);

function render(){
  slides.forEach((s,i)=> s.classList.toggle('active', i===index));
  dots.forEach((d,i)=> d.classList.toggle('active', i===index));
}
function goTo(i){
  index = (i+slides.length) % slides.length;
  render();
}
document.getElementById('prev').addEventListener('click', ()=> goTo(index-1));
document.getElementById('next').addEventListener('click', ()=> goTo(index+1));

render();
setInterval(()=> goTo(index+1), 5000); // auto-advance every 5s

// PERSONALIZE: GitHub profile (already set in HTML too)
const GH = 'JagdeepSaran';
const ghEl = document.getElementById('githubLink');
if (ghEl){
  ghEl.href = `https://github.com/${GH}`;
  ghEl.textContent = `github.com/${GH}`;
}