"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Experiences from "@/components/home/Experiences";
import Gallery from "@/components/home/Gallery";
import BookingEnquiry from "@/components/home/BookingEnquiry";

import Rooms from "@/components/rooms/Rooms";

const COLLAGE_TILES = [
  {
    src: "/images/rooms/deluxe-room.jpg",
    alt: "Origo Deluxe Room",
    label: "01 · SUITE",
  },
  {
    src: "/images/amenities/reception.jpg",
    alt: "Origo Reception",
    label: "02 · ARRIVAL",
  },
  {
    src: "/images/amenities/convenience.jpg",
    alt: "Origo Comforts",
    label: "03 · SANCTUARY",
  },
  {
    src: "/images/amenities/dining.jpg",
    alt: "Origo Dining",
    label: "04 · TABLE",
  },
];

export default function Home() {
  const [hasMounted, setHasMounted] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [visibleCount, setVisibleCount] = useState(0);
  const skipTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setHasMounted(true);

    let hasVisited = false;
    try {
      hasVisited = Boolean(sessionStorage.getItem("origoWelcomeSeen"));
    } catch {
      hasVisited = false;
    }

    if (!hasVisited) {
      setShowWelcome(true);
    }
  }, []);

  useEffect(() => {
    if (!showWelcome) return;

    setIsExiting(false);
    setVisibleCount(1);

    const timers = [
      setTimeout(() => setVisibleCount(2), 550),
      setTimeout(() => setVisibleCount(3), 1100),
      setTimeout(() => setVisibleCount(4), 1650),
      setTimeout(() => setIsExiting(true), 3400),
      setTimeout(() => {
        try {
          sessionStorage.setItem("origoWelcomeSeen", "true");
        } catch {}
        setShowWelcome(false);
        requestAnimationFrame(() => ScrollTrigger.refresh());
      }, 4500),
    ];

    return () => timers.forEach(clearTimeout);
  }, [showWelcome]);

  useEffect(() => {
    return () => {
      if (skipTimer.current) clearTimeout(skipTimer.current);
    };
  }, []);

  const handleSkip = () => {
    if (isExiting) return;
    setIsExiting(true);
    try {
      sessionStorage.setItem("origoWelcomeSeen", "true");
    } catch {
      // ignore storage restrictions
    }

    skipTimer.current = setTimeout(() => {
      setShowWelcome(false);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, 1050);
  };
const [mounted, setMounted] = useState(false);

useEffect(() => {
  setMounted(true);
}, []);
  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#EAE5DC] text-[#292923]">
      {/* Existing Homepage */}
      <Header />
      <Hero introStage={isExiting ? "exit" : "brand"} />
      <About />
      <Rooms />
      <Experiences />
      <Gallery />
      <BookingEnquiry />
      <Footer />

      {/* ORIGO Sequential Collage + Choreography Exit Intro */}
      {hasMounted && showWelcome && (
        <section
          aria-label="Welcome to Origo"
          className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#121210] ${
            isExiting ? "welcome-portal-exit pointer-events-none" : ""
          }`}
        >
          {/* Ambient radial glow behind centerpiece */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,203,180,0.16)_0%,rgba(18,18,16,0.94)_72%)]" />

          {/* 2x2 Sequential Collage Frame */}
          <div
            className={`collage-frame relative grid h-[74vh] w-[90vw] max-w-4xl grid-cols-2 grid-rows-2 gap-3 sm:gap-4 md:h-[78vh] ${
              isExiting ? "collage-frame-exit" : ""
            }`}
          >
            {COLLAGE_TILES.map((tile, idx) => {
              const isShown = idx < visibleCount;
              return (
<div
  key={tile.src}
  className={`relative overflow-hidden rounded-md border border-[#F4EFE5]/10 bg-[#22221E] transition-all duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
    mounted && isShown
      ? "translate-y-0 scale-100 opacity-100"
      : "translate-y-6 scale-[0.96] opacity-0"
  }`}
  style={{
    clipPath:
      mounted && isShown
        ? "inset(0% 0% 0% 0% round 6px)"
        : "inset(14% 0% 0% 0% round 6px)",
  }}
>
  <Image
    src={tile.src}
    alt={tile.alt}
    fill
    priority={idx === 0}
    sizes="(max-width: 768px) 45vw, 420px"
    className={`object-cover transition-transform duration-[2200ms] ease-out ${
      mounted && isShown ? "scale-100" : "scale-110"
    }`}
  />
  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-black/25" />
  <span className="pointer-events-none absolute bottom-3 left-3 text-[9px] uppercase tracking-[0.28em] text-[#DCCBB4]/90">
    {tile.label}
  </span>
</div>
              );
            })}

            {/* Center ORIGO Brand + Loading (lifts & fades first on exit) */}
            <div
              className={`pointer-events-none absolute left-1/2 top-1/2 z-20 flex w-[min(86vw,380px)] -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-2xl border border-[#DCCBB4]/35 bg-[#141412]/80 px-7 py-6 text-center shadow-2xl backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isExiting
                  ? "-translate-y-[62%] scale-95 opacity-0"
                  : "translate-y-[-50%] scale-100 opacity-100"
              }`}
            >
              <p className="text-[10px] uppercase tracking-[0.45em] text-[#DCCBB4]">
                WELCOME TO
              </p>

              <h1 className="mt-1.5 font-serif text-5xl tracking-[0.24em] text-[#F4EFE5] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] sm:text-6xl">
                ORIGO
              </h1>

              <p className="mt-2 text-[9px] uppercase tracking-[0.32em] text-[#F4EFE5]/70">
                A PLACE TO FEEL AT HOME
              </p>

              <div className="mt-5 flex w-44 flex-col items-center gap-2">
                <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#F4EFE5]/15">
                  <div className="origo-loader-bar h-full w-full origin-left bg-[#DCCBB4]" />
                </div>
                <span className="text-[9px] uppercase tracking-[0.38em] text-[#DCCBB4]">
                  LOADING
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            disabled={isExiting}
            className="absolute bottom-7 right-7 z-30 rounded-full border border-[#F4EFE5]/20 bg-black/35 px-4 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[#F4EFE5]/85 backdrop-blur-sm transition-opacity hover:opacity-60 disabled:opacity-0"
          >
            Skip Intro
          </button>
        </section>
      )}

      <style jsx global>{`
        .origo-loader-bar {
          transform: scaleX(0.08);
          animation: origoProgress 3100ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes origoProgress {
          0% {
            transform: scaleX(0.08);
          }
          55% {
            transform: scaleX(0.68);
          }
          100% {
            transform: scaleX(1);
          }
        }

        .collage-frame-exit {
          animation: collageMergeAndOpen 1250ms cubic-bezier(0.76, 0, 0.24, 1)
            forwards;
        }

        @keyframes collageMergeAndOpen {
          0% {
            gap: 1rem;
            transform: scale(1);
            clip-path: inset(0% 0% 0% 0% round 0px);
            opacity: 1;
          }
          28% {
            gap: 0px;
            transform: scale(1.03);
            clip-path: inset(0% 0% 0% 0% round 0px);
            opacity: 1;
          }
          100% {
            gap: 0px;
            transform: scale(1.24);
            clip-path: inset(48% 48% 48% 48% round 999px);
            opacity: 0;
          }
        }

        .welcome-portal-exit {
          animation: welcomePortalFade 1250ms cubic-bezier(0.76, 0, 0.24, 1)
            forwards;
        }

        @keyframes welcomePortalFade {
          0% {
            opacity: 1;
            backdrop-filter: blur(0px);
          }
          65% {
            opacity: 1;
            backdrop-filter: blur(2px);
          }
          100% {
            opacity: 0;
            backdrop-filter: blur(0px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .origo-loader-bar,
          .collage-frame-exit,
          .welcome-portal-exit {
            animation-duration: 0.01ms !important;
            animation-delay: 0ms !important;
          }
        }
      `}</style>
    </main>
  );
}