function toggleMenu() {
  const nav = document.getElementById("navbar");
  if (nav) {
    nav.classList.toggle("open");
  }
}

// Slider
let currentSlide = 0;

function showSlide(index) {
  const slides = document.querySelector(".slides");
  const totalSlides = slides.children.length;
  if (index >= totalSlides) currentSlide = 0;
  else if (index < 0) currentSlide = totalSlides - 1;
  else currentSlide = index;
  slides.style.transform = `translateX(-${currentSlide * 100}%)`;
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function prevSlide() {
  showSlide(currentSlide - 1);
}

// Automatischer Wechsel alle 5 Sekunden
setInterval(() => {
  if (document.querySelector(".slides")) {
    nextSlide();
  }
}, 5000);
