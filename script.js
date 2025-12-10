// js/script.js
document.addEventListener('DOMContentLoaded', () => {
  // set year
  const y = document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();

  // NAV TOGGLE (mobile)
  const navToggle = document.getElementById('navToggle');
  const navList = document.querySelector('.nav-list');
  if(navToggle && navList){
    navToggle.addEventListener('click', () => {
      const open = navList.style.display === 'flex';
      navList.style.display = open ? '' : 'flex';
      navToggle.setAttribute('aria-expanded', String(!open));
    });
  }

  // THEME TOGGLE
  const themeBtn = document.getElementById('themeToggle');
  const root = document.documentElement;
  const saved = localStorage.getItem('linah-theme');
  if(saved === 'dark') root.setAttribute('data-theme','dark');
  if(themeBtn){
    themeBtn.addEventListener('click', () => {
      const nowDark = root.getAttribute('data-theme') === 'dark';
      if(nowDark){
        root.removeAttribute('data-theme');
        themeBtn.textContent = 'Dark';
        localStorage.setItem('linah-theme','light');
        themeBtn.setAttribute('aria-pressed','false');
      } else {
        root.setAttribute('data-theme','dark');
        themeBtn.textContent = 'Light';
        localStorage.setItem('linah-theme','dark');
        themeBtn.setAttribute('aria-pressed','true');
      }
    });
  }

  // SIMPLE CAROUSEL
  (function(){
    const carousel = document.getElementById('heroCarousel');
    if(!carousel) return;
    const slides = carousel.querySelectorAll('.slide');
    const nextBtn = carousel.querySelector('.carousel-next');
    const prevBtn = carousel.querySelector('.carousel-prev');
    let idx = 0;
    const show = (i) => {
      slides.forEach((s,si) => {
        s.classList.toggle('active', si === i);
        s.setAttribute('aria-hidden', si === i ? 'false' : 'true');
      });
    };
    show(idx);
    const next = () => { idx = (idx+1) % slides.length; show(idx); };
    const prev = () => { idx = (idx-1+slides.length) % slides.length; show(idx); };
    let autoplay = setInterval(next, 5000);
    function reset(){ clearInterval(autoplay); autoplay = setInterval(next, 6000); }
    if(nextBtn) nextBtn.addEventListener('click', ()=>{ next(); reset(); });
    if(prevBtn) prevBtn.addEventListener('click', ()=>{ prev(); reset(); });
  })();

  // FORM VALIDATION (contact)
  const form = document.getElementById('contactForm');
  if(form){
    const msg = document.createElement('div');
    msg.className = 'form-message';
    form.appendChild(msg);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#name')?.value.trim() || '';
      const email = form.querySelector('#email')?.value.trim() || '';
      const message = form.querySelector('#message')?.value.trim() || '';
      if(name.length < 2){ msg.textContent = 'Please enter your name (2+ characters)'; msg.style.color = 'crimson'; return; }
      if(!/^\S+@\S+\.\S+$/.test(email)){ msg.textContent = 'Please enter a valid email'; msg.style.color = 'crimson'; return; }
      if(message.length < 10){ msg.textContent = 'Message too short (10+ characters)'; msg.style.color = 'crimson'; return; }
      // simulate success
      msg.textContent = 'Sending…';
      msg.style.color = 'black';
      setTimeout(()=>{ msg.textContent = `Thanks ${name}! We'll reply to ${email} within 48 hours.`; msg.style.color = 'green'; form.reset(); }, 800);
    });
  }

  // IMAGE THUMB MODAL
  document.querySelectorAll('.card img, .thumb').forEach(img => {
    img.addEventListener('click', (e) => {
      const src = e.target.src;
      const modal = document.createElement('div');
      modal.style.cssText = 'position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.8);z-index:9999';
      modal.innerHTML = `<img src="${src}" alt="Preview" style="max-width:92%;max-height:86%;border-radius:12px"><button aria-label="Close" style="position:absolute;top:1rem;right:1rem;padding:.5rem 1rem;border-radius:8px;border:0;cursor:pointer">Close</button>`;
      document.body.appendChild(modal);
      modal.querySelector('button').addEventListener('click', ()=> modal.remove());
      modal.addEventListener('click', (ev)=> { if(ev.target === modal) modal.remove(); });
    });
  });

  // smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const t = document.querySelector(a.getAttribute('href'));
      if(t){ e.preventDefault(); t.scrollIntoView({behavior:'smooth'}); }
    });
  });

});