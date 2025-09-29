document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll for hero buttons
  document.querySelectorAll('[data-scroll]')?.forEach(btn => {
    btn.addEventListener('click', e => {
      const target = document.querySelector(btn.getAttribute('data-scroll'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // If user lands on non-home page with #about or #contact, redirect to home anchor
  const hash = window.location.hash;
  const isHome = /\/KwalityWallss\/(index\.php)?$/.test(window.location.pathname);
  if ((hash === '#about' || hash === '#contact') && !isHome) {
    window.location.replace('/KwalityWallss/index.php' + hash);
  }

  // Reveal-on-scroll animations: add .animate to .fade-in when visible
  const fadeEls = Array.from(document.querySelectorAll('.fade-in'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    fadeEls.forEach(el => io.observe(el));
  } else {
    // Fallback: animate all immediately
    fadeEls.forEach(el => el.classList.add('animate'));
  }
});
