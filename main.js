
/* =====================================
   1. PENGATURAN TEKS
===================================== */

const birthdayMessage =
    "Semogo dengan bertambahnya usia ayaang, bertambah juga sayangnya ke aku, heheheh😁 aku ada kado nih, tapi virtual dulu yah, yang realnya besok kalo udah ada uangnya😆 di buka yah sayangkuu😊";

const suzuneDialogue =
    "helo nyonya besar, perkenalkan namaku suzune, aku disini akan membantu perjalan nyonya dan akan memberikan kesan yang sangat berarti untuk nyonya besar, disini saya di tugaskan oleh pemrogaman saya yaitu ABHIY_HASH sang developer junior yang selalu berusaha membuat nyonya senang";


/* =====================================
   2. MENGAMBIL ELEMEN HTML
===================================== */

const birthdayText = document.getElementById("birthdayText");

const giftContainer = document.getElementById("giftContainer");
const giftBox = document.getElementById("giftBox");
const giftInstruction = document.getElementById("giftInstruction");

const starContainer = document.getElementById("starContainer");

const characterSection =
    document.getElementById("characterSection");

const characterDialogue =
    document.getElementById("characterDialogue");

const navigationHint =
    document.getElementById("navigationHint");

const pageTransition =
    document.getElementById("pageTransition");


/* =====================================
   3. PENGATURAN STATUS
===================================== */

let giftOpened = false;
let navigationActive = false;
let navigating = false;


/* =====================================
   4. EFEK MENGETIK
===================================== */

function typeWriter(element, text, speed = 45) {

    return new Promise((resolve) => {

        let index = 0;

        element.textContent = "";

        function type() {

            if (index < text.length) {

                element.textContent += text.charAt(index);

                index++;

                setTimeout(type, speed);

            } else {

                resolve();

            }

        }

        type();

    });

}


/* =====================================
   5. MENAMPILKAN KOTAK HADIAH
===================================== */

function showGift() {

    giftContainer.classList.add("show");

}


/* =====================================
   6. ANIMASI BINTANG
===================================== */

function createStars() {

    const totalStars = 35;

    for (let i = 0; i < totalStars; i++) {

        const star = document.createElement("div");

        star.classList.add("flying-star");

        star.textContent = Math.random() > 0.5 ? "✦" : "★";

        const randomX = (Math.random() - 0.5) * 500;

        const randomScale = 0.5 + Math.random() * 1.5;

        const randomDelay = Math.random() * 1.2;

        star.style.setProperty("--star-x", `${randomX}px`);

        star.style.setProperty("--star-scale", randomScale);

        star.style.animationDelay = `${randomDelay}s`;

        star.style.fontSize =
            `${12 + Math.random() * 18}px`;

        starContainer.appendChild(star);

        setTimeout(() => {

            star.remove();

        }, 4500 + randomDelay * 1000);

    }

}


/* =====================================
   7. MENAMPILKAN SUZUNE
===================================== */

async function showSuzune() {

    characterSection.classList.add("show");

    await new Promise(resolve =>
        setTimeout(resolve, 1000)
    );

    await typeWriter(
        characterDialogue,
        suzuneDialogue,
        35
    );

    showNavigationHint();

}


/* =====================================
   8. PETUNJUK NAVIGASI
===================================== */

function showNavigationHint() {

    navigationHint.classList.add("show");

    navigationActive = true;

}


/* =====================================
   9. MEMBUKA HADIAH
===================================== */

async function openGift() {

    if (giftOpened) return;

    giftOpened = true;

    giftBox.classList.add("open");

    giftInstruction.textContent = "HADIAH TERBUKA ✨";

    createStars();

    await new Promise(resolve =>
        setTimeout(resolve, 3500)
    );

    giftContainer.style.display = "none";

    await showSuzune();

}


/* =====================================
   10. EVENT KLIK HADIAH
===================================== */

giftBox.addEventListener("click", openGift);


/* =====================================
   11. NAVIGASI KE HALAMAN BERIKUTNYA
===================================== */

function goToNextPage() {

    if (!navigationActive || navigating) return;

    navigating = true;

    pageTransition.classList.add("active");

    setTimeout(() => {

        window.location.href = "./chapter-01.html";

    }, 700);

}


/* =====================================
   12. DETEKSI GESER LAYAR HP
===================================== */

let touchStartX = 0;
let touchStartY = 0;

document.addEventListener("touchstart", (event) => {

    touchStartX = event.changedTouches[0].screenX;

    touchStartY = event.changedTouches[0].screenY;

}, { passive: true });


document.addEventListener("touchend", (event) => {

    if (!navigationActive) return;

    const touchEndX = event.changedTouches[0].screenX;

    const touchEndY = event.changedTouches[0].screenY;

    const differenceX = touchEndX - touchStartX;

    const differenceY = touchEndY - touchStartY;

    // Geser ke kiri
    if (
        differenceX < -80 &&
        Math.abs(differenceX) > Math.abs(differenceY)
    ) {

        goToNextPage();

    }

}, { passive: true });


/* =====================================
   13. NAVIGASI KEYBOARD
===================================== */

document.addEventListener("keydown", (event) => {

    if (event.key === "ArrowLeft") {

        goToNextPage();

    }

});


/* =====================================
   14. MEMULAI CERITA
===================================== */

async function startStory() {

    await new Promise(resolve =>
        setTimeout(resolve, 1000)
    );

    await typeWriter(
        birthdayText,
        birthdayMessage,
        45
    );

    await new Promise(resolve =>
        setTimeout(resolve, 500)
    );

    showGift();

}


/* =====================================
   15. JALANKAN CERITA
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    startStory();

});
