document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  const cover = document.getElementById("cover");
  const mainContent = document.getElementById("mainContent");
  const openButton = document.getElementById("openButton");
  const music = document.getElementById("weddingMusic");
  const musicButton = document.getElementById("musicButton");
  const musicIcon = document.getElementById("musicIcon");
  const musicText = document.getElementById("musicText");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const closeLightboxButton = document.getElementById("closeLightbox");
  const galleryPhotos = [...document.querySelectorAll(".gallery-photo")];

  let invitationOpened = false;
  let lastFocusedElement = null;

  // Keep the music control honest even when playback is blocked by the browser.
  function updateMusicUI() {
    const playing = !music.paused;
    musicIcon.textContent = playing ? "♫" : "♪";
    musicText.textContent = playing ? "Music On" : "Music Off";
    musicButton.setAttribute("aria-pressed", String(playing));
    musicButton.setAttribute(
      "aria-label",
      playing ? "Turn background music off" : "Turn background music on",
    );
  }

  async function playMusic() {
    try {
      await music.play();
    } catch (error) {
      // Mobile browsers may block playback if permission or media is unavailable.
      console.info("Background music could not start:", error);
    }
    updateMusicUI();
  }

  openButton.addEventListener("click", async () => {
    if (invitationOpened) return;
    invitationOpened = true;
    openButton.disabled = true;
    openButton.setAttribute("aria-busy", "true");

    mainContent.hidden = false;
    mainContent.classList.add("is-entering");
    window.scrollTo({ top: 0, behavior: "instant" });

    // Keep the cover in place during the fade, then remove it from the page.
    cover.classList.add("is-leaving");
    window.setTimeout(() => {
      cover.hidden = true;
      cover.classList.remove("is-leaving");
    }, 650);

    await playMusic();
    openButton.removeAttribute("aria-busy");
  });

  musicButton.addEventListener("click", async () => {
    if (music.paused) await playMusic();
    else {
      music.pause();
      updateMusicUI();
    }
  });
  music.addEventListener("play", updateMusicUI);
  music.addEventListener("pause", updateMusicUI);
  music.addEventListener("ended", updateMusicUI);

  // Countdown uses Philippine local time (UTC+8).
  const weddingDate = new Date("2026-12-22T08:00:00+08:00").getTime();
  const countdown = document.querySelector(".countdown");
  const countdownIds = ["days", "hours", "minutes", "seconds"];

  function updateCountdown() {
    const remaining = weddingDate - Date.now();
    if (remaining <= 0) {
      if (countdown) {
        countdown.innerHTML =
          '<p class="countdown-message">Today is our special day! ♡</p>';
      }
      return;
    }
    const values = [
      Math.floor(remaining / 86400000),
      Math.floor((remaining / 3600000) % 24),
      Math.floor((remaining / 60000) % 60),
      Math.floor((remaining / 1000) % 60),
    ];
    countdownIds.forEach((id, index) => {
      const target = document.getElementById(id);
      if (target) target.textContent = String(values[index]).padStart(2, "0");
    });
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  // Accessible gallery preview: tap/click or press Enter/Space.
  function openLightbox(photo) {
    if (!photo || !photo.src) return;
    lastFocusedElement = document.activeElement;
    lightboxImage.src = photo.currentSrc || photo.src;
    lightboxImage.alt = photo.alt || "Wedding photo";
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeLightboxButton.focus();
  }

  function closeLightbox() {
    if (!lightbox.classList.contains("is-open")) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.removeAttribute("src");
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  galleryPhotos.forEach((photo) => {
    photo.addEventListener("click", () => openLightbox(photo));
    photo.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(photo);
      }
    });
  });
  closeLightboxButton.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeLightbox();
  });

  // Reveal sections when they enter the viewport; fallback stays visible.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  updateMusicUI();
  console.info("Daryl & Naneth wedding invitation initialized.");
});
