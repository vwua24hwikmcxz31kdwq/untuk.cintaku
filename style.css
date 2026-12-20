
/* =====================================
   1. RESET DAN PENGATURAN DASAR
===================================== */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    --background: #050510;
    --blue: #36cfff;
    --purple: #a855f7;
    --pink: #e879f9;
    --white: #f8f5ff;
}

html,
body {
    width: 100%;
    min-height: 100%;
    overflow-x: hidden;
}

body {
    min-height: 100vh;
    background: var(--background);
    color: var(--white);
    font-family: 'Poppins', sans-serif;
    overflow-y: auto;
}


/* =====================================
   2. BACKGROUND
===================================== */

.background {
    position: fixed;
    inset: 0;
    z-index: -2;
    overflow: hidden;
    background:
        radial-gradient(
            ellipse at 50% 20%,
            #17123b 0%,
            transparent 55%
        ),
        linear-gradient(
            145deg,
            #050510,
            #09071b,
            #03030a
        );
}

.background-glow {
    position: absolute;
    width: 350px;
    height: 350px;
    border-radius: 50%;
    filter: blur(110px);
    opacity: 0.25;
    pointer-events: none;
}

.glow-one {
    top: 5%;
    left: -150px;
    background: var(--blue);
}

.glow-two {
    right: -150px;
    bottom: 5%;
    background: var(--purple);
}

.stars-background {
    position: absolute;
    inset: 0;
    pointer-events: none;
}


/* =====================================
   3. HALAMAN PEMBUKA
===================================== */

.story-container {
    position: relative;
    width: 100%;
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 35px 18px;
}

.opening-section {
    width: 100%;
    max-width: 700px;
    min-height: 90vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    position: relative;
    text-align: center;
}


/* =====================================
   4. JUDUL ULANG TAHUN
===================================== */

.birthday-heading {
    width: 100%;
    margin-bottom: 15px;
    animation: titleAppear 1.5s ease both;
}

.curved-title {
    width: 100%;
    max-width: 500px;
    height: auto;
    overflow: visible;
}

.curved-title text {
    fill: var(--blue);
    font-family: 'Poppins', sans-serif;
    font-size: 25px;
    font-weight: 600;
    letter-spacing: 3px;
    filter: drop-shadow(0 0 8px var(--blue));
}

.main-title {
    margin-top: -12px;
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(55px, 13vw, 100px);
    font-weight: 700;
    letter-spacing: 7px;
    line-height: 1.1;

    background: linear-gradient(
        90deg,
        #ffffff,
        #7ddfff,
        #c084fc,
        #ffffff
    );

    background-size: 200%;
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;

    filter: drop-shadow(0 0 15px #7c3aed);
    animation: titleGlow 4s linear infinite;
}


/* =====================================
   5. PESAN ULANG TAHUN
===================================== */

.birthday-message {
    width: 100%;
    max-width: 520px;
    min-height: 100px;
    margin-top: 15px;
    padding: 0 8px;
}

.typewriter-text {
    color: #e8e5f5;
    font-size: clamp(13px, 3.5vw, 16px);
    line-height: 2;
    font-weight: 300;
    text-shadow: 0 0 10px #8b5cf6;
}


/* =====================================
   6. KOTAK HADIAH
===================================== */

.gift-container {
    position: relative;
    width: 190px;
    height: 180px;
    margin-top: 35px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    opacity: 0;
    transform: translateY(100px);

    transition:
        opacity 1s ease,
        transform 1s cubic-bezier(.2, .8, .2, 1);
}

.gift-container.show {
    opacity: 1;
    transform: translateY(0);
}

.gift-box {
    position: relative;
    width: 135px;
    height: 110px;
    cursor: pointer;
    filter: drop-shadow(0 0 18px #a855f7);
    transition: transform 0.3s ease;
    animation: giftFloat 3s ease-in-out infinite;
}

.gift-box:hover {
    transform: scale(1.08);
}

.gift-body {
    position: absolute;
    bottom: 0;
    width: 135px;
    height: 90px;
    background: linear-gradient(
        135deg,
        #7c3aed,
        #4c1d95
    );
    border: 1px solid #c084fc;
    border-radius: 5px;
    overflow: hidden;
}

.gift-ribbon {
    position: absolute;
    width: 23px;
    height: 100%;
    left: 50%;
    transform: translateX(-50%);
    background: linear-gradient(
        90deg,
        #38bdf8,
        #bae6fd,
        #38bdf8
    );
    box-shadow: 0 0 12px #38bdf8;
}

.gift-lid {
    position: absolute;
    top: 5px;
    left: -8px;
    z-index: 2;
    width: 151px;
    height: 25px;
    background: linear-gradient(
        90deg,
        #a855f7,
        #7c3aed
    );
    border: 1px solid #d8b4fe;
    border-radius: 5px;
    transform-origin: left bottom;
    transition: transform 1s ease;
}

.gift-bow {
    position: absolute;
    top: -23px;
    left: 50%;
    width: 35px;
    height: 24px;
    transform: translateX(-50%);
    border: 7px solid #38bdf8;
    border-radius: 50% 50% 0 50%;
    filter: drop-shadow(0 0 8px #38bdf8);
}

.gift-box.open .gift-lid {
    transform: translate(-20px, -45px) rotate(-35deg);
}

.gift-instruction {
    margin-top: 25px;
    color: var(--blue);
    font-size: 11px;
    letter-spacing: 3px;
    text-shadow: 0 0 10px var(--blue);
    animation: instructionPulse 2s infinite;
}


/* =====================================
   7. ANIMASI BINTANG HADIAH
===================================== */

.star-container {
    position: fixed;
    inset: 0;
    z-index: 5;
    overflow: hidden;
    pointer-events: none;
}

.flying-star {
    position: absolute;
    bottom: 35%;
    left: 50%;
    color: #fff;
    font-size: 18px;
    text-shadow:
        0 0 8px #fff,
        0 0 18px #38bdf8,
        0 0 30px #a855f7;

    animation: starFly 3s ease-out forwards;
}


/* =====================================
   8. KARAKTER SUZUNE
===================================== */

.character-section {
    position: relative;
    width: 100%;
    min-height: 400px;
    display: none;
    flex-direction: column;
    justify-content: flex-end;
    align-items: center;
    margin-top: 30px;
    opacity: 0;
}

.character-section.show {
    display: flex;
    animation: characterAppear 1.5s ease forwards;
}

.character-wrapper {
    position: relative;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.character-image {
    display: block;
    width: auto;
    max-width: min(85%, 310px);
    height: auto;
    max-height: 420px;
    object-fit: contain;
    filter: drop-shadow(0 0 18px #8b5cf6);
}

.character-name {
    margin-top: 5px;
    color: var(--blue);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 5px;
    text-shadow: 0 0 12px var(--blue);
}


/* =====================================
   9. KOTAK DIALOG SUZUNE
===================================== */

.dialogue-box {
    position: relative;
    width: 100%;
    max-width: 430px;
    margin-top: 20px;
    padding: 18px;
    text-align: left;

    background: rgba(15, 12, 35, 0.85);
    border: 1px solid rgba(56, 189, 248, 0.5);
    border-radius: 15px;

    box-shadow:
        0 0 15px rgba(56, 189, 248, 0.15),
        inset 0 0 20px rgba(168, 85, 247, 0.08);

    backdrop-filter: blur(15px);
}

.dialogue-header {
    display: flex;
    align-items: center;
    gap: 9px;
    margin-bottom: 10px;
}

.dialogue-name {
    color: var(--blue);
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 2px;
}

.dialogue-indicator {
    width: 7px;
    height: 7px;
    background: #4ade80;
    border-radius: 50%;
    box-shadow: 0 0 10px #4ade80;
}

.dialogue-text {
    color: #eeeafa;
    font-size: 13px;
    line-height: 1.9;
    font-weight: 300;
}


/* =====================================
   10. PETUNJUK GESER HALAMAN
===================================== */

.navigation-hint {
    display: none;
    align-items: center;
    justify-content: center;
    gap: 15px;

    margin-top: 30px;
    padding: 14px 20px;

    border: 1px solid rgba(56, 189, 248, 0.4);
    border-radius: 50px;

    background: rgba(30, 20, 65, 0.65);
    box-shadow: 0 0 20px rgba(56, 189, 248, 0.15);

    animation: hintAppear 1s ease forwards;
}

.navigation-hint.show {
    display: flex;
}

.navigation-hint p {
    color: #d8c8ff;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 2px;
}

.hint-arrow {
    color: var(--blue);
    font-size: 22px;
    text-shadow: 0 0 12px var(--blue);
    animation: arrowMove 1.2s ease-in-out infinite;
}


/* =====================================
   11. TRANSISI HALAMAN
===================================== */

.page-transition {
    position: fixed;
    inset: 0;
    z-index: 100;
    background: #050510;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.7s ease;
}

.page-transition.active {
    opacity: 1;
    pointer-events: all;
}


/* =====================================
   12. KEYFRAMES ANIMASI
===================================== */

@keyframes titleAppear {
    from {
        opacity: 0;
        transform: translateY(-30px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes titleGlow {
    from {
        background-position: 0%;
    }

    to {
        background-position: 200%;
    }
}

@keyframes giftFloat {
    0%, 100% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-10px);
    }
}

@keyframes instructionPulse {
    0%, 100% {
        opacity: 0.5;
    }

    50% {
        opacity: 1;
    }
}

@keyframes starFly {
    0% {
        opacity: 0;
        transform: translate(-50%, 0) scale(0.3) rotate(0deg);
    }

    20% {
        opacity: 1;
    }

    65% {
        opacity: 1;
        transform:
            translate(
                calc(-50% + var(--star-x)),
                -65vh
            )
            scale(var(--star-scale))
            rotate(180deg);
    }

    100% {
        opacity: 0;
        transform:
            translate(
                calc(-50% + var(--star-x)),
                -85vh
            )
            scale(0.2)
            rotate(360deg);
    }
}

@keyframes characterAppear {
    from {
        opacity: 0;
        transform: translateY(50px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes hintAppear {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes arrowMove {
    0%, 100% {
        transform: translateX(0);
    }

    50% {
        transform: translateX(-7px);
    }
}


/* =====================================
   13. RESPONSIVE HP
===================================== */

@media (max-width: 480px) {

    .story-container {
        padding: 25px 15px;
    }

    .opening-section {
        min-height: 90vh;
    }

    .curved-title text {
        font-size: 23px;
        letter-spacing: 2px;
    }

    .main-title {
        font-size: clamp(48px, 13vw, 70px);
        letter-spacing: 4px;
    }

    .birthday-message {
        margin-top: 10px;
        min-height: 115px;
    }

    .typewriter-text {
        font-size: 13px;
        line-height: 1.9;
    }

    .gift-container {
        margin-top: 20px;
    }

    .character-section {
        min-height: 350px;
        margin-top: 20px;
    }

    .character-image {
        max-width: 80%;
        max-height: 350px;
    }

    .dialogue-box {
        padding: 15px;
        margin-top: 15px;
    }

    .dialogue-text {
        font-size: 12px;
    }

    .navigation-hint {
        gap: 8px;
        padding: 12px 14px;
    }

    .navigation-hint p {
        font-size: 9px;
        letter-spacing: 1px;
    }
}


/* =====================================
   14. LAYAR PENDEK
===================================== */

@media (max-height: 650px) {

    .story-container {
        padding-top: 20px;
        padding-bottom: 20px;
    }

    .opening-section {
        min-height: auto;
    }

    .character-image {
        max-height: 280px;
    }

    .character-section {
        min-height: 300px;
    }
}


/* =====================================
   15. AKSESIBILITAS
===================================== */

@media (prefers-reduced-motion: reduce) {

    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
    }

}
