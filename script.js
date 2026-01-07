const track = document.querySelector(".carousel-track");
const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentIndex=0;
const slideWidth=slides[0].clientWidth;



nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex >= slides.length) {
    currentIndex = 0;
  }
  
  track.style.transform = `translateX(-${currentIndex*slideWidth}px)`;
});



prevBtn.addEventListener("click", () => {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = slides.length - 1;
  }
  track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
});





















