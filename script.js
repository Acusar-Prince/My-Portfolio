const audio = document.getElementById("birthdaySong");
const musicStatus = document.getElementById("musicStatus");
const musicToggle = document.getElementById("musicToggle");
const envelopeButton = document.getElementById("envelopeButton");
const letterModal = document.getElementById("letterModal");
const photoModal = document.getElementById("photoModal");
const photos = Array.from(document.querySelectorAll(".photo-card"));
let currentPhoto = 0;

async function playMusic() {
  try {
    await audio.play();
    musicStatus.textContent = "Now playing our song ♥";
    musicToggle.textContent = "Ⅱ";
  } catch (error) {
    musicStatus.textContent = "Add your MP3 as music/song.mp3";
    musicToggle.textContent = "▶";
  }
}
function pauseMusic() {
  audio.pause();
  musicStatus.textContent = "Music paused";
  musicToggle.textContent = "▶";
}
musicToggle.addEventListener("click", () => audio.paused ? playMusic() : pauseMusic());

function burstConfetti(amount = 100) {
  const layer = document.getElementById("confettiLayer");
  const colors = ["#d52f55", "#f28ba4", "#ffbfd0", "#f5d0a5", "#ffffff", "#a91f43"];
  for (let i = 0; i < amount; i++) {
    const bit = document.createElement("span");
    bit.className = "confetti-piece";
    bit.style.left = Math.random() * 100 + "vw";
    bit.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    bit.style.setProperty("--fall-time", (3 + Math.random() * 3) + "s");
    bit.style.setProperty("--drift", (Math.random() * 240 - 120) + "px");
    bit.style.setProperty("--rotation", Math.random() * 360 + "deg");
    bit.style.width = (5 + Math.random() * 7) + "px";
    bit.style.height = (8 + Math.random() * 10) + "px";
    layer.appendChild(bit);
    setTimeout(() => bit.remove(), 6500);
  }
}

function openLetter() {
  envelopeButton.classList.add("opened");
  letterModal.classList.add("show");
  letterModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  document.getElementById("tapNote").textContent = "Your special message is open ♡";
  playMusic();
  burstConfetti(130);
}
function closeLetter() {
  letterModal.classList.remove("show");
  letterModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}
envelopeButton.addEventListener("click", openLetter);
document.getElementById("modalClose").addEventListener("click", closeLetter);
document.getElementById("modalBackdrop").addEventListener("click", closeLetter);

function openPhoto(index) {
  currentPhoto = index;
  const card = photos[currentPhoto];
  const img = card.querySelector("img");
  document.getElementById("largePhoto").src = img.src;
  document.getElementById("largeCaption").textContent = card.querySelector("span").textContent;
  photoModal.classList.add("show");
  photoModal.setAttribute("aria-hidden", "false");
  playMusic();
}
function changePhoto(direction) {
  currentPhoto = (currentPhoto + direction + photos.length) % photos.length;
  openPhoto(currentPhoto);
}
photos.forEach((photo, index) => photo.addEventListener("click", () => openPhoto(index)));
document.getElementById("photoClose").addEventListener("click", () => photoModal.classList.remove("show"));
document.getElementById("photoPrev").addEventListener("click", () => changePhoto(-1));
document.getElementById("photoNext").addEventListener("click", () => changePhoto(1));
photoModal.addEventListener("click", e => { if (e.target === photoModal) photoModal.classList.remove("show"); });

document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeLetter(); photoModal.classList.remove("show"); }
  if (photoModal.classList.contains("show") && e.key === "ArrowLeft") changePhoto(-1);
  if (photoModal.classList.contains("show") && e.key === "ArrowRight") changePhoto(1);
});

// A small celebratory sprinkle when the page first loads.
window.addEventListener("load", () => setTimeout(() => burstConfetti(150), 700));

const pageScreens = Array.from(document.querySelectorAll(".page-screen"));
function showPage(id) {
  pageScreens.forEach(page => page.classList.toggle("active", page.id === id));
  window.scrollTo({top:0,behavior:"smooth"});
  document.querySelector(".header-note").textContent = id === "home" ? "MADE WITH LOVE" : "A SURPRISE FOR YOU ♥";
  burstConfetti(240);
  setTimeout(() => burstConfetti(120),500);
  setTimeout(() => burstConfetti(90),1250);
}
document.querySelectorAll(".page-button").forEach(button => button.addEventListener("click",() => showPage(button.dataset.next)));
document.querySelector(".first-page-button").addEventListener("click",playMusic);
