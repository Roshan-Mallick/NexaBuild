// Mobile menu toggle
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  const btn = document.querySelector('.hamburger');
  menu.classList.toggle('open');
  btn.textContent = menu.classList.contains('open') ? '✕' : '☰';
}

function closeMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
  document.querySelector('.hamburger').textContent = '☰';
}

// FAQ accordion
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const answer = item.querySelector('.faq-a');
  const icon = btn.querySelector('.faq-icon');
  const isOpen = answer.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-a').forEach(a => a.classList.remove('open'));
  document.querySelectorAll('.faq-icon').forEach(i => i.classList.remove('open'));

  // Open clicked if it was closed
  if (!isOpen) {
    answer.classList.add('open');
    icon.classList.add('open');
  }
}

// Scroll fade-in using IntersectionObserver
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Sticky nav background on scroll
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  nav.style.background = window.scrollY > 20
    ? 'rgba(29,29,31,0.95)'
    : 'rgba(29,29,31,0.8)';
});


// Scroll reveal
const io = new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}})
},{threshold:.12});
document.querySelectorAll('.fade-in').forEach(el=>io.observe(el));

// Apply hero animations
document.querySelectorAll('.hero-animate').forEach(el=>{
  el.style.animation='fadeUp .65s ease forwards';
});
document.querySelectorAll('.hero-animate-delay').forEach(el=>{
  el.style.animation='fadeUp .75s ease .2s both';
});

// FAQ
function toggleFaq(btn){
  const icon=btn.querySelector('.faq-icon');
  const ans=btn.nextElementSibling;
  const open=ans.classList.contains('open');
  document.querySelectorAll('.faq-a.open').forEach(a=>{a.classList.remove('open');a.previousElementSibling.querySelector('.faq-icon').classList.remove('open')});
  if(!open){ans.classList.add('open');icon.classList.add('open')}
}

// Services switcher
const svcData=[
  {icon:'⌨️',title:'Frontend Development',desc:'We craft pixel-perfect, performant interfaces using React and Next.js. Every component is accessible, responsive, and built to scale.',feats:['React / Next.js / Vue.js','Pixel-perfect from Figma or XD','WCAG 2.1 AA accessibility','Mobile-first responsive design']},
  {icon:'🗄️',title:'Full Stack Development',desc:'End-to-end solutions with robust Node.js backends, RESTful APIs, database architecture and deployment pipelines built for scale.',feats:['Node.js / Express / NestJS','REST & GraphQL APIs','PostgreSQL / MongoDB / Redis','CI/CD deployment pipelines']},
  {icon:'🎨',title:'UI/UX Design',desc:'User-centred design backed by UX research and conversion principles. We design experiences that feel intuitive and look exceptional.',feats:['User research & personas','Figma wireframes & prototypes','Conversion rate optimisation','Design systems & component libraries']},
  {icon:'⚡',title:'API Integration',desc:'Seamless connections to payment gateways, CRMs, booking systems and custom APIs. We\'ve integrated 50+ third-party services.',feats:['Stripe / PayPal / Razorpay','HubSpot / Salesforce CRM','Custom REST & GraphQL APIs','Webhooks & real-time events']},
  {icon:'📈',title:'Performance Optimization',desc:'Core Web Vitals above 90, sub-2s load times, and lazy-loading patterns that keep your site fast as it grows.',feats:['Lighthouse score 90+','Image & asset optimisation','Server-side rendering (SSR/SSG)','CDN & caching strategy']},
  {icon:'🛡️',title:'Maintenance & Support',desc:'Ongoing security monitoring, dependency updates, and feature additions. We\'re your long-term technical partner, not just a vendor.',feats:['Monthly security patches','24h response SLA (Pro+)','Feature additions & A/B tests','Uptime monitoring & alerts']}
];
function selectSvc(i){
  document.querySelectorAll('.svc-row').forEach((r,j)=>r.classList.toggle('active',j===i));
  const d=svcData[i];
  document.getElementById('svcIcon').textContent=d.icon;
  document.getElementById('svcTitle').textContent=d.title;
  document.getElementById('svcDesc').textContent=d.desc;
  document.getElementById('svcFeats').innerHTML=d.feats.map(f=>`<div class="svc-feat"><div class="svc-feat-check">✓</div>${f}</div>`).join('');
}