// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu
const navLinks = document.getElementById('navLinks');
document.getElementById('menuBtn').addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// Dark / Light mode (saved)
const toggle = document.getElementById('themeToggle');
function setTheme(t){
  document.documentElement.dataset.theme = t;
  toggle.textContent = t === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('theme', t);
}
setTheme(localStorage.getItem('theme') || 'light');
toggle.addEventListener('click', () =>
  setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

// Scroll reveal + skill bars + counters
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('visible');
    e.target.querySelectorAll('.bar i').forEach(b => b.style.width = b.dataset.w + '%');
    e.target.querySelectorAll('.count').forEach(runCounter);
    if (e.target.classList.contains('count')) runCounter(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal, .skills').forEach(el => observer.observe(el));

function runCounter(el){
  if (el.dataset.done) return; el.dataset.done = 1;
  const target = +el.dataset.target; let n = 0;
  const timer = setInterval(() => {
    n += Math.ceil(target / 40);
    if (n >= target) { el.textContent = target; clearInterval(timer); }
    else el.textContent = n;
  }, 30);
}

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = 'home';
  sections.forEach(s => { if (scrollY >= s.offsetTop - 160) current = s.id; });
  document.querySelectorAll('.nav-links a').forEach(a =>
    a.classList.toggle('active', a.getAttribute('href') === '#' + current));
  document.getElementById('topBtn').classList.toggle('show', scrollY > 500);
}, { passive: true });
document.getElementById('topBtn').addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

// Project filters
document.querySelectorAll('.filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.filter.active')?.classList.remove('active');
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.project').forEach(p =>
      p.classList.toggle('hide', f !== 'all' && p.dataset.cat !== f));
  });
});

// Testimonials carousel
const testimonials = [
  { text: '“Alex rebuilt our website and enquiries doubled within a month. Professional, fast and great communication.”', name: 'Sarah Mitchell', role: 'Owner, Nova Studio · ★★★★★' },
  { text: '“Delivered our online store early and sales grew 3×. Clean design, zero headaches, highly recommended.”', name: 'James Lee', role: 'Founder, Luna Fashion · ★★★★★' },
  { text: '“Rare mix of design taste and engineering skill. Our app UI is now praised by every user we demo to.”', name: 'Priya Sharma', role: 'PM, PulseFit · ★★★★★' },
];
let ti = 0;
const tText = document.getElementById('testiText'), tName = document.getElementById('testiName'), tRole = document.getElementById('testiRole');
function showT(i){
  ti = (i + testimonials.length) % testimonials.length;
  tText.textContent = testimonials[ti].text;
  tName.textContent = testimonials[ti].name;
  tRole.textContent = testimonials[ti].role;
}
document.getElementById('nextT').addEventListener('click', () => showT(ti + 1));
document.getElementById('prevT').addEventListener('click', () => showT(ti - 1));
setInterval(() => showT(ti + 1), 6000);

// Contact form (frontend demo — connect to Formspree / backend to receive emails)
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, msg = document.getElementById('formMsg');
  if (!f.name.value.trim() || !/^\S+@\S+\.\S+$/.test(f.email.value) || !f.message.value.trim()) {
    msg.textContent = 'Please fill name, a valid email and your project details.';
    msg.className = 'err'; return;
  }
  msg.textContent = `Thanks ${f.name.value.trim()}! Your message is ready — connect this form to Formspree/backend to receive it by email.`;
  msg.className = 'ok'; f.reset();
});
