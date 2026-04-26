/**
 * András Bilkó - Portfolio 2026
 * Véglegesített JS: Stabil minden szekcióra + Fixált Separatorok
 */

gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. MENÜ KEZELÉSE ---
    const menuBtn = document.querySelector('.more-button');
    const navContainer = document.querySelector('.list-container');
    const menuItems = document.querySelectorAll('.more-button-list-item');

    if (menuBtn && navContainer) {
        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            navContainer.classList.toggle('active');
        });

        menuItems.forEach(item => {
            item.addEventListener('click', () => {
                const targetId = item.getAttribute('data-target');
                if (targetId && targetId.startsWith('#')) {
                    const targetSection = document.querySelector(targetId);
                    if (targetSection) {
                        targetSection.scrollIntoView({ behavior: 'smooth' });
                    }
                }
                navContainer.classList.remove('active');
            });
        });

        document.addEventListener('click', (e) => {
            if (!navContainer.contains(e.target)) {
                navContainer.classList.remove('active');
            }
        });
    }

    // --- 2. SÁRGA RÉTEG (OVERLAY) ELTÁVOLÍTÁSA ---
    const overlays = document.querySelectorAll('.page-transition-overlay');
    if (overlays.length > 0) {
        setTimeout(() => {
            overlays.forEach(overlay => {
                overlay.style.display = 'none';
            });
        }, 1400);
    }

    // --- 3. ENTRANCE ANIMATION (Who Am I) ---
    const entranceTl = gsap.timeline({
        delay: 1.5, 
        defaults: { ease: "power4.out", duration: 1 }
    });

    const aboutImg = document.querySelector("#about .driver-image img");
    if (aboutImg) {
        entranceTl.fromTo(aboutImg, 
            { autoAlpha: 0, scale: 1.2, filter: "grayscale(100%) brightness(0)" },
            { 
                autoAlpha: 1, scale: 1, filter: "grayscale(20%) brightness(1)", duration: 1.2,
                onStart: () => {
                    gsap.to(aboutImg, {
                        x: 4, repeat: 6, yoyo: true, duration: 0.04,
                        onComplete: () => {
                            gsap.set(aboutImg, { x: 0 });
                            document.querySelector("#about .driver-image").classList.add("revealed-border");
                        }
                    });
                }
            }
        );
    }
    entranceTl.to("#about .animate-text", { y: 0, opacity: 1, stagger: 0.2 }, "<0.3");

    // --- 4. UNIVERZÁLIS SZEKCIÓ ANIMÁCIÓK ---
    const scrollSections = document.querySelectorAll('section:not(.manifesto-section):not(#about):not(.dec-v2-section):not(#the-decision):not(#learning-curve)');
    scrollSections.forEach(section => {
        const tl = gsap.timeline({
            scrollTrigger: { trigger: section, start: "top 95%", end: "bottom 20%", scrub: 1.2 }
        });
        const elements = section.querySelectorAll(".animate-text");
        if (elements.length > 0) {
            tl.to(elements, { y: 0, opacity: 1, stagger: 0.4, duration: 1.5, ease: "power4.out" }, 0);
        }
        const bgYear = section.querySelector(".background-year");
        if (bgYear) {
            gsap.set(bgYear, { xPercent: -50, yPercent: -50 });
            tl.to(bgYear, { yPercent: -70, ease: "none" }, 0);
        }
    });

    // --- 5. THE DECISION (TÜKRÖZÖTT MULTI-SPEED & DOUBLE CONNECTOR) ---
    const decV2 = document.querySelector('.dec-v2-section');
    if (decV2) {
        gsap.fromTo(".dec-animate", 
            { opacity: 0, y: 50 }, 
            { opacity: 1, y: 0, stagger: 0.1, duration: 1, ease: "power4.out", scrollTrigger: { trigger: decV2, start: "top 80%", once: true } }
        );

        const decTrig = { trigger: decV2, start: "top bottom", end: "bottom top", scrub: 1.2 };
        gsap.to(".dec-pos-right", { y: -250, scrollTrigger: decTrig });
        gsap.to(".dec-v2-image-wrap", { y: -120, scrollTrigger: decTrig });
        gsap.to(".dec-pos-left", { y: -750, scrollTrigger: decTrig });
        gsap.to(".dec-pos-bottom", { y: -300, scrollTrigger: decTrig });

        const yearBg = decV2.querySelector(".dec-bg-year");
        if (yearBg) {
            gsap.set(yearBg, { xPercent: -50, yPercent: -50 });
            gsap.to(yearBg, { yPercent: -110, scrollTrigger: decTrig });
        }

        const glows = document.querySelectorAll('.connector-glow');
        if (glows.length > 0) {
            glows.forEach(glow => {
                gsap.to(glow, { top: "100%", duration: 1.8, repeat: -1, ease: "none" });
            });
        }
    }

    // --- 6. WHO AM I MULTI-SPEED ---
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
        const aboutTrigger = { trigger: aboutSection, start: "top top", end: "bottom top", scrub: 1 };
        gsap.to(".block-facts", { y: 60, scrollTrigger: aboutTrigger });
        gsap.to(".block-motivation", { y: -700, scrollTrigger: aboutTrigger });
        gsap.to(".driver-image-wrapper", { y: -250, scrollTrigger: aboutTrigger });
        gsap.to(".block-process", { y: -400, scrollTrigger: aboutTrigger });
    }

    // --- 7. LEARNING CURVE ---
    const curveSection = document.querySelector('#learning-curve');
    const path = document.querySelector('#main-curve');
    if (path && curveSection) {
        const pathLength = path.getTotalLength();
        gsap.set(path, { strokeDasharray: pathLength, strokeDashoffset: pathLength });
        const tl = gsap.timeline({ scrollTrigger: { trigger: curveSection, start: "top top", end: "+=1200%", pin: true, scrub: 1 } });
        for (let i = 1; i <= 6; i++) {
            tl.to(path, { strokeDashoffset: pathLength - (pathLength * (i / 6)), duration: 1.5, ease: "power1.inOut" });
            tl.to(`.story-text:nth-child(${i})`, { opacity: 1, duration: 0.5 }, ">-0.3");
            tl.fromTo(`.story-img:nth-child(${i})`, { bottom: "-50%", opacity: 0, filter: "blur(20px)" }, { bottom: "5%", opacity: 1, filter: "blur(0px)", duration: 1.2, ease: "power2.out" }, "<");
            tl.to(`.story-img:nth-child(${i})`, { bottom: "40%", duration: 4, ease: "none" });
            tl.to(`.story-img:nth-child(${i})`, { bottom: "120%", opacity: 0, filter: "blur(30px)", duration: 1.5, ease: "power2.in" });
            tl.to(`.story-text:nth-child(${i})`, { opacity: 0, duration: 0.8, ease: "power1.in" }, "<");
        }
    }

    // --- 8. SEPARATOR ANIMÁCIÓK (FIXÁLT RÉSZ) ---
    
    // Telemetry Separator (Szaggatott vonalak mozgása + Scan bar)
    const telemetrySec = document.querySelector('.telemetry-separator-section');
    if (telemetrySec) {
        gsap.to(".dash-1", { x: -150, scrollTrigger: { trigger: telemetrySec, start: "top bottom", end: "bottom top", scrub: 0.5 } });
        gsap.to(".dash-3", { x: 150, scrollTrigger: { trigger: telemetrySec, start: "top bottom", end: "bottom top", scrub: 0.5 } });
        gsap.to(".scan-bar", { left: "120%", duration: 3, repeat: -1, ease: "none" });
    }

    // Speed Separator (Fénycsík átsuhanása)
    const speedSec = document.querySelector('.speed-separator-section');
    if (speedSec) {
        gsap.to(".pulse", { left: "130%", duration: 1.2, repeat: -1, repeatDelay: 0.5, ease: "power2.inOut" });
        gsap.to(".line-1", { x: 50, scrollTrigger: { trigger: speedSec, scrub: 1 } });
        gsap.to(".line-3", { x: -50, scrollTrigger: { trigger: speedSec, scrub: 1 } });
    }

    // --- 9. MANIFESZTO ---
    const manifestoSection = document.querySelector('.manifesto-section');
    if (manifestoSection) {
        const manifestoTl = gsap.timeline({ scrollTrigger: { trigger: manifestoSection, start: "top 90%", end: "top 10%", scrub: 1.5 } });
        manifestoTl.to(".man-text", { y: 0, opacity: 1, stagger: 0.4, duration: 2, ease: "power4.out" });
    }

    // --- 10. LOGÓ KATTINTÁS ---
    const logo = document.querySelector('.header-logo');
    if (logo) { logo.addEventListener('click', () => { window.location.href = 'test.html'; }); }
});

/**/

// Megvárjuk, amíg a DOM betölt
document.addEventListener('DOMContentLoaded', () => {
    const proofSection = document.querySelector('.proof-section');
    const cards = gsap.utils.toArray('.proof-card');
    const mainTitle = document.querySelector('.proof-main-title');

    if (proofSection && cards.length > 0) {
        // Alaphelyzet: Mindent messzire kihelyezünk
        gsap.set(cards, { opacity: 1, x: -2500, y: 0 });

        const tlProof = gsap.timeline({
            scrollTrigger: {
                trigger: proofSection,
                start: "top top",
                end: "+=1800%", // Kicsit hosszabb, hogy élvezhető legyen a flow
                pin: true,
                scrub: 1,
                anticipatePin: 1
            }
        });

        // 1. FÁZIS: A CÍM (Stílusos bevezető)
        tlProof.fromTo(mainTitle, 
            { opacity: 0, y: 50, scale: 0.8, filter: "blur(10px)" }, 
            { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 2.5, ease: "power4.out" }
        )
        .to(mainTitle, { opacity: 0, y: -100, scale: 1.2, duration: 1.5, ease: "power2.in" }, "+=1.2");

        // 2. FÁZIS: A "PASS-THROUGH" ÚTVONALAK
        // in: belépés | s: lassú szakasz kezdete | e: lassú szakasz vége | out: kilövés
        const paths = [
            // 1: BALRÓL érkezik -> JOBBRA távozik
            { in: {x: -2000, y: 0},   s: {x: -120, y: 0}, e: {x: 120, y: 0},   out: {x: 2000, y: 0} }, 
            // 2: FENTRŐL érkezik -> LENTRE távozik
            { in: {x: 0, y: -1500},  s: {x: 0, y: -100}, e: {x: 0, y: 100},   out: {x: 0, y: 1500} },  
            // 3: JOBBRÓL érkezik -> BALRA távozik
            { in: {x: 2000, y: 0},   s: {x: 120, y: 0},  e: {x: -120, y: 0},  out: {x: -2000, y: 0} }, 
            // 4: LENTRŐL érkezik -> FENTRE távozik
            { in: {x: 0, y: 1500},   s: {x: 0, y: 100},  e: {x: 0, y: -100},  out: {x: 0, y: -1500} }, 
            // 5: BAL-FENTRŐL érkezik -> JOBB-LENTRE távozik
            { in: {x: -1500, y: -1200}, s: {x: -80, y: -60}, e: {x: 80, y: 60}, out: {x: 1500, y: 1200} }, 
            // 6: JOBB-FENTRŐL érkezik -> BAL-LENTRE távozik (vagy középen megáll)
            { in: {x: 1500, y: -1200}, s: {x: 80, y: -60}, e: {x: 0, y: 0},    out: {x: 0, y: 0} }
        ];

        cards.forEach((card, i) => {
            const p = paths[i];

            // BEJÖVETEL (Gyorsan be a lassú zónába)
            if (i === 0) {
                tlProof.fromTo(card, 
                    { x: p.in.x, y: p.in.y }, 
                    { x: p.s.x, y: p.s.y, duration: 4, ease: "power3.out" }
                );
            }

            // LASSÚ KÚSZÁS (Egyenes vonalban a kijárat felé)
            tlProof.to(card, { 
                x: p.e.x, 
                y: p.e.y, 
                duration: 12, // Elég idő az olvasásra
                ease: "none" 
            });

            // "TOLÓ" VÁLTÁS
            if (i < cards.length - 1) {
                const nextCard = cards[i + 1];
                const nextP = paths[i + 1];
                const swapLabel = `swap_${i}`;

                tlProof.addLabel(swapLabel);

                // Aktuális GYORSÍT a kijárat felé
                tlProof.to(card, { 
                    x: p.out.x, 
                    y: p.out.y, 
                    duration: 3, 
                    ease: "power2.in" 
                }, swapLabel);

                // Következő BEÉRKEZIK a start-kúszó pontjára
                tlProof.fromTo(nextCard, 
                    { x: nextP.in.x, y: nextP.in.y }, 
                    { x: nextP.s.x, y: nextP.s.y, duration: 3, ease: "power3.out" }, 
                    swapLabel
                );
            }
        });

        // Utolsó kártya befejező animációja
        tlProof.to(cards[cards.length - 1], { 
            scale: 1.05, 
            filter: "brightness(1.2)", 
            duration: 2 
        }, ">");
    }
});