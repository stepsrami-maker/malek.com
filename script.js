// =====================================================
// PERSONALISATION
// =====================================================

// Écrivez son prénom ici
const recipientName = "Her Name";

// Date de son anniversaire
// Format:
// YYYY-MM-DDTHH:MM:SS

const birthdayDate = "2026-08-28T00:00:00";

// Texte sous chaque photo

const captions = [
  "That first memory ✨",

  "A random moment that stayed.",

  "Just us being us.",

  "A moment for you.",

  "Another little memory.",

  "The kind of day worth keeping.",

  "One photo, one story.",

  "Until the next adventure.",
];

// =====================================================
// PRENOM
// =====================================================

document.getElementById("recipientName").textContent = recipientName;

// =====================================================
// CREATION DES ETOILES
// =====================================================

const stars = document.getElementById("stars");

for (let i = 0; i < 100; i++) {
  const star = document.createElement("i");

  star.className = "star";

  star.style.left = Math.random() * 100 + "%";

  star.style.top = Math.random() * 100 + "%";

  star.style.animationDelay = Math.random() * 3 + "s";

  star.style.opacity = 0.15 + Math.random() * 0.5;

  stars.appendChild(star);
}

// =====================================================
// EFFET LUMIERE SOURIS
// =====================================================

const glow = document.querySelector(".cursor-glow");

window.addEventListener("pointermove", function (event) {
  glow.style.left = event.clientX + "px";

  glow.style.top = event.clientY + "px";
});

// =====================================================
// SCROLL BUTTON
// =====================================================

const scrollButtons = document.querySelectorAll("[data-scroll]");

scrollButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const section = document.querySelector(button.dataset.scroll);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

// =====================================================
// COUNTDOWN
// =====================================================

function updateCountdown() {
  const target = new Date(birthdayDate).getTime();

  const now = Date.now();

  const difference = target - now;

  const days = document.getElementById("days");

  const hours = document.getElementById("hours");

  const minutes = document.getElementById("minutes");

  const seconds = document.getElementById("seconds");

  // Si la date est dépassée

  if (difference <= 0) {
    days.textContent = "00";

    hours.textContent = "00";

    minutes.textContent = "00";

    seconds.textContent = "00";

    return;
  }

  // Calcul des jours

  const d = Math.floor(difference / 86400000);

  // Calcul des heures

  const h = Math.floor((difference % 86400000) / 3600000);

  // Calcul des minutes

  const m = Math.floor((difference % 3600000) / 60000);

  // Calcul des secondes

  const s = Math.floor((difference % 60000) / 1000);

  days.textContent = String(d).padStart(2, "0");

  hours.textContent = String(h).padStart(2, "0");

  minutes.textContent = String(m).padStart(2, "0");

  seconds.textContent = String(s).padStart(2, "0");
}

// Première exécution

updateCountdown();

// Mise à jour chaque seconde

setInterval(updateCountdown, 1000);

// =====================================================
// ANIMATION AU SCROLL
// =====================================================

const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },

  {
    threshold: 0.12,
  }
);

document.querySelectorAll(".reveal").forEach(function (element) {
  observer.observe(element);
});

// =====================================================
// GALLERY / LIGHTBOX
// =====================================================

const cards = [...document.querySelectorAll(".memory-card")];

const lightbox = document.getElementById("lightbox");

const lightboxImg = document.getElementById("lightboxImg");

const lightboxCaption = document.getElementById("lightboxCaption");

let current = 0;

// Fonction pour afficher une photo

function showPhoto(index) {
  current = (index + cards.length) % cards.length;

  const image = cards[current].querySelector("img");

  lightboxImg.src = image.src;

  lightboxCaption.textContent = captions[current] || `Memory ${current + 1}`;
}

// Ouvrir une photo

cards.forEach(function (card, index) {
  card.addEventListener("click", function () {
    showPhoto(index);

    lightbox.classList.add("open");

    lightbox.setAttribute("aria-hidden", "false");
  });
});

// Fermer

document.getElementById("closeLightbox").addEventListener("click", function () {
  lightbox.classList.remove("open");

  lightbox.setAttribute("aria-hidden", "true");
});

// Photo précédente

document.getElementById("prevPhoto").addEventListener("click", function () {
  showPhoto(current - 1);
});

// Photo suivante

document.getElementById("nextPhoto").addEventListener("click", function () {
  showPhoto(current + 1);
});

// Fermer en cliquant dehors

lightbox.addEventListener("click", function (event) {
  if (event.target === lightbox) {
    document.getElementById("closeLightbox").click();
  }
});

// =====================================================
// KEYBOARD
// =====================================================

document.addEventListener("keydown", function (event) {
  if (!lightbox.classList.contains("open")) {
    return;
  }

  // ESC

  if (event.key === "Escape") {
    document.getElementById("closeLightbox").click();
  }

  // Gauche

  if (event.key === "ArrowLeft") {
    showPhoto(current - 1);
  }

  // Droite

  if (event.key === "ArrowRight") {
    showPhoto(current + 1);
  }
});

// =====================================================
// BIRTHDAY WISH
// =====================================================

const wishButton = document.getElementById("wishBtn");

const wishResult = document.getElementById("wishResult");

const toast = document.getElementById("toast");

const wishes = [
  "✨ May this year surprise you in the best possible way.",

  "🌙 May every dream you keep quiet become a beautiful reality.",

  "💫 May you collect more memories than worries.",

  "🌷 May your smile have a thousand new reasons this year.",
];

wishButton.addEventListener("click", function () {
  const randomIndex = Math.floor(Math.random() * wishes.length);

  wishResult.textContent = wishes[randomIndex];

  toast.classList.add("show");

  setTimeout(
    function () {
      toast.classList.remove("show");
    },

    2800
  );
});

// =====================================================
// PARALLAX HERO
// =====================================================

window.addEventListener("scroll", function () {
  const hero = document.querySelector(".hero-content");

  if (window.scrollY < window.innerHeight) {
    hero.style.transform = `translateY(${window.scrollY * 0.12}px)`;

    hero.style.opacity = Math.max(0.25, 1 - window.scrollY / 700);
  }
});
