
/* =========================================
   BIRTHDAY STORY WEBSITE
   MAIN.JS

   SYSTEM:
   1. Birthday Opening
   2. Typewriter Message
   3. Gift Entrance
   4. Gift Opening
   5. Star Explosion
   6. Suzune Entrance
   7. Suzune Dialogue
   8. Swipe Navigation
========================================= */


/* =========================================
   01. CONFIGURATION
========================================= */

const CONFIG = {

    // Kecepatan mengetik pesan ulang tahun
    birthdayTypingSpeed: 45,

    // Kecepatan mengetik dialog Suzune
    guideTypingSpeed: 32,

    // Jeda sebelum kado muncul
    giftDelay: 800,

    // Jeda setelah kado terbuka
    starDelay: 500,

    // Durasi animasi bintang
    starDuration: 3200,

    // Jeda sebelum Suzune muncul
    guideDelay: 700,

    // Jeda sebelum dialog dimulai
    dialogueDelay: 800,

    // Jeda sebelum petunjuk swipe muncul
    promptDelay: 700,

    // Jarak minimal swipe dalam pixel
    swipeThreshold: 80,

    // Tujuan halaman berikutnya
    nextPage: "chapter-01.html",

    // Jumlah bintang
    starCount: 45

};


/* =========================================
   02. GET HTML ELEMENTS
========================================= */

const birthdayContent = document.getElementById("birthdayContent");

const birthdayMessage = document.getElementById("birthdayMessage");

const typeCursor = document.getElementById("typeCursor");

const giftArea = document.getElementById("giftArea");

const giftButton = document.getElementById("giftButton");

const starBurst = document.getElementById("starBurst");

const guide = document.getElementById("guide");

const guideCharacter = document.getElementById("guideCharacter");

const guideDialogue = document.getElementById("guideDialogue");

const guideCursor = document.getElementById("guideCursor");

const nextPrompt = document.getElementById("nextPrompt");

const swipeArea = document.getElementById("swipeArea");

const pageTransition = document.getElementById("pageTransition");

const pageProgress = document.querySelector(".page-progress span");


/* =========================================
   03. APPLICATION STATE
========================================= */

const state = {

    birthdayFinished: false,

    giftVisible: false,

    giftOpened: false,

    starsFinished: false,

    guideVisible: false,

    dialogueFinished: false,

    swipeEnabled: false,

    navigating: false

};


/* =========================================
   04. UTILITY FUNCTIONS
========================================= */

// Delay sederhana untuk mengatur urutan animasi.

function wait(milliseconds) {

    return new Promise(resolve => {

        setTimeout(resolve, milliseconds);

    });

}


// Memastikan elemen ditemukan.

function checkElements() {

    const requiredElements = {

        birthdayMessage,
        typeCursor,
        giftArea,
        giftButton,
        starBurst,
        guide,
        guideDialogue,
        guideCursor,
        nextPrompt,
        swipeArea

    };

    for (const [name, element] of Object.entries(requiredElements)) {

        if (!element) {

            console.error(`Element tidak ditemukan: ${name}`);

            return false;

        }

    }

    return true;

}


// Mengatur visibilitas kursor Typewriter.

function showCursor(cursor, visible) {

    cursor.hidden = !visible;

}


/* =========================================
   05. TYPEWRITER ENGINE
========================================= */

function typeWriter(element, cursor, speed) {

    return new Promise(resolve => {

        const text = element.dataset.text || "";

        let index = 0;

        element.textContent = "";

        showCursor(cursor, true);


        function writeCharacter() {

            if (index < text.length) {

                const character = text[index];

                element.textContent += character;

                index++;


                // Jeda sedikit lebih lama setelah tanda baca.

                let delay = speed;

                if (/[,.!?]/.test(character)) {

                    delay += 220;

                }

                setTimeout(writeCharacter, delay);

            } else {

                showCursor(cursor, false);

                resolve();

            }

        }


        writeCharacter();

    });

}


/* =========================================
   06. BIRTHDAY OPENING
========================================= */

async function startBirthday() {

    console.log("Birthday Story dimulai.");


    // Mulai mengetik pesan ulang tahun.

    await typeWriter(

        birthdayMessage,

        typeCursor,

        CONFIG.birthdayTypingSpeed

    );


    state.birthdayFinished = true;


    // Tunggu sebelum kado muncul.

    await wait(CONFIG.giftDelay);


    showGift();

}


// Menampilkan kado.

function showGift() {

    if (state.giftVisible) return;


    state.giftVisible = true;

    giftArea.hidden = false;

    giftArea.setAttribute("aria-hidden", "false");


    console.log("Kado muncul.");

}


/* =========================================
   07. GIFT INTERACTION
========================================= */

giftButton.addEventListener("click", openGift);


async function openGift() {

    // Mencegah kado dibuka berkali-kali.

    if (state.giftOpened) return;


    // Pastikan pesan ulang tahun sudah selesai.

    if (!state.birthdayFinished) return;


    state.giftOpened = true;


    // Nonaktifkan tombol.

    giftButton.disabled = true;

    giftButton.setAttribute("aria-label", "Kado sedang dibuka");


    // Jalankan animasi tutup kado.

    giftButton.classList.add("is-open");


    console.log("Kado dibuka.");


    // Tunggu animasi tutup kado.

    await wait(CONFIG.starDelay);


    // Mulai animasi bintang.

    createStarExplosion();


    // Tunggu bintang selesai.

    await wait(CONFIG.starDuration + 300);


    state.starsFinished = true;


    // Munculkan Suzune.

    await wait(CONFIG.guideDelay);

    showGuide();

}


/* =========================================
   08. STAR EXPLOSION ENGINE
========================================= */

function createStarExplosion() {

    starBurst.innerHTML = "";


    const colors = [

        "#ffffff",

        "#a66bff",

        "#6daaff",

        "#d8a5ff",

        "#82d4ff"

    ];


    const giftRect = giftButton.getBoundingClientRect();

    const sceneRect = document.getElementById("scene").getBoundingClientRect();


    // Titik awal bintang berasal dari posisi kado.

    const originX =

        giftRect.left +

        giftRect.width / 2 -

        sceneRect.left;


    const originY =

        giftRect.top +

        giftRect.height / 2 -

        sceneRect.top;


    for (let i = 0; i < CONFIG.starCount; i++) {

        const star = document.createElement("span");

        star.classList.add("star-particle");


        // Warna acak.

        const color = colors[

            Math.floor(Math.random() * colors.length)

        ];


        // Ukuran acak.

        const size = 3 + Math.random() * 7;


        // Arah terbang bintang.

        const angle =

            (Math.random() * 140 - 70) * (Math.PI / 180);


        const distance = 120 + Math.random() * 320;


        const horizontal = Math.sin(angle) * distance;


        const vertical =

            -Math.cos(angle) * distance;


        // Kedalaman simulasi 2.5D.

        const depth = (Math.random() - 0.5) * 180;


        const duration =

            2200 + Math.random() * 1300;


        star.style.left = `${originX}px`;

        star.style.top = `${originY}px`;


        star.style.setProperty(

            "--star-size",

            `${size}px`

        );


        star.style.setProperty(

            "--star-color",

            color

        );


        star.style.setProperty(

            "--star-x",

            `${horizontal}px`

        );


        star.style.setProperty(

            "--star-y",

            `${vertical + 100 + Math.random() * 150}px`

        );


        star.style.setProperty(

            "--star-z",

            `${depth}px`

        );


        star.style.setProperty(

            "--star-duration",

            `${duration}ms`

        );


        // Variasi bentuk bintang.

        if (Math.random() > 0.5) {

            star.style.borderRadius = "0";

            star.style.transform = "rotate(45deg)";

        }


        starBurst.appendChild(star);

    }


    console.log("Star explosion dimulai.");

}


/* =========================================
   09. SUZUNE ENTRANCE
========================================= */

async function showGuide() {

    if (state.guideVisible) return;


    state.guideVisible = true;


    // Sembunyikan halaman pembuka.

    birthdayContent.style.opacity = "0";

    birthdayContent.style.transition = "opacity 0.8s ease";


    await wait(800);


    birthdayContent.hidden = true;


    // Bersihkan bintang setelah selesai.

    starBurst.innerHTML = "";


    // Tampilkan Suzune.

    guide.hidden = false;

    guide.setAttribute("aria-hidden", "false");


    console.log("Suzune muncul.");


    // Tunggu karakter masuk.

    await wait(CONFIG.dialogueDelay);


    // Mulai dialog Suzune.

    startGuideDialogue();

}


/* =========================================
   10. SUZUNE DIALOGUE
========================================= */

async function startGuideDialogue() {

    await typeWriter(

        guideDialogue,

        guideCursor,

        CONFIG.guideTypingSpeed

    );


    state.dialogueFinished = true;


    console.log("Dialog Suzune selesai.");


    // Tunggu sebelum petunjuk swipe muncul.

    await wait(CONFIG.promptDelay);


    showNextPrompt();

}


// Menampilkan instruksi swipe.

function showNextPrompt() {

    if (state.swipeEnabled) return;


    nextPrompt.hidden = false;


    // Baru sekarang pengguna boleh swipe.

    state.swipeEnabled = true;


    swipeArea.style.pointerEvents = "auto";

    swipeArea.setAttribute("aria-label", "Geser ke kiri untuk melanjutkan");


    console.log("Swipe navigation aktif.");

}


/* =========================================
   11. SWIPE NAVIGATION
========================================= */

let touchStartX = 0;

let touchStartY = 0;

let touchEndX = 0;

let touchEndY = 0;


swipeArea.addEventListener("touchstart", event => {

    if (!state.swipeEnabled) return;


    const touch = event.changedTouches[0];

    touchStartX = touch.clientX;

    touchStartY = touch.clientY;

}, { passive: true });


swipeArea.addEventListener("touchend", event => {

    if (!state.swipeEnabled) return;


    const touch = event.changedTouches[0];

    touchEndX = touch.clientX;

    touchEndY = touch.clientY;


    handleSwipe();

}, { passive: true });


// Deteksi arah geseran.

function handleSwipe() {

    const differenceX = touchStartX - touchEndX;

    const differenceY = Math.abs(touchStartY - touchEndY);


    // Hanya menerima geseran ke kiri.

    if (

        differenceX > CONFIG.swipeThreshold &&

        differenceX > differenceY

    ) {

        navigateNextPage();

    }

}


/* =========================================
   12. DESKTOP MOUSE / TRACKPAD
========================================= */

let pointerStartX = 0;

let pointerStartY = 0;


swipeArea.addEventListener("pointerdown", event => {

    if (!state.swipeEnabled) return;


    // Touch ditangani oleh touchstart/touchend.

    if (event.pointerType === "touch") return;


    pointerStartX = event.clientX;

    pointerStartY = event.clientY;

});


swipeArea.addEventListener("pointerup", event => {

    if (!state.swipeEnabled) return;

    if (event.pointerType === "touch") return;


    const differenceX = pointerStartX - event.clientX;

    const differenceY = Math.abs(pointerStartY - event.clientY);


    if (

        differenceX > CONFIG.swipeThreshold &&

        differenceX > differenceY

    ) {

        navigateNextPage();

    }

});


/* =========================================
   13. KEYBOARD NAVIGATION
========================================= */

document.addEventListener("keydown", event => {

    if (!state.swipeEnabled) return;


    if (event.key === "ArrowLeft") {

        navigateNextPage();

    }

});


/* =========================================
   14. NEXT PAGE NAVIGATION
========================================= */

async function navigateNextPage() {

    // Mencegah navigasi berulang.

    if (state.navigating) return;


    if (!state.swipeEnabled) return;


    state.navigating = true;


    console.log("Menuju halaman berikutnya.");


    // Untuk tahap ini belum menggunakan animasi
    // page flip. Navigasi langsung akan digunakan.

    if (pageTransition) {

        pageTransition.style.opacity = "0";

    }


    window.location.href = CONFIG.nextPage;

}


/* =========================================
   15. PREVENT UNWANTED INTERACTIONS
========================================= */

// Mencegah gambar karakter diseret.

if (guideCharacter) {

    guideCharacter.addEventListener("dragstart", event => {

        event.preventDefault();

    });

}


// Mencegah klik kado setelah dibuka.

giftButton.addEventListener("contextmenu", event => {

    event.preventDefault();

});


/* =========================================
   16. INITIALIZE APPLICATION
========================================= */

async function initializeApp() {

    console.log("Initializing Birthday Story...");


    // Validasi elemen HTML.

    if (!checkElements()) {

        console.error("Inisialisasi gagal.");

        return;

    }


    // Nonaktifkan swipe di awal.

    swipeArea.style.pointerEvents = "none";


    // Pastikan halaman awal terlihat.

    birthdayContent.hidden = false;

    giftArea.hidden = true;

    guide.hidden = true;

    nextPrompt.hidden = true;


    // Mulai cerita.

    await wait(500);

    startBirthday();

}


// Jalankan aplikasi setelah HTML siap.

if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        initializeApp,

        { once: true }

    );

} else {

    initializeApp();

}
