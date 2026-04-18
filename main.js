const swiper = new Swiper(".mySwiper", {
  loop: true,
  speed: 800,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  effect: "slide",
  grabCursor: true,
});

const playBtn = document.getElementById("playBtn");
let isPlaying = true;

const playIcon = `<svg id="icon-play" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`;
const pauseIcon = `<svg id="icon-pause" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>`;

playBtn.addEventListener("click", () => {
  if (isPlaying) {
    isPlaying = false;
    swiper.autoplay.stop();
    playBtn.innerHTML = `${playIcon} <span>Play</span>`;
  } else {
    isPlaying = true;
    swiper.autoplay.start();
    playBtn.innerHTML = `${pauseIcon} <span>Pause</span>`;
  }
});