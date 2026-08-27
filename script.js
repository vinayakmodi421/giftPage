/* =====================================================
   BACKGROUND MUSIC
===================================================== */

const backgroundMusic = document.getElementById("backgroundMusic");
const musicStartTime = 30;

function startBackgroundMusic() {
    if (
        backgroundMusic.readyState >= 1 &&
        backgroundMusic.currentTime < musicStartTime
    ) {
        backgroundMusic.currentTime = musicStartTime;
    }

    backgroundMusic.play().catch(() => {
        // Autoplay may remain blocked until the visitor interacts with the page.
        updateMusicToggle();
    });
}

function toggleBackgroundMusic() {
    if (backgroundMusic.paused) {
        startBackgroundMusic();
    } else {
        backgroundMusic.pause();
    }
}

function updateMusicToggle() {
    const musicToggleButton = document.getElementById("musicToggleButton");
    const isPaused = backgroundMusic.paused;

    musicToggleButton.textContent = isPaused ? "▶️ Play Music" : "🔇 Stop Music";
    musicToggleButton.setAttribute(
        "aria-label",
        isPaused ? "Play music" : "Stop music"
    );
}

backgroundMusic.addEventListener("loadedmetadata", () => {
    if (backgroundMusic.currentTime < musicStartTime) {
        backgroundMusic.currentTime = musicStartTime;
    }
});

backgroundMusic.addEventListener("ended", () => {
    backgroundMusic.currentTime = musicStartTime;
    backgroundMusic.play().catch(() => {});
});

backgroundMusic.addEventListener("play", updateMusicToggle);
backgroundMusic.addEventListener("pause", updateMusicToggle);

startBackgroundMusic();

function startMusicOnFirstInteraction(event) {
    document.removeEventListener("pointerdown", startMusicOnFirstInteraction);
    document.removeEventListener("keydown", startMusicOnFirstInteraction);

    if (!event.target.closest("#musicToggleButton")) {
        startBackgroundMusic();
    }
}

document.addEventListener("pointerdown", startMusicOnFirstInteraction);
document.addEventListener("keydown", startMusicOnFirstInteraction);

/* =====================================================
   STAR FIELD
===================================================== */

const stars = document.getElementById("stars");

for (let i = 0; i < 100; i++) {
    const star = document.createElement("div");

    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 4 + "s";

    stars.appendChild(star);
}

/* =====================================================
   PAGE SYSTEM
===================================================== */

let currentPage = 1;
const totalPages = 6;

function showPage(number) {
    if (number < 1 || number > totalPages) {
        return;
    }

    const oldPage = document.getElementById("page" + currentPage);
    const newPage = document.getElementById("page" + number);

    if (oldPage === newPage) {
        return;
    }

    oldPage.classList.remove("active");
    oldPage.classList.add("exit");

    setTimeout(() => {
        oldPage.style.display = "none";
        oldPage.classList.remove("exit");
        newPage.style.display = "flex";

        requestAnimationFrame(() => {
            newPage.classList.add("active");
        });
    }, 550);

    currentPage = number;
    document.getElementById("pageNumber").textContent = number;
}

/* =====================================================
   NEXT PAGE
===================================================== */

function nextPage() {
    if (currentPage < totalPages) {
        showPage(currentPage + 1);
    }
}

/* =====================================================
   DATE DIFFERENCE
===================================================== */

const Mydate = "21/10/2005";
const sisterBirthDates = {
    "Bittu Jiji": "15/11/1997",
    "Yashi Jiji": "25/04/2000"
};

document.getElementById("sisterName").addEventListener("change", (event) => {
    document.getElementById("dateOfBirth").value =
        sisterBirthDates[event.target.value] || "";
});

function dateToUtc(date) {
    const [day, month, year] = date.split("/").map(Number);
    return Date.UTC(year, month - 1, day);
}

function getDaysBetween(firstDate, secondDate) {
    const millisecondsPerDay = 1000 * 60 * 60 * 24;
    return (
        Math.abs(dateToUtc(firstDate) - dateToUtc(secondDate)) /
        millisecondsPerDay
    );
}

/* =====================================================
   SAVE NAME
===================================================== */

function saveName() {
    const sisterName = document.getElementById("sisterName");
    const dateOfBirth = document.getElementById("dateOfBirth");

    dateOfBirth.value = sisterBirthDates[sisterName.value] || "";

    if (!sisterName.reportValidity() || !dateOfBirth.reportValidity()) {
        return;
    }

    const selectedDate = dateOfBirth.value;
    const imageFileName = selectedDate.replace(/\//g, "-") + ".jpeg";

    document.getElementById("letterName").textContent = "didu";
    document.getElementById("finalName").textContent = "didu";
    document.querySelector(".letter").style.setProperty(
        "--letter-image",
        `url("Images/${imageFileName}")`
    );
    document.getElementById("daysBetween").textContent = getDaysBetween(
        Mydate,
        selectedDate
    ).toLocaleString("en-IN");

    createPetals(20);
    nextPage();
}

/* =====================================================
   OPEN GIFT
===================================================== */

function openGift() {
    createPetals(80);

    setTimeout(() => {
        showPage(6);
    }, 450);
}

/* =====================================================
   CELEBRATE
===================================================== */

function celebrate() {
    createPetals(60);

    const emojis = [
        "❤️",
        "💖",
        "✨",
        "🌸",
        "🌷",
        "🎀",
        "🥰",
        "🎉",
        "💐"
    ];

    const emojiFragment = document.createDocumentFragment();
    const celebrationEmojis = [];

    for (let i = 0; i < 24; i++) {
        const e = document.createElement("div");

        e.className = "celebration-emoji";
        e.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        e.style.left = Math.random() * 100 + "vw";
        e.style.top = Math.random() * 100 + "vh";
        e.style.fontSize = 20 + Math.random() * 35 + "px";

        celebrationEmojis.push(e);
        emojiFragment.appendChild(e);
    }

    document.body.appendChild(emojiFragment);

    setTimeout(() => {
        celebrationEmojis.forEach((emoji) => emoji.remove());
    }, 1800);
}

/* =====================================================
   PETALS
===================================================== */

function createPetals(amount) {
    const petalFragment = document.createDocumentFragment();
    const petals = [];

    for (let i = 0; i < amount; i++) {
        const petal = document.createElement("div");

        petal.className = "petal";
        petal.textContent = ["🌸", "🌷", "✨", "💖", "💕"][
            Math.floor(Math.random() * 5)
        ];
        petal.style.left = Math.random() * 100 + "vw";
        petal.style.fontSize = 12 + Math.random() * 22 + "px";
        petal.style.animationDuration = 3 + Math.random() * 5 + "s";
        petal.style.animationDelay = Math.random() * 1.5 + "s";

        petals.push(petal);
        petalFragment.appendChild(petal);
    }

    document.body.appendChild(petalFragment);

    setTimeout(() => {
        petals.forEach((petal) => petal.remove());
    }, 8500);
}

/* =====================================================
   GIFT KEYBOARD SUPPORT
===================================================== */

document.querySelector(".gift").addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openGift();
    }
});

/* =====================================================
   KEYBOARD NEXT
===================================================== */

document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight" && currentPage < 5) {
        nextPage();
    }
});
