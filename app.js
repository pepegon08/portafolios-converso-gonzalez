const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const navLinks = [...document.querySelectorAll('a[href^="#"]')];
for (const link of navLinks) {
  link.addEventListener('click', (event) => {
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', `#${id}`);
    document.querySelector('.mobile-nav')?.classList.remove('visible');
    document.querySelector('.menu-button')?.setAttribute('aria-expanded','false');
  });
}
const menu = document.querySelector('.menu-button');
if (menu) menu.addEventListener('click', () => {
  const nav = document.querySelector('.mobile-nav');
  const opened = nav.classList.toggle('visible');
  menu.setAttribute('aria-expanded',String(opened));
});
if ('IntersectionObserver' in window && !prefersReduced) {
  const observer = new IntersectionObserver(entries => {
    for(const entry of entries) if(entry.isIntersecting){ entry.target.classList.add('revealed'); observer.unobserve(entry.target); }
  },{threshold:.08});
  document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
} else document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('revealed'));
const toTop = document.querySelector('.to-top');
if(toTop){
  window.addEventListener('scroll', () => toTop.classList.toggle('show',window.scrollY>1100),{passive:true});
  toTop.addEventListener('click',() => scrollTo({top:0,behavior:prefersReduced?'auto':'smooth'}));
}
