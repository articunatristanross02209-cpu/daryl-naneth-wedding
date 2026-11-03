
document.addEventListener("DOMContentLoaded", () => {

    // =================================
    // ELEMENTS
    // =================================

    const cover = document.getElementById("cover");
    const mainContent = document.getElementById("mainContent");

    const openButton = document.getElementById("openButton");

    const music = document.getElementById("weddingMusic");
    const musicButton = document.getElementById("musicButton");
    const musicIcon = document.getElementById("musicIcon");
    const musicText = document.getElementById("musicText");


    // =================================
    // OPEN INVITATION
    // =================================

    openButton.addEventListener("click", async () => {

        cover.style.display = "none";
        mainContent.hidden = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        // Start music after user interaction
        try {
            await music.play();
        } catch (error) {
            console.log("Music playback unavailable:", error);
        }

        updateMusicUI();

    });


    // =================================
    // MUSIC CONTROL
    // =================================

    function updateMusicUI() {

        const isPlaying = !music.paused;

        musicIcon.textContent = isPlaying ? "♫" : "♪";

        musicText.textContent = isPlaying
            ? "Music On"
            : "Music Off";

    }

    musicButton.addEventListener("click", async () => {

        if (music.paused) {

            try {
                await music.play();
            } catch (error) {
                console.error("Music error:", error);
            }

        } else {

            music.pause();

        }

        updateMusicUI();

    });

    music.addEventListener("play", updateMusicUI);
    music.addEventListener("pause", updateMusicUI);


    // =================================
    // WEDDING COUNTDOWN
    // =================================

    // SAMPLE DATE: December 12, 2026
    // Philippine Time: 2:00 PM

    const weddingDate = new Date(
        "2026-12-12T14:00:00+08:00"
    ).getTime();

    function updateCountdown() {

        const distance = weddingDate - Date.now();

        if (distance <= 0) {

            document.querySelector(".countdown").innerHTML =
                "<h3>Today is our special day! ♡</h3>";

            return;

        }

        const days = Math.floor(
            distance / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (distance / (1000 * 60 * 60)) % 24
        );

        const minutes = Math.floor(
            (distance / (1000 * 60)) % 60
        );

        const seconds = Math.floor(
            (distance / 1000) % 60
        );

        document.getElementById("days").textContent = days;
        document.getElementById("hours").textContent = hours;
        document.getElementById("minutes").textContent = minutes;
        document.getElementById("seconds").textContent = seconds;

    }

    updateCountdown();

    setInterval(updateCountdown, 1000);


    // =================================
    // PHOTO GALLERY
    // =================================

    const galleryPhotos = document.querySelectorAll(".gallery-photo");

    const lightbox = document.getElementById("lightbox");

    const lightboxImage = document.getElementById("lightboxImage");

    const closeLightboxButton =
        document.getElementById("closeLightbox");

    galleryPhotos.forEach(photo => {

        photo.addEventListener("click", () => {

            lightboxImage.src = photo.src;
            lightboxImage.alt = photo.alt;

            lightbox.style.display = "flex";

            document.body.style.overflow = "hidden";

        });

    });


    // =================================
    // CLOSE LIGHTBOX
    // =================================

    function closeLightbox() {

        lightbox.style.display = "none";

        lightboxImage.src = "";

        document.body.style.overflow = "";

    }

    closeLightboxButton.addEventListener(
        "click",
        closeLightbox
    );

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeLightbox();
        }

    });


    // =================================
    // RSVP DEMO
    // =================================

    const rsvpForm = document.getElementById("rsvpForm");

    rsvpForm.addEventListener("submit", event => {

        event.preventDefault();

        const guestName = document
            .getElementById("guestName")
            .value.trim();

        const attendance = document
            .getElementById("attendance")
            .value;

        const guestMessage = document
            .getElementById("guestMessage")
            .value.trim();

        const rsvpMessage = document
            .getElementById("rsvpMessage");

        if (!guestName || !attendance) {

            rsvpMessage.textContent =
                "Please complete the required fields.";

            return;

        }

        rsvpMessage.textContent =
            `Thank you, ${guestName}! Your response has been recorded in this demo. ♡`;

        console.log("RSVP DEMO:", {
            name: guestName,
            attendance: attendance,
            message: guestMessage
        });

        rsvpForm.reset();

    });


    // =================================
    // INITIALIZE
    // =================================

    updateMusicUI();

    console.log("Daryl & Naneth Wedding Website Ready!");

});
