// -------------------- FLOATING HEARTS --------------------
const colors = ["💖","💙","💛","💚","💜","💕","❤️"];

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerText = colors[Math.floor(Math.random() * colors.length)];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 5 + Math.random() * 5 + "s";
  heart.style.fontSize = 16 + Math.random() * 20 + "px";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 10000);
}

setInterval(createHeart, 300);

// -------------------- YES REDIRECT --------------------
function goYes() {
  window.location.href = "yes.html";
}

// -------------------- NO BUTTON ESCAPE (FULL SCREEN) --------------------
const noBtn = document.getElementById("noBtn");

const messages = [
  "Are you sure? 🥺",
  "Think again cutie 💕",
  "My heart will cry 😭",
  "Don't break my heart 💔",
  "Last chance 😢",
  "Pleaseeee 🥹",
  "Okay fine... but I'll still love you 😌",
  "You can't escape 😈",
  "System error... Try YES 😏",
  "Only YES works here 💖"
];

let count = 0;

if (noBtn) {

  // 👉 REMOVE mouseenter (important)
  // Only move when CLICK

  noBtn.addEventListener("click", function () {

    // Change text
    noBtn.innerText = messages[count % messages.length];

    // Move randomly
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

    noBtn.style.position = "fixed";
    noBtn.style.transition = "all 0.6s ease";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    count++;

    if (count > 8) {
      noBtn.style.transform = "scale(0.7)";
      noBtn.style.opacity = "0.6";
    }

     if (count > 12) {
      noBtn.style.display = "none";

      const title = document.querySelector("h1");
      if (title) {
        title.innerText = "I knew you would choose YES 😘";
      }
    }

  });
}



// -------------------- LETTER OPEN --------------------
function openLetter() {
  document.getElementById("letter").style.display = "block";
}

// -------------------- GALLERY --------------------
function openPhoto(num) {
  const popup = document.getElementById("popup");
  const img = document.getElementById("popupImg");
  const butterfly = document.querySelector(".butterfly");

  popup.style.display = "flex";
  butterfly.style.display = "block";
  img.style.display = "none";

  setTimeout(() => {
    butterfly.style.display = "none";
    img.src = `images/photo${num}.jpg.jpeg`;
    img.style.display = "block";
  }, 1500);
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

// -------------------- MEMORY REVEAL (BUTTERFLY → PHOTO SAME PLACE) --------------------
function revealPhoto(card, num) {
  card.innerHTML = `<img src="images/photo${num}.jpg.jpeg">`;
}


function playVideo() {
  const overlay = document.getElementById("videoOverlay");
  const video = document.getElementById("fullVideo");

  overlay.style.display = "flex";
  video.currentTime = 0;
  video.play(); // 👈 ONLY here play
}

function closeVideo() {
  const overlay = document.getElementById("videoOverlay");
  const video = document.getElementById("fullVideo");

  video.pause();
  video.currentTime = 1;
  overlay.style.display = "none";
}



