// ==========================================

// 1. KONFIGURÁCIÓ ÉS IDŐZÍTÉSEK

// ==========================================

const speedFast = 0.8;

const speedSlow = 1.0;

const delay1 = 0.2;

const delay2 = 0.4;

const delay3 = 0.6;

const easeType = "expo.out";



// ==========================================

// 2. ELEMEK KIVÁLASZTÁSA

// ==========================================

const header = document.querySelector('.header');

const heroContainer = document.querySelector('.hero .container');

const book = document.querySelector('.first-desc span');

const open = document.querySelector('.second-desc span');

const copy = document.querySelector('.copyright span');

const enterBtnWrapper = document.querySelector('.enter-button-wrapper');

const btnCircle = document.querySelector('.book-btn__circle');

const btnText = document.querySelector('.btn-text span');



// Név és titulus szótagok

const and = document.querySelector('#and span');

const ras = document.querySelector('#ras span');

const bil = document.querySelector('#bil span');

const ko = document.querySelector('#ko span');

const rac = document.querySelector('#rac span');

const ing = document.querySelector('#ing span');

const dri = document.querySelector('#dri span');

const ver = document.querySelector('#ver span');



// Preloader (Betöltő) elemek

const preloader = document.querySelector('.preloader');

const progressFill = document.querySelector('.progress-fill');

const overlay = document.querySelector('.page-transition-overlay');

const navWrapper = document.querySelector('.nav-fixed-wrapper');



// ==========================================

// 3. ANIMÁCIÓS FÜGGVÉNYEK

// ==========================================



const showElements = () => {

    const timeline = gsap.timeline();

    const nav = document.querySelector('.nav-fixed-wrapper');

    timeline

        .fromTo(btnCircle, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: speedFast, ease: easeType}, 0)

        .fromTo(header, {y: '-100%'}, {y: '0%', duration: speedFast, ease: easeType}, 0)

       

        .fromTo(and, {x: '2.7rem'}, { x: '0rem', duration: speedSlow, ease: easeType}, 0)

        .fromTo(ras, {x: '-2rem'}, { x: '0rem', duration: speedSlow, ease: easeType}, delay1)

        .fromTo(bil, {x: '2.1rem'}, { x: '0rem', duration: speedSlow, ease: easeType}, delay1)

        .fromTo(ko, {x: '-3.1rem'}, { x: '0rem', duration: speedSlow, ease: easeType}, delay2)

       

        .fromTo(rac, {x: '4.3rem'}, { x: '0rem', duration: speedSlow, ease: easeType}, delay2)

        .fromTo(ing, {x: '-1.2rem'}, { x: '0rem', duration: speedSlow, ease: easeType}, delay1)

        .fromTo(dri, {x: '1.9rem'}, { x: '0rem', duration: speedSlow, ease: easeType}, delay2)

        .fromTo(ver, {x: '-3.2rem'}, { x: '0rem', duration: speedSlow, ease: easeType}, delay1)

       

        .fromTo(book, {y: '100%'}, {y: '0%', duration: speedFast, ease: easeType}, delay1)

        .fromTo(open, {y: '100%'}, {y: '0%', duration: speedFast, ease: easeType}, delay2)

        .fromTo(btnText, {y: '100%'}, {y: '0%', duration: speedFast, ease: easeType}, delay2)

        .fromTo(copy, {y: '100%'}, {y: '0%', duration: speedFast, ease: easeType}, delay3)

        .fromTo(enterBtnWrapper, {autoAlpha: 0, y: 20}, {autoAlpha: 1, y: 0, duration: speedSlow, ease: easeType}, delay3);

   

        if (nav) {

        timeline.fromTo(nav,

            { autoAlpha: 0, y: -20 },

            { autoAlpha: 1, y: 0, duration: speedSlow, ease: easeType },

            delay3 // Ez ugyanakkor indul, mint az Enter gomb

        );

    }

        return timeline;

}



const initSequence = () => {

    const masterTl = gsap.timeline();

    masterTl

        .to(progressFill, { width: '100%', duration: 1.5, ease: "power2.inOut" })

        .to(preloader, { autoAlpha: 0, duration: 0.8, ease: "power1.inOut", onComplete: () => preloader.style.display = 'none' })

        .to({}, { duration: 1.2 })

        .set(heroContainer, { autoAlpha: 1, visibility: 'visible' })

        .add(showElements());

}



// ==========================================

// 4. ESEMÉNYKEZELŐK

// ==========================================



// --- SÁRGA ÁTMENET ---

const handleTransition = () => {

    const layers = document.querySelectorAll('.page-transition-overlay');

    const x = "50%";

    const y = "90%";



    const tl = gsap.timeline({

        onComplete: () => {

            window.location.href = '2026.html';

        }

    });



    tl.set(layers, {

        display: 'block',

        autoAlpha: 1,

        clipPath: `circle(0% at ${x} ${y})`,

        webkitClipPath: `circle(0% at ${x} ${y})`

    });



    // GYORSÍTOTT ANIMÁCIÓ

    tl.to(layers, {

        clipPath: `circle(150% at ${x} ${y})`,

        webkitClipPath: `circle(150% at ${x} ${y})`,

        duration: 0.9, // 1.5-ről levéve 0.9-re (gyorsabb tágulás)

        ease: "power2.inOut", // Egy picit "pattogósabb" ease

        stagger: 0.08 // 0.2-ről levéve 0.08-ra (szinte egymás sarkában érkeznek a rétegek)

    });

};



// --- EGYSÉGES KATTINTÁS KEZELŐ ---

document.addEventListener('click', (e) => {

    // 1. Belépés gomb (Enter site / Glow button)

    const enterBtn = e.target.closest('#enter-site') || e.target.closest('.book-btn');

    if (enterBtn) {

        e.preventDefault();

        handleTransition();

        return; // Kilépünk, hogy ne fusson tovább a menü kódja

    }



    // 2. Menü gomb (Hamburger)

    const menuBtn = e.target.closest('.more-button');

    const container = document.querySelector('.list-container');

   

    if (menuBtn) {

        e.stopPropagation();

        container.classList.toggle('active');

        return;

    }



    // 3. Kattintás a menün kívül (Bezáráshoz)

    if (container && container.classList.contains('active')) {

        if (!container.contains(e.target)) {

            container.classList.remove('active');

        }

    }

});



// Indítás betöltéskor

window.addEventListener('load', () => {

    initSequence();

});