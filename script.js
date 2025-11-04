

// ================================
// HERO SLIDER
// ================================
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let currentIndex = 0;

// Show slide
function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
    dots[i].classList.toggle('active', i === index);
  });
  currentIndex = index;
}

// Auto slide every 6s
setInterval(() => {
  showSlide((currentIndex + 1) % slides.length);
}, 6000);

// Dot click
dots.forEach((dot, index) => dot.addEventListener('click', () => showSlide(index)));

// Swipe functionality
let startX = 0, endX = 0;
const slider = document.querySelector('.hero-slider');

if(slider){
  slider.addEventListener('mousedown', e => startX = e.clientX);
  slider.addEventListener('mouseup', e => { endX = e.clientX; handleSwipe(); });
  slider.addEventListener('touchstart', e => startX = e.touches[0].clientX);
  slider.addEventListener('touchend', e => { endX = e.changedTouches[0].clientX; handleSwipe(); });
}

function handleSwipe() {
  const diff = endX - startX;
  if (Math.abs(diff) > 50) {
    currentIndex = diff > 0 
      ? (currentIndex - 1 + slides.length) % slides.length 
      : (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }
}

// ================================
// BACK TO TOP BUTTON
// ================================
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Attach globally if any buttons exist
document.querySelectorAll('.back-to-top').forEach(btn => {
  btn.addEventListener('click', scrollToTop);
});
