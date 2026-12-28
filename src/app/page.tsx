
// "use client";

// import { useEffect, useState } from "react";

// import Header from "@/components/layout/Header";
// import Footer from "@/components/layout/Footer";

// import Hero from "@/components/home/Hero";
// import About from "@/components/home/About";
// import Experiences from "@/components/home/Experiences";
// import Gallery from "@/components/home/Gallery";
// import BookingEnquiry from "@/components/home/BookingEnquiry";

// import Rooms from "@/components/rooms/Rooms";

// export default function Home() {
//   const [showWelcome, setShowWelcome] = useState(false);
//   const [introStage, setIntroStage] = useState("brand");

//   useEffect(() => {
//     const hasVisited = sessionStorage.getItem("origoWelcomeSeen");

//     if (hasVisited) return;

//     setShowWelcome(true);

//     // Start the home page reveal
//     const exitTimer = setTimeout(() => {
//       setIntroStage("exit");
//     }, 3200);

//     // Finish the welcome animation
//     const finishTimer = setTimeout(() => {
//       sessionStorage.setItem("origoWelcomeSeen", "true");
//       setShowWelcome(false);
//     }, 4700);

//     return () => {
//       clearTimeout(exitTimer);
//       clearTimeout(finishTimer);
//     };
//   }, []);

//   const handleSkip = () => {
//     sessionStorage.setItem("origoWelcomeSeen", "true");
//     setIntroStage("exit");

//     setTimeout(() => {
//       setShowWelcome(false);
//     }, 1500);
//   };

//   return (
//     <main className="relative min-h-screen overflow-hidden bg-[#EAE5DC] text-[#292923]">

//       {/* Existing Homepage */}
//       <Header />
//       <Hero introStage={introStage} />
//       <About />
//       <Rooms />
//       <Experiences />
//       <Gallery />
//       <BookingEnquiry />
//       <Footer />

//       {/* Single Welcome Screen */}
//       {showWelcome && (
//         <section
//           className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#EAE5DC] ${
//             introStage === "exit" ? "welcome-exit" : ""
//           }`}
//         >

//           {/* ORIGO Brand */}
//           <div className="flex flex-col items-center text-center">

//             <p className="mb-6 text-xs uppercase tracking-[0.5em] text-[#667253] welcome-subtitle">
//               WELCOME TO
//             </p>

//             <h1
//               aria-label="ORIGO"
//               className="flex overflow-hidden font-serif text-7xl tracking-[0.18em] text-[#292923] md:text-9xl"
//             >
//               {["O", "R", "I", "G", "O"].map((letter, index) => (
//                 <span
//                   key={index}
//                   className="origo-letter"
//                   style={{ animationDelay: `${index * 180}ms` }}
//                 >
//                   {letter}
//                 </span>
//               ))}
//             </h1>

//             <div className="mx-auto mt-7 h-px w-16 bg-[#858B72] welcome-line" />

//             <p className="mt-6 text-xs uppercase tracking-[0.3em] text-[#667253] welcome-subtitle">
//               A PLACE TO FEEL AT HOME
//             </p>

//           </div>

//           {/* Skip Intro */}
//           <button
//             onClick={handleSkip}
//             className="absolute bottom-8 right-8 border-b border-[#292923]/50 pb-1 text-xs uppercase tracking-[0.2em] text-[#292923] transition-opacity hover:opacity-50"
//           >
//             Skip Intro
//           </button>

//         </section>
//       )}

//       {/* Animation Styles */}
//       <style jsx global>{`
//         .origo-letter {
//           display: inline-block;
//           opacity: 0;
//           transform: translateY(-120%);
//           animation: letterDrop 850ms
//             cubic-bezier(0.16, 1, 0.3, 1) forwards;
//         }

//         @keyframes letterDrop {
//           0% {
//             opacity: 0;
//             transform: translateY(-120%);
//           }

//           75% {
//             opacity: 1;
//             transform: translateY(12%);
//           }

//           100% {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .welcome-subtitle {
//           opacity: 0;
//           animation: subtitleReveal 800ms ease-out 400ms forwards;
//         }

//         .welcome-line {
//           transform: scaleX(0);
//           transform-origin: center;
//           animation: lineReveal 700ms ease-out 1300ms forwards;
//         }

//         @keyframes subtitleReveal {
//           from {
//             opacity: 0;
//             transform: translateY(10px);
//           }

//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes lineReveal {
//           to {
//             transform: scaleX(1);
//           }
//         }

//         .welcome-exit {
//           animation: welcomePageExit 1500ms
//             cubic-bezier(0.76, 0, 0.24, 1) forwards;
//           pointer-events: none;
//         }

//         @keyframes welcomePageExit {
//           0% {
//             clip-path: inset(0 0 0 0);
//             transform: scale(1);
//           }

//           100% {
//             clip-path: inset(0 0 100% 0);
//             transform: scale(1.02);
//           }
//         }
//       `}</style>

//     </main>
//   );
// }







"use client";

import { useEffect, useRef, useState } from "react";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Experiences from "@/components/home/Experiences";
import Gallery from "@/components/home/Gallery";
import BookingEnquiry from "@/components/home/BookingEnquiry";

import Rooms from "@/components/rooms/Rooms";
import StayAtGlance from "@/components/home/StayAtGlance";
export default function Home() {
  const [showWelcome, setShowWelcome] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const skipTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const hasVisited = sessionStorage.getItem("origoWelcomeSeen");

    if (hasVisited) return;

    setShowWelcome(true);

    // Begin the transition after the brand introduction
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
    }, 3400);

    // Remove the welcome screen after the transition
    const finishTimer = setTimeout(() => {
      sessionStorage.setItem("origoWelcomeSeen", "true");
      setShowWelcome(false);
    }, 4900);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(finishTimer);

      if (skipTimer.current) {
        clearTimeout(skipTimer.current);
      }
    };
  }, []);

  const handleSkip = () => {
    if (isExiting) return;

    setIsExiting(true);
    sessionStorage.setItem("origoWelcomeSeen", "true");

    skipTimer.current = setTimeout(() => {
      setShowWelcome(false);
    }, 1500);
  };

  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#EAE5DC] text-[#292923]">

      {/* Existing Homepage */}
      <Header />
      <Hero introStage={isExiting ? "exit" : "brand"} />
      <About />
      <Rooms />

      {/* <StayAtGlance /> */}

      <Experiences />
      <Gallery />
      <BookingEnquiry />
      <Footer />

      {/* ORIGO Welcome Introduction */}
      {showWelcome && (
        <section
          className={`welcome-screen fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#EAE5DC] ${isExiting ? "welcome-screen-exit" : ""
            }`}
        >
          <div
            className={`welcome-content flex flex-col items-center px-6 text-center ${isExiting ? "welcome-content-exit" : ""
              }`}
          >
            <p className="welcome-caption mb-8 text-[10px] uppercase tracking-[0.55em] text-[#667253] md:text-xs">
              WELCOME TO
            </p>

            <h1
              aria-label="ORIGO"
              className="flex items-center justify-center gap-[0.04em] overflow-hidden font-serif text-7xl tracking-[0.12em] text-[#292923] sm:text-8xl md:text-9xl"
            >
              {["O", "R", "I", "G", "O"].map((letter, index) => (
                <span
                  key={index}
                  className="welcome-letter"
                  style={{
                    animationDelay: `${index * 160}ms`,
                  }}
                >
                  {letter}
                </span>
              ))}
            </h1>

            <p className="welcome-tagline mt-7 text-[10px] uppercase tracking-[0.3em] text-[#667253] md:text-xs">
              A PLACE TO FEEL AT HOME
            </p>
          </div>

          <button
            onClick={handleSkip}
            disabled={isExiting}
            className="absolute bottom-9 right-8 text-[10px] uppercase tracking-[0.2em] text-[#292923]/70 transition-opacity hover:opacity-40 disabled:opacity-0"
          >
            Skip Intro
          </button>
        </section>
      )}

      <style jsx global>{`
        .welcome-letter {
          display: inline-block;
          opacity: 0;
          transform: translate3d(0, -110%, 0);
          animation: welcomeLetterDrop 900ms
            cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes welcomeLetterDrop {
          0% {
            opacity: 0;
            transform: translate3d(0, -110%, 0);
          }

          75% {
            opacity: 1;
            transform: translate3d(0, 8%, 0);
          }

          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        .welcome-caption,
        .welcome-tagline {
          opacity: 0;
          animation: welcomeTextReveal 900ms ease-out forwards;
        }

        .welcome-caption {
          animation-delay: 350ms;
        }

        .welcome-tagline {
          animation-delay: 1200ms;
        }

        @keyframes welcomeTextReveal {
          from {
            opacity: 0;
            transform: translateY(12px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Clean cinematic reveal of the existing homepage */
        .welcome-screen {
          transform: translateY(0);
          will-change: transform;
        }

        .welcome-screen-exit {
          animation: welcomeScreenReveal 1500ms
            cubic-bezier(0.77, 0, 0.175, 1) forwards;
          pointer-events: none;
        }

        .welcome-content-exit {
          animation: welcomeContentFade 500ms ease-out forwards;
        }

        @keyframes welcomeScreenReveal {
          from {
            transform: translateY(0);
          }

          to {
            transform: translateY(-100%);
          }
        }

        @keyframes welcomeContentFade {
          from {
            opacity: 1;
            transform: translateY(0);
          }

          to {
            opacity: 0;
            transform: translateY(-25px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .welcome-letter,
          .welcome-caption,
          .welcome-tagline {
            animation-duration: 0.01ms;
            animation-delay: 0ms;
          }
        }
      `}</style>

    </main>
  );
}
