const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});document.querySelector('#form').addEventListener('submit',e=>{e.preventDefault();document.querySelector('#status').textContent='Message préparé. Aucun envoi effectué : le service de contact n’est pas encore connecté.'});

const heroVideo = document.querySelector('.hero-video');
if (heroVideo) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function updateHeroMotion() {
    if (reducedMotion.matches) { heroVideo.autoplay = false; heroVideo.pause(); }
    else { heroVideo.autoplay = true; heroVideo.play().catch(() => {}); }
  }
  updateHeroMotion();
  reducedMotion.addEventListener('change', updateHeroMotion);
}

// Dessin progressif au scroll et au survol, une seule fois par entrée initiale.
(() => {
  const icons = document.querySelectorAll('.benefits .value-art');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const draw = icon => {
    if (reduced.matches) return;
    icon.classList.remove('pending', 'drawing');
    void icon.getBoundingClientRect();
    icon.classList.add('drawing');
  };
  if ('IntersectionObserver' in window && !reduced.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { draw(entry.target); observer.unobserve(entry.target); } });
    }, {threshold: 0.35});
    icons.forEach(icon => { icon.classList.add('pending'); observer.observe(icon); });
  }
  icons.forEach(icon => icon.closest('article').addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') draw(icon); }));
})();
