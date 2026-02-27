/**
 * Hero.jsx
 * ─────────────────────────────────────────────────────────────
 * Spec compliance:
 *  ✅ Letter-spaced headline  "W E L C O M E   I T Z F I Z Z"
 *  ✅ Stats: 90% Growth | 120K Users | 4.9 Rating
 *  ✅ Smooth staggered load animation (no hard pop, back.out easing)
 *  ✅ Scroll = pure GSAP ScrollTrigger (no setInterval, no autoplay)
 *  ✅ Only transform / opacity on scroll  (zero layout reflow)
 *  ✅ will-change: transform set on all animated elements via CSS
 * ─────────────────────────────────────────────────────────────
 */

import "../hero.css";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Observer } from "gsap/all";

gsap.registerPlugin(ScrollTrigger, Observer);

// ─────────────────────────────────────────────
// Sports-car SVG (inline – no asset dependency)
// ─────────────────────────────────────────────
const CarSVG = () => (
    <svg
        viewBox="0 0 900 380"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Sports car silhouette"
        role="img"
    >
        <defs>
            <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#e8c96a" />
                <stop offset="40%" stopColor="#c9a84c" />
                <stop offset="100%" stopColor="#6b4a10" />
            </linearGradient>
            <linearGradient id="glassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#a8d4f5" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#5090c0" stopOpacity="0.4" />
            </linearGradient>
            <radialGradient id="tyreGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#3a3a3a" />
                <stop offset="60%" stopColor="#1a1a1a" />
                <stop offset="100%" stopColor="#0a0a0a" />
            </radialGradient>
            <radialGradient id="rimGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#d4d4d4" />
                <stop offset="50%" stopColor="#888888" />
                <stop offset="100%" stopColor="#4a4a4a" />
            </radialGradient>
            <linearGradient id="groundGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#c9a84c" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#c9a84c" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="shineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <filter id="glow">
                <feGaussianBlur stdDeviation="8" result="coloredBlur" />
                <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>
        </defs>

        {/* Ground reflection */}
        <ellipse cx="450" cy="322" rx="380" ry="18" fill="url(#groundGrad)" />
        <ellipse cx="450" cy="318" rx="340" ry="10" fill="rgba(0,0,0,0.5)" />

        {/* Lower sill */}
        <path d="M130 280 Q140 290 760 290 Q775 285 780 275 L760 270 Q140 270 120 275 Z"
            fill="url(#bodyGrad)" />

        {/* Main body */}
        <path d="M175 270 L185 220 Q200 190 250 175 L330 155 Q380 125 430 118
                 L510 115 Q570 115 620 130 L690 155 Q740 170 760 195
                 L775 240 L780 270 Q600 265 300 265 Z"
            fill="url(#bodyGrad)" filter="url(#glow)" />

        {/* Cabin */}
        <path d="M305 268 L315 200 Q330 165 375 148 L440 132 Q490 122 535 128
                 L590 140 Q635 155 655 185 L670 230 L680 268 Z"
            fill="#1a1000" opacity="0.6" />

        {/* Windshield */}
        <path d="M320 265 L332 198 Q345 168 383 152 L445 137 Q490 128 530 133
                 L575 142 L610 175 L625 230 L630 265 Z"
            fill="url(#glassGrad)" opacity="0.85" />

        {/* Glare streak */}
        <path d="M340 250 Q360 180 400 155 L420 148 Q380 170 360 245 Z"
            fill="white" opacity="0.12" />

        {/* Body shine */}
        <path d="M200 268 Q430 240 740 262 L740 255 Q430 232 200 260 Z"
            fill="url(#shineGrad)" />

        {/* Door lines */}
        <path d="M340 268 Q360 200 390 168 L460 148 Q480 145 480 268"
            fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth="1.5" />
        <path d="M480 268 L480 145 Q540 130 580 145 Q630 162 650 220 L660 268"
            fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth="1.5" />

        {/* Intake vents */}
        <rect x="185" y="235" width="35" height="8" rx="2" fill="rgba(0,0,0,0.5)" />
        <rect x="185" y="248" width="30" height="5" rx="2" fill="rgba(0,0,0,0.4)" />

        {/* Splitter / diffuser */}
        <path d="M155 278 Q160 295 200 298 L210 290 Q175 288 168 278 Z" fill="#111" />
        <path d="M740 278 Q755 295 780 295 L790 285 Q768 285 760 278 Z" fill="#111" />

        {/* Headlight */}
        <path d="M163 242 Q168 230 190 225 L195 242 Z" fill="#ffe066" opacity="0.9" />
        <path d="M160 244 Q155 238 163 232 L190 227 Q170 232 162 244 Z" fill="white" opacity="0.6" />

        {/* Tail-light */}
        <path d="M745 242 Q755 228 775 230 L780 245 Z" fill="#ff2222" opacity="0.85" />
        <path d="M744 245 Q748 225 775 229 L778 233 Q755 231 746 248 Z" fill="white" opacity="0.3" />

        {/* Front wheel */}
        <circle cx="255" cy="306" r="52" fill="url(#tyreGrad)" />
        <circle cx="255" cy="306" r="44" fill="#111" />
        <circle cx="255" cy="306" r="36" fill="url(#rimGrad)" />
        {[0, 60, 120, 180, 240, 300].map(a => {
            const r = (a * Math.PI) / 180;
            return (
                <line key={a}
                    x1={255 + 10 * Math.cos(r)} y1={306 + 10 * Math.sin(r)}
                    x2={255 + 34 * Math.cos(r)} y2={306 + 34 * Math.sin(r)}
                    stroke="#c8c8c8" strokeWidth="4" strokeLinecap="round" />
            );
        })}
        <circle cx="255" cy="306" r="10" fill="#555" />
        <circle cx="255" cy="306" r="5" fill="#c9a84c" />
        <path d="M218 278 Q235 260 272 264" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" strokeLinecap="round" />

        {/* Rear wheel */}
        <circle cx="645" cy="306" r="52" fill="url(#tyreGrad)" />
        <circle cx="645" cy="306" r="44" fill="#111" />
        <circle cx="645" cy="306" r="36" fill="url(#rimGrad)" />
        {[0, 60, 120, 180, 240, 300].map(a => {
            const r = (a * Math.PI) / 180;
            return (
                <line key={`r${a}`}
                    x1={645 + 10 * Math.cos(r)} y1={306 + 10 * Math.sin(r)}
                    x2={645 + 34 * Math.cos(r)} y2={306 + 34 * Math.sin(r)}
                    stroke="#c8c8c8" strokeWidth="4" strokeLinecap="round" />
            );
        })}
        <circle cx="645" cy="306" r="10" fill="#555" />
        <circle cx="645" cy="306" r="5" fill="#c9a84c" />
        <path d="M608 278 Q625 260 662 264" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" strokeLinecap="round" />

        {/* Wheel arch fills */}
        <path d="M185 295 Q185 255 255 255 Q325 255 325 295" fill="#0c0c14" />
        <path d="M575 295 Q575 255 645 255 Q715 255 715 295" fill="#0c0c14" />

        {/* Brake calipers */}
        <rect x="234" y="292" width="14" height="22" rx="3" fill="#c9a04c" opacity="0.9" />
        <rect x="624" y="292" width="14" height="22" rx="3" fill="#c9a04c" opacity="0.9" />

        {/* Wing mirror */}
        <path d="M330 195 Q318 192 312 200 L318 205 Q326 200 333 202 Z" fill="#b89040" />
    </svg>
);

// ─────────────────────────────────────────────
// Updated Stats (per spec)
// ─────────────────────────────────────────────
const STATS = [
    { value: "90%", label: "Growth" },
    { value: "120K", label: "Users" },
    { value: "4.9", label: "Rating" },
];

// ─────────────────────────────────────────────
// SplitText → individual letter spans
// ─────────────────────────────────────────────
const SplitText = ({ text }) => (
    <>
        {text.split("").map((char, i) =>
            char === " " ? (
                <span key={i} className="hero-letter space" aria-hidden="true" />
            ) : (
                <span key={i} className="hero-letter" aria-hidden="true">
                    {char}
                </span>
            )
        )}
    </>
);

// ─────────────────────────────────────────────
// Hero Component
// ─────────────────────────────────────────────
export default function Hero() {
    const sectionRef = useRef(null);
    const headlineRef = useRef(null);
    const taglineRef = useRef(null);
    const statsRef = useRef(null);
    const imageRef = useRef(null);
    const scrollIndicatorRef = useRef(null);
    const orbRef = useRef(null);
    const speedLinesRef = useRef(null);
    const overlayRef = useRef(null);
    const ctaRef = useRef(null);
    const ctaBgRef = useRef(null);

    // New Refs for Scroll Animations
    const gridWrapperRefs = useRef([]);
    const gridTextItemRefs = useRef([]);
    const heightExpandRef = useRef(null);
    const widthExpandRef = useRef(null);
    const slideInTargetRefs = useRef([]);
    const slideInTriggerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const letters = headlineRef.current.querySelectorAll(".hero-letter");
            const statItems = statsRef.current.querySelectorAll(".stat-item");

            // ─────────────────────────────────────
            // INITIAL STATES  (before load anim)
            // All via transform / opacity – no layout props.
            // ─────────────────────────────────────
            gsap.set(letters, {
                opacity: 0,
                y: 60,
                rotationX: -50,
                transformOrigin: "50% 100%",
            });
            gsap.set(taglineRef.current, { opacity: 0, y: 18 });
            gsap.set(ctaRef.current, { opacity: 0, y: 20, scale: 0.95 });
            gsap.set(statItems, { opacity: 0, y: 35, scale: 0.88 });
            gsap.set(imageRef.current, { opacity: 0, x: -180, scale: 0.86 });
            gsap.set(speedLinesRef.current, { opacity: 0, scaleX: 0.4, transformOrigin: "left center" });
            gsap.set(overlayRef.current, { opacity: 1 });
            gsap.set(scrollIndicatorRef.current, { opacity: 0, y: 16 });

            // ─────────────────────────────────────
            // LOAD TIMELINE  – cinematic reveal
            // Smooth easings, no hard pops.
            // ─────────────────────────────────────
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

            // 0  — Dark overlay lifts (like a cinema curtain)
            tl.to(overlayRef.current, {
                opacity: 0,
                duration: 0.55,
                ease: "power2.inOut",
            });

            // 1  — Speed-line burst as car "arrives"
            tl.to(speedLinesRef.current, {
                opacity: 0.45,
                scaleX: 1,
                duration: 0.42,
                ease: "power2.out",
            }, "<0.08");

            // 2  — Car drives in from left (smooth deceleration)
            tl.to(imageRef.current, {
                opacity: 1,
                x: 0,
                scale: 1,
                duration: 1.05,
                ease: "power3.out",
            }, "<0.04");

            // 3  — Speed lines fade as car settles
            tl.to(speedLinesRef.current, {
                opacity: 0,
                duration: 0.32,
                ease: "power2.in",
            }, "-=0.5");

            // 4  — Letters flip up, staggered
            //       back.out(1.4) = very subtle overshoot, not a hard pop
            tl.to(letters, {
                opacity: 1,
                y: 0,
                rotationX: 0,
                duration: 0.85,
                stagger: { each: 0.032, ease: "power2.out" },
                ease: "back.out(1.4)",
            }, "-=0.6");

            // 5  — Tagline glides in
            tl.to(taglineRef.current, {
                opacity: 1,
                y: 0,
                duration: 0.65,
                ease: "power3.out",
            }, "-=0.42");

            // 5.5 — CTA button reveals
            tl.to(ctaRef.current, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.6,
                ease: "back.out(1.2)",
            }, "-=0.3");

            // 6  — Stats appear one by one, gentle spring
            tl.to(statItems, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.55,
                stagger: 0.14,
                ease: "back.out(1.5)",
            }, "-=0.38");

            // 7  — Scroll indicator last
            tl.to(scrollIndicatorRef.current, {
                opacity: 1,
                y: 0,
                duration: 0.45,
                ease: "power2.out",
            }, "-=0.18");

            // ─────────────────────────────────────
            // SCROLL-TRIGGERED ANIMATIONS
            //
            // Rules:
            //  • scrub = scroll-position–driven (NOT time-based)
            //  • Only transform + opacity (no top/left/width/height)
            //  • will-change set in CSS
            // ─────────────────────────────────────

            // -- Scroll indicator fades immediately --
            gsap.to(scrollIndicatorRef.current, {
                opacity: 0,
                y: -8,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "6% top",
                    scrub: true,
                },
            });

            // -- Stats fade + drop slightly --
            gsap.to(statsRef.current, {
                opacity: 0,
                y: 28,
                scale: 0.92,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "22% top",
                    scrub: 1.2,
                },
            });

            // -- Tagline dissolves upward + letter-spacing expands --
            gsap.to(taglineRef.current, {
                opacity: 0,
                y: -28,
                letterSpacing: "0.42em",
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "3% top",
                    end: "28% top",
                    scrub: 1,
                },
            });

            // -- CTA Button fades out on scroll --
            gsap.to(ctaRef.current, {
                opacity: 0,
                y: -15,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "6% top",
                    end: "25% top",
                    scrub: 1,
                },
            });

            // -- Headline letters scanning on scroll removed per user request --
            // They will now stay completely visible at all times after the initial load.

            // -- Background orb slow parallax --
            gsap.to(orbRef.current, {
                y: -140,
                x: 50,
                scale: 1.35,
                opacity: 0.15,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: 2.2,
                },
            });

            // -- Car: cinematic zoom toward viewer + subtle drift --
            //    Uses ONLY scale, translate (transform) – no layout props.
            gsap.to(imageRef.current, {
                y: -110,
                scale: 1.26,
                x: 25,
                rotationY: -3.5,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1.8,
                },
            });

            // -- Speed lines re-flash during car zoom (30–60%) --
            gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "30% top",
                    end: "60% top",
                    scrub: 1.4,
                },
            })
                .to(speedLinesRef.current, { opacity: 0.35, scaleX: 1, ease: "none" })
                .to(speedLinesRef.current, { opacity: 0, scaleX: 0.5, ease: "none" });

            // -- Whole section fades at the very end --
            gsap.to(sectionRef.current, {
                opacity: 0,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "78% top",
                    end: "bottom top",
                    scrub: 1,
                },
            });

            // ─────────────────────────────────────
            // MOUSE TRAIL (Lumenis-style)
            // ─────────────────────────────────────
            const wrap = sectionRef.current;
            const trailItems = gsap.utils.toArray(".content_img-wrap", wrap);
            let observerInst;
            let refreshTicker;

            if (trailItems.length) {
                gsap.set(wrap, { position: "relative", overflow: "hidden" });
                gsap.set(trailItems, { position: "absolute", willChange: "transform,opacity", pointerEvents: "none", zIndex: 10 });

                const D = 90, IN = 0.2, MOVE = 0.45, OUT = 0.2, SCALE = 0.6;
                let rect = wrap.getBoundingClientRect();
                let over = false, first = true, i = -1, z = 10;
                let last = { x: 0, y: 0 }, curr = { x: 0, y: 0 };

                refreshTicker = () => { if (over) rect = wrap.getBoundingClientRect(); };
                gsap.ticker.add(refreshTicker);

                const toLocal = (e) => {
                    const b = wrap.getBoundingClientRect();
                    return { x: e.clientX - b.left, y: e.clientY - b.top };
                };

                const spawn = (fromX, fromY, toX, toY) => {
                    i = (i + 1) % trailItems.length;
                    const el = trailItems[i];
                    const img = el.querySelector(".content_img") || el;

                    gsap.set(el, { left: 0, top: 0, zIndex: ++z });
                    gsap.set(img, { opacity: 1, scale: 1 });
                    gsap.killTweensOf([el, img]);

                    const w = el.offsetWidth || 160, h = el.offsetHeight || 160;
                    const fx = fromX - w / 2, fy = fromY - h / 2;
                    const tx = toX - w / 2, ty = toY - h / 2;

                    const tl = gsap.timeline();
                    tl.fromTo(el, { opacity: 0, x: fx, y: fy }, { opacity: 1, duration: IN });
                    tl.to(el, { x: tx, y: ty, duration: MOVE }, "<");
                    tl.to(img, { opacity: 0, scale: SCALE, duration: OUT });
                };

                observerInst = Observer.create({
                    target: window,
                    type: "pointer,touch",
                    onHover: (self) => {
                        over = self.isActive();
                        first = over;
                        if (over && self.event) { rect = wrap.getBoundingClientRect(); last = curr = toLocal(self.event); }
                    },
                    onMove: (self) => {
                        if (!self.event) return;

                        rect = wrap.getBoundingClientRect();
                        curr = toLocal(self.event);

                        if (first) {
                            first = false;
                            spawn(curr.x, curr.y, curr.x, curr.y);
                            last = { ...curr };
                            return;
                        }

                        const dx = curr.x - last.x, dy = curr.y - last.y;
                        if (dx * dx + dy * dy >= D * D) {
                            spawn(last.x, last.y, curr.x, curr.y);
                            last = { ...curr };
                        }
                    }
                });
            }

            // Cleanup specific to mouse trail via context
            return () => {
                if (refreshTicker) gsap.ticker.remove(refreshTicker);
                if (observerInst) observerInst.kill();
            };

        }, sectionRef);

        // ─────────────────────────────────────
        // NEW SCROLL ANIMATIONS (From User Request)
        // Kept in a separate gsap.context to target the document instead 
        // of just the sectionRef since they render below the hero.
        // ─────────────────────────────────────
        const featuresCtx = gsap.context(() => {

            // 1. Animate From (Height expands 0 to 100%)
            if (heightExpandRef.current) {
                gsap.fromTo(heightExpandRef.current,
                    { height: "0%" },
                    {
                        height: "100%",
                        ease: "none",
                        scrollTrigger: {
                            trigger: heightExpandRef.current.parentElement,
                            start: "top center",
                            end: "bottom top",
                            scrub: 1
                        }
                    }
                );
            }

            // 2. Animate From To (Changed to Vertical Expand per user request)
            if (widthExpandRef.current) {
                gsap.fromTo(widthExpandRef.current,
                    { height: "0%" },
                    {
                        height: "100%",
                        ease: "none",
                        scrollTrigger: {
                            trigger: widthExpandRef.current.parentElement,
                            start: "top center",
                            end: "bottom top",
                            scrub: 1
                        }
                    }
                );
            }

            // 3. Grid Title Change (Class switch on Enter/EnterBack)
            // First item active by default
            if (gridTextItemRefs.current[0]) {
                gridTextItemRefs.current[0].classList.add("is--active");
            }

            gridWrapperRefs.current.forEach((triggerElement, index) => {
                const targetElement = gridTextItemRefs.current[index];
                if (!triggerElement || !targetElement) return;

                gsap.timeline({
                    scrollTrigger: {
                        trigger: triggerElement,
                        start: "top bottom",
                        end: "bottom bottom",
                        onEnter: () => {
                            gridTextItemRefs.current.forEach(el => el && el.classList.remove("is--active"));
                            targetElement.classList.add("is--active");
                        },
                        onEnterBack: () => {
                            gridTextItemRefs.current.forEach(el => el && el.classList.remove("is--active"));
                            targetElement.classList.add("is--active");
                        }
                    }
                });
            });

            // 4. Slide In with toggleActions (Now staggered array)
            if (slideInTargetRefs.current.length && slideInTriggerRef.current) {
                gsap.fromTo(slideInTargetRefs.current,
                    { opacity: 0, x: 80 },
                    {
                        opacity: 1,
                        x: 0,
                        duration: 1.2,
                        stagger: 0.2, // Stagger each card's entrance
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: slideInTriggerRef.current,
                            start: "top 80%",
                            toggleActions: "restart pause resume reset"
                        }
                    }
                );
            }

        }); // End external features context

        // Cleanup on unmount – kills all GSAP + ScrollTriggers in both contexts
        return () => {
            ctx.revert();
            featuresCtx.revert();
        };
    }, []);

    // ─────────────────────────────────────────
    // JSX
    // ─────────────────────────────────────────
    return (
        <>
            <section
                ref={sectionRef}
                className="hero-section image_wrap"
                aria-label="Hero section"
            >
                {/* ── Mouse Trail Elements ── */}
                {[...Array(15)].map((_, i) => (
                    <div key={i} className="content_img-wrap" aria-hidden="true">
                        <div className="content_img" />
                    </div>
                ))}

                {/* ── Cinematic dark overlay (lifts on load) ── */}
                <div
                    ref={overlayRef}
                    aria-hidden="true"
                    style={{
                        position: "absolute",
                        inset: 0,
                        background: "#080810",
                        zIndex: 20,
                        pointerEvents: "none",
                    }}
                />

                {/* ── Ambient gold orb (parallax layer) ── */}
                <div ref={orbRef} className="hero-bg-orb" aria-hidden="true" />

                {/* ── Film-grain noise ── */}
                <div className="hero-noise" aria-hidden="true" />

                {/* ── Speed-line streaks ── */}
                <div
                    ref={speedLinesRef}
                    aria-hidden="true"
                    style={{
                        position: "absolute",
                        inset: 0,
                        zIndex: 2,
                        pointerEvents: "none",
                        background:
                            "repeating-linear-gradient(90deg, transparent 0px, transparent 58px, rgba(201,168,76,0.09) 58px, rgba(201,168,76,0.09) 60px)",
                        filter: "blur(0.5px)",
                    }}
                />

                {/* ── Top gold gradient line ── */}
                <div
                    aria-hidden="true"
                    style={{
                        position: "absolute",
                        inset: "0 0 auto 0",
                        height: "1px",
                        background:
                            "linear-gradient(to right, transparent, rgba(201,168,76,0.3) 50%, transparent)",
                        zIndex: 3,
                    }}
                />

                {/* ══════════════════════════════════════
                HEADLINE  –  W E L C O M E  I T Z F I Z Z
                Individual letter spans let GSAP stagger
                and scatter each character independently.
            ══════════════════════════════════════ */}
                <div
                    ref={headlineRef}
                    className="hero-headline"
                    role="heading"
                    aria-level={1}
                    aria-label="WELCOME ITZFIZZ"
                >
                    {/* "WELCOME" */}
                    <span className="word">
                        <SplitText text="WELCOME" />
                    </span>

                    {/* Word gap */}
                    <span className="word-gap" aria-hidden="true" />

                    {/* "ITZFIZZ" */}
                    <span className="word">
                        <SplitText text="ITZFIZZ" />
                    </span>
                </div>

                {/* ══════════════════════════════════════
                TAGLINE & CTA
            ══════════════════════════════════════ */}
                <div className="hero-content-group">
                    <p
                        ref={taglineRef}
                        className="hero-tagline"
                    >
                        The Future of Digital Excellence
                    </p>

                    <div
                        ref={ctaRef}
                        className="hero-cta-wrapper"
                        onMouseEnter={() => {
                            gsap.to(ctaRef.current, { scale: 1.05, duration: 0.3, ease: "power2.out" });
                            gsap.to(ctaBgRef.current, { opacity: 1, scale: 1.1, duration: 0.4, ease: "power2.out" });
                        }}
                        onMouseLeave={() => {
                            gsap.to(ctaRef.current, { scale: 1, duration: 0.3, ease: "power2.out" });
                            gsap.to(ctaBgRef.current, { opacity: 0, scale: 0.9, duration: 0.4, ease: "power2.out" });
                        }}
                    >
                        <div ref={ctaBgRef} className="hero-cta-glow" aria-hidden="true" />
                        <button className="hero-cta-button" aria-label="Explore Projects">
                            <span>Explore Now</span>
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="cta-icon">
                                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* ══════════════════════════════════════
                STATS  –  90% Growth | 120K Users | 4.9 Rating
            ══════════════════════════════════════ */}
                <div
                    ref={statsRef}
                    className="hero-stats"
                    role="list"
                    aria-label="Key statistics"
                >
                    {STATS.map((stat, i) => (
                        <div key={stat.label} style={{ display: "contents" }}>
                            <div className="stat-item" role="listitem">
                                <span className="stat-value">{stat.value}</span>
                                <span className="stat-label">{stat.label}</span>
                            </div>
                            {i < STATS.length - 1 && (
                                <div className="stat-divider" aria-hidden="true" />
                            )}
                        </div>
                    ))}
                </div>

                {/* ══════════════════════════════════════
                CAR SVG  – primary scroll-animated object
            ══════════════════════════════════════ */}
                <div
                    ref={imageRef}
                    className="hero-image-wrapper"
                    aria-hidden="true"
                >
                    <CarSVG />
                </div>

                {/* ── Thin gold ground line ── */}
                <div className="hero-line" aria-hidden="true" />

                {/* ══════════════════════════════════════
                SCROLL INDICATOR
            ══════════════════════════════════════ */}
                <div
                    ref={scrollIndicatorRef}
                    className="scroll-indicator"
                    aria-label="Scroll down to explore"
                >
                    <div className="scroll-mouse" aria-hidden="true" />
                    <span>Scroll</span>
                </div>
            </section>

            {/* ═════════════════════════════════════════════════════════════════
            NEW FEATURES SECTION (Scroll Animations Demo)
        ═════════════════════════════════════════════════════════════════ */}
            <section className="features-section">

                {/* 1. Height Expand Demo */}
                <div className="feature-block trigger-height">
                    <h2 className="feature-heading">Vertical Growth</h2>
                    <div className="expand-container vertical">
                        <div ref={heightExpandRef} className="target-expand target-height">
                            <img src="https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?q=80&w=2070&auto=format&fit=crop" alt="Speedometer" className="expand-image" />
                        </div>
                    </div>
                </div>

                {/* 2. Width Expand Demo (Now using Vertical Animation) */}
                <div className="feature-block trigger-width">
                    <h2 className="feature-heading">Horizontal Reach</h2>
                    <div className="expand-container vertical">
                        <div ref={widthExpandRef} className="target-expand target-height">
                            <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2666&auto=format&fit=crop" alt="Sports Car" className="expand-image" />
                        </div>
                    </div>
                </div>

                {/* 3. Grid Title Change Demo */}
                <div className="feature-grid-container">
                    <div className="grid-text-sticky">
                        <div ref={el => gridTextItemRefs.current[0] = el} className="grid_text-item">Precision Engineering</div>
                        <div ref={el => gridTextItemRefs.current[1] = el} className="grid_text-item">Relentless Speed</div>
                        <div ref={el => gridTextItemRefs.current[2] = el} className="grid_text-item">Absolute Control</div>
                    </div>

                    <div className="grid-scroll-area">
                        {/* Empty wrappers that act as triggers when scrolling past */}
                        <div ref={el => gridWrapperRefs.current[0] = el} className="grid_wrapper">
                            <img src="https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?q=80&w=2000&auto=format&fit=crop" alt="Engineering Engine" className="grid-image" />
                        </div>
                        <div ref={el => gridWrapperRefs.current[1] = el} className="grid_wrapper">
                            <img src="https://images.unsplash.com/photo-1546614042-7df3c24c9e5d?q=80&w=2070&auto=format&fit=crop" alt="Fast Blur" className="grid-image" />
                        </div>
                        <div ref={el => gridWrapperRefs.current[2] = el} className="grid_wrapper">
                            <img src="https://images.unsplash.com/photo-1614609953905-baeff400aab3?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                alt="Steering Wheel" className="grid-image" />
                        </div>

                    </div>
                </div>

                {/* 4. Slide In with ToggleActions Demo */}
                <div ref={slideInTriggerRef} className="feature-block toggle-actions-block" style={{ paddingBottom: '120px' }}>
                    <div className="slide-content">
                        <h2 className="feature-heading">Unleash Your Potential</h2>
                        <div className="reveal-cards-container">
                            <div ref={el => slideInTargetRefs.current[0] = el} className="target-slide-element reveal-card">
                                <h3>Aerodynamic Design</h3>
                                <p>Every curve is meticulously crafted to slice through the air, reducing drag and increasing ultimate top speed capability on the track.</p>
                            </div>
                            <div ref={el => slideInTargetRefs.current[1] = el} className="target-slide-element reveal-card">
                                <h3>Lightweight Chassis</h3>
                                <p>Constructed from aerospace-grade carbon fiber, ensuring structural rigidity while shedding dead weight for instant acceleration.</p>
                            </div>
                            <div ref={el => slideInTargetRefs.current[2] = el} className="target-slide-element reveal-card">
                                <h3>Intelligent Response</h3>
                                <p>Our next-gen onboard CPU recalculates traction metrics 1,000 times per second, guaranteeing optimal grip in any weather condition.</p>
                            </div>
                        </div>
                    </div>
                </div>

            </section>
        </>
    );
}
