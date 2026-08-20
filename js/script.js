// Mobile menu toggle + small UI helpers
document.addEventListener('DOMContentLoaded', function(){
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('site-nav');
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  toggle && toggle.addEventListener('click', function(){
    if(getComputedStyle(nav).display === 'none'){
      nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
      nav.style.position = 'absolute';
      nav.style.right = '1rem';
      nav.style.top = '64px';
      nav.style.background = 'rgba(6,10,20,0.9)';
      nav.style.padding = '1rem';
      nav.style.borderRadius = '8px';
    } else {
      nav.style.display = 'none';
    }
  });

  // Smooth-scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.length > 1){
        e.preventDefault();
        const el = document.querySelector(href);
        if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });

  // Example contact form handler (no backend) – replace with real endpoint
  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      // Basic client-side validation passed
      alert('Thanks — message captured locally. Replace this with a real form handler or backend.');
      form.reset();
    });
  }
});
