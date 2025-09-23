/* Your JS here. */
const $ = (sel, scope = document) => scope.querySelector(sel);
const $$ = (sel, scope = document) => [...scope.querySelectorAll(sel)];
const navbar = $('#navbar');
const navLinks = $$('.nav-link');
const sections = navLinks.map(a => $(a.getAttribute('href')));

// Navbar shrink on scroll
const onScrollResize = () => {
  if (window.scrollY > 10) navbar.classList.add('shrink');
  else navbar.classList.remove('shrink');
  document.body.style.paddingTop = `${navbar.getBoundingClientRect().height}px`;
};
window.addEventListener('scroll', onScrollResize);
onScrollResize();

// Position indicator
const setActive = () => {
  const navBottom = navbar.getBoundingClientRect().bottom + window.scrollY;
  let activeIndex = 0;
  sections.forEach((sec, i) => {
    const top = sec.offsetTop;
    const bottom = top + sec.offsetHeight;
    if (navBottom >= top && navBottom < bottom) activeIndex = i;
  })
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
    activeIndex = navLinks.length - 1;
  }
  navLinks.forEach((a, i) => a.classList.toggle('active', i === activeIndex));
};
window.addEventListener('scroll', setActive);
window.addEventListener('resize', setActive);
setActive();

// Carousel
const track = $('#carouselTrack');
const slides = $$('.slide', track);
let idx = 0;
const goTo = (i) => {
  idx = (i + slides.length) % slides.length;
  track.style.transform = `translateX(-${idx * 100}%)`;
};
$('.carousel .prev')?.addEventListener('click', () => goTo(idx - 1));
$('.carousel .next')?.addEventListener('click', () => goTo(idx + 1));


// Modal
const modal = $('#modal');
const setModalOpen = (open) => {
  modal.setAttribute('aria-hidden', open ? 'false' : 'true');
  document.body.classList.toggle('modal-open', open);
};
$('#openModal')?.addEventListener('click', () => setModalOpen(true));
$('#closeModal')?.addEventListener('click', () => setModalOpen(false));
$('.modal-backdrop')?.addEventListener('click', () => setModalOpen(false));
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') setModalOpen(false); });