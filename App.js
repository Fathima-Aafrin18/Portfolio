/* ==================================================================
   Fathima Aafrin R H — Portfolio
   ================================================================== */

document.getElementById('year').textContent = new Date().getFullYear();

/* ---------------- THEME TOGGLE ---------------- */
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;
function applyTheme(t){
  root.setAttribute('data-theme', t);
  themeToggle.innerHTML = t === 'light' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
}
applyTheme(window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
themeToggle.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  applyTheme(next);
});

/* ---------------- NAVBAR SCROLL + ACTIVE LINK ---------------- */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');
const scrollProgress = document.getElementById('scrollProgress');
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  scrollTopBtn.classList.toggle('show', window.scrollY > 600);

  const h = document.documentElement;
  const pct = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  scrollProgress.style.width = pct + '%';

  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 140;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
}, { passive: true });

scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---------------- MOBILE MENU ---------------- */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  const open = mobileMenu.style.display === 'flex';
  mobileMenu.style.display = open ? 'none' : 'flex';
});
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.style.display = 'none'));

/* ---------------- CUSTOM CURSOR ---------------- */
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;
window.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursorDot.style.left = mx + 'px'; cursorDot.style.top = my + 'px';
});
(function loop(){
  rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
  cursorRing.style.left = rx + 'px'; cursorRing.style.top = ry + 'px';
  requestAnimationFrame(loop);
})();
document.querySelectorAll('a, button, .glass, input, textarea').forEach(el => {
  el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
  el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
});

/* ---------------- RESUME BUTTONS ---------------- */
[document.getElementById('heroResumeBtn'), document.getElementById('navResumeBtn')].forEach(btn=>{
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    alert('Add your resume PDF to this folder (e.g. "resume.pdf") and update this button\'s href to point to it.');
  });
});

/* ---------------- TYPED.JS HERO ROLES ---------------- */
if (window.Typed) {
  new Typed('#typedRole', {
    strings: ['Full Stack Web Developer', 'Python & AI Enthusiast', 'IoT Explorer', 'MCA Graduate'],
    typeSpeed: 48, backSpeed: 28, backDelay: 1400, loop: true, showCursor: false
  });
}

/* ---------------- AOS INIT ---------------- */
if (window.AOS) AOS.init({ duration: 700, once: true, offset: 60, easing: 'ease-out-cubic' });

/* ---------------- PARTICLE / CONSTELLATION CANVAS ---------------- */
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
let cw, ch;

function resizeCanvas(){
  cw = canvas.width = canvas.offsetWidth;
  ch = canvas.height = canvas.offsetHeight;
  const count = Math.min(70, Math.floor((cw * ch) / 18000));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * cw, y: Math.random() * ch,
    vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
    r: Math.random() * 1.6 + 0.6
  }));
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

let mouseX = -9999, mouseY = -9999;
canvas.addEventListener('mousemove', e => {
  const rect = canvas.getBoundingClientRect();
  mouseX = e.clientX - rect.left; mouseY = e.clientY - rect.top;
});
canvas.addEventListener('mouseleave', () => { mouseX = -9999; mouseY = -9999; });

function drawParticles(){
  ctx.clearRect(0, 0, cw, ch);
  const isLight = root.getAttribute('data-theme') === 'light';
  const lineColor = isLight ? '20,25,45,' : '150,180,255,';
  const dotColor = isLight ? 'rgba(90,110,200,0.55)' : 'rgba(180,200,255,0.7)';

  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > cw) p.vx *= -1;
    if (p.y < 0 || p.y > ch) p.vy *= -1;
  });

  for (let i = 0; i < particles.length; i++){
    for (let j = i + 1; j < particles.length; j++){
      const a = particles[i], b = particles[j];
      const dx = a.x - b.x, dy = a.y - b.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 130){
        ctx.strokeStyle = `rgba(${lineColor}${(1 - dist / 130) * 0.35})`;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    }
    const dxm = particles[i].x - mouseX, dym = particles[i].y - mouseY;
    const distm = Math.sqrt(dxm * dxm + dym * dym);
    if (distm < 160){
      ctx.strokeStyle = `rgba(34,211,238,${(1 - distm / 160) * 0.5})`;
      ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(mouseX, mouseY); ctx.stroke();
    }
  }
  particles.forEach(p => {
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = dotColor; ctx.fill();
  });
  requestAnimationFrame(drawParticles);
}
drawParticles();

/* ---------------- SKILLS DATA ---------------- */
const skillCategories = [
  { title: 'Languages', icon: 'fa-solid fa-code', items: [
      ['Python', 88], ['JavaScript', 80], ['Core Java', 75], ['VB.NET', 60]
  ]},
  { title: 'Web Technologies', icon: 'fa-solid fa-globe', items: [
      ['HTML5 / CSS3', 92], ['Bootstrap', 82], ['React', 78], ['React Native', 65]
  ]},
  { title: 'AI & Machine Learning', icon: 'fa-solid fa-brain', items: [
      ['Machine Learning', 75], ['NLP', 70], ['Scikit-learn', 76], ['TF-IDF', 72]
  ]},
  { title: 'IoT', icon: 'fa-solid fa-microchip', items: [
      ['Arduino / ESP32', 74], ['Raspberry Pi', 70], ['Sensor Integration', 72]
  ]},
  { title: 'Databases', icon: 'fa-solid fa-database', items: [
      ['MySQL', 80], ['MongoDB', 72]
  ]},
  { title: 'Tools & Cloud', icon: 'fa-solid fa-toolbox', items: [
      ['Git / GitHub', 85], ['Linux / Shell', 70], ['UiPath', 68], ['AWS / GCP Fundamentals', 62]
  ]},
];

const skillsGrid = document.getElementById('skillsGrid');
skillCategories.forEach(cat => {
  const card = document.createElement('div');
  card.className = 'skill-card glass';
  card.setAttribute('data-aos', 'fade-up');
  card.innerHTML = `
    <div class="skill-card-head"><i class="${cat.icon}"></i><h3>${cat.title}</h3></div>
    ${cat.items.map(([name, pct]) => `
      <div class="skill-row">
        <div class="skill-row-top"><span>${name}</span><span>${pct}%</span></div>
        <div class="skill-bar"><div class="skill-fill" data-pct="${pct}"></div></div>
      </div>`).join('')}
  `;
  skillsGrid.appendChild(card);
});

/* animate skill bars when visible */
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.style.width = entry.target.getAttribute('data-pct') + '%';
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll('.skill-fill').forEach(el => skillObserver.observe(el));

/* ---------------- PROJECTS DATA ---------------- */
const projects = [
  {
    icon: 'fa-solid fa-newspaper',
    title: 'Fake News Detection System',
    desc: 'A machine‑learning web app that classifies news articles as fake or genuine using NLP and TF‑IDF feature extraction, built on Flask with user authentication and SQLite.',
    tech: ['Python', 'Flask', 'Scikit‑learn', 'NLP', 'SQLite'],
    github: 'https://github.com/Fathima-Aafrin18', demo: '#'
  },
  {
    icon: 'fa-solid fa-robot',
    title: 'Bulk Messaging Automation',
    desc: 'An automation workflow built during a UiPath hackathon to streamline bulk messaging tasks, cutting manual effort through rule‑based process automation.',
    tech: ['UiPath', 'RPA', 'Workflow Design'],
    github: 'https://github.com/Fathima-Aafrin18', demo: '#'
  },
  {
    icon: 'fa-solid fa-layer-group',
    title: 'This Portfolio Website',
    desc: 'A responsive, animated personal portfolio built from scratch with a glassmorphic dark theme, scroll‑triggered animations, and a custom particle‑network hero.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/Fathima-Aafrin18', demo: '#'
  }
];

const projectGrid = document.getElementById('projectGrid');
projects.forEach((p, i) => {
  const card = document.createElement('div');
  card.className = 'project-card glass';
  card.setAttribute('data-aos', 'fade-up');
  card.setAttribute('data-aos-delay', i * 90);
  card.innerHTML = `
    <div class="project-thumb"><i class="${p.icon}"></i></div>
    <div class="project-body">
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="tag-row">${p.tech.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      <div class="project-links">
        <a href="${p.github}" target="_blank"><i class="fa-brands fa-github"></i> Code</a>
        <a href="${p.demo}" target="_blank"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>
      </div>
    </div>`;
  projectGrid.appendChild(card);
});

/* ---------------- CERTIFICATIONS DATA ---------------- */
const certs = [
  ['Google Cloud Fundamentals', 'Google Cloud', 'fa-brands fa-google'],
  ['Git & GitHub', 'GitHub', 'fa-brands fa-github'],
  ['IBM Enterprise Design Thinking Practitioner', 'IBM', 'fa-solid fa-lightbulb'],
  ['Python Essentials', 'GUVI', 'fa-brands fa-python'],
  ['ServiceNow Flow Designer & UI Builder', 'ServiceNow', 'fa-solid fa-gears'],
  ['Sense‑to‑Cloud: Rapid IoT with Pi & AWS', 'AWS', 'fa-solid fa-cloud'],
];
const certGrid = document.getElementById('certGrid');
certs.forEach(([title, org, icon], i) => {
  const card = document.createElement('div');
  card.className = 'cert-card glass';
  card.setAttribute('data-aos', 'fade-up');
  card.setAttribute('data-aos-delay', i * 60);
  card.innerHTML = `
    <div class="cert-icon"><i class="${icon}"></i></div>
    <div><h4>${title}</h4><span>${org}</span></div>`;
  certGrid.appendChild(card);
});

/* ---------------- SERVICES DATA ---------------- */
const services = [
  ['fa-solid fa-layer-group', 'Full Stack Web Development', 'End‑to‑end web apps — from responsive UI to database‑backed APIs.'],
  ['fa-solid fa-display', 'Frontend Development', 'Clean, responsive interfaces built with HTML, CSS, Bootstrap and React.'],
  ['fa-solid fa-server', 'Backend Development', 'REST APIs and server logic with Python (Flask) and Java.'],
  ['fa-solid fa-brain', 'Applied Machine Learning', 'NLP and classification models — from data prep to a deployed web app.'],
  ['fa-solid fa-microchip', 'IoT Prototyping', 'Sensor‑driven prototypes with Arduino, ESP32 and Raspberry Pi.'],
  ['fa-solid fa-robot', 'Process Automation', 'RPA workflows with UiPath to remove repetitive manual work.'],
];
const servicesGrid = document.getElementById('servicesGrid');
services.forEach(([icon, title, desc], i) => {
  const card = document.createElement('div');
  card.className = 'service-card glass';
  card.setAttribute('data-aos', 'fade-up');
  card.setAttribute('data-aos-delay', i * 60);
  card.innerHTML = `<div class="service-icon"><i class="${icon}"></i></div><h3>${title}</h3><p>${desc}</p>`;
  servicesGrid.appendChild(card);
});

/* ---------------- ANIMATED COUNTERS ---------------- */
const counters = document.querySelectorAll('.stat-num');
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.getAttribute('data-count'), 10);
    let cur = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const tick = () => {
      cur += step;
      if (cur >= target){ el.textContent = target; return; }
      el.textContent = cur;
      requestAnimationFrame(tick);
    };
    tick();
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

/* ---------------- CONTACT FORM (demo only) ---------------- */
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const note = document.getElementById('formNote');
  note.textContent = 'Thanks! This demo form doesn\'t send data yet — wire it up to EmailJS or your own backend.';
  note.style.color = 'var(--cyan)';
  e.target.reset();
});