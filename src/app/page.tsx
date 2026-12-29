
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







// "use client";

// import { useEffect, useRef, useState } from "react";

// import Header from "@/components/layout/Header";
// import Footer from "@/components/layout/Footer";

// import Hero from "@/components/home/Hero";
// import About from "@/components/home/About";
// import Experiences from "@/components/home/Experiences";
// import Gallery from "@/components/home/Gallery";
// import BookingEnquiry from "@/components/home/BookingEnquiry";

// import Rooms from "@/components/rooms/Rooms";
// import StayAtGlance from "@/components/home/StayAtGlance";
// export default function Home() {
//   const [showWelcome, setShowWelcome] = useState(false);
//   const [isExiting, setIsExiting] = useState(false);
//   const skipTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

//   useEffect(() => {
//     const hasVisited = sessionStorage.getItem("origoWelcomeSeen");

//     if (hasVisited) return;

//     setShowWelcome(true);

//     // Begin the transition after the brand introduction
//     const exitTimer = setTimeout(() => {
//       setIsExiting(true);
//     }, 3400);

// // Remove the welcome screen after the transition
//     const finishTimer = setTimeout(() => {
//       sessionStorage.setItem("origoWelcomeSeen", "true");
//       setShowWelcome(false);
//       requestAnimationFrame(() => {
//         window.dispatchEvent(new Event("resize"));
//       });
//     }, 4900);

//     return () => {
//       clearTimeout(exitTimer);
//       clearTimeout(finishTimer);

//       if (skipTimer.current) {
//         clearTimeout(skipTimer.current);
//       }
//     };
//   }, []);

//   const handleSkip = () => {
//     if (isExiting) return;

//     setIsExiting(true);
//     sessionStorage.setItem("origoWelcomeSeen", "true");

//     skipTimer.current = setTimeout(() => {
//       setShowWelcome(false);
//     }, 1500);
//   };

//   return (
//     <main className="relative min-h-screen overflow-x-clip bg-[#EAE5DC] text-[#292923]">

//       {/* Existing Homepage */}
//       <Header />
//       <Hero introStage={isExiting ? "exit" : "brand"} />
//       <About />
//       <Rooms />

//       {/* <StayAtGlance /> */}

//       <Experiences />
//       <Gallery />
//       <BookingEnquiry />
//       <Footer />

//       {/* ORIGO Welcome Introduction */}
//       {showWelcome && (
//         <section
//           className={`welcome-screen fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#EAE5DC] ${isExiting ? "welcome-screen-exit" : ""
//             }`}
//         >
//           <div
//             className={`welcome-content flex flex-col items-center px-6 text-center ${isExiting ? "welcome-content-exit" : ""
//               }`}
//           >
//             <p className="welcome-caption mb-8 text-[10px] uppercase tracking-[0.55em] text-[#667253] md:text-xs">
//               WELCOME TO
//             </p>

//             <h1
//               aria-label="ORIGO"
//               className="flex items-center justify-center gap-[0.04em] overflow-hidden font-serif text-7xl tracking-[0.12em] text-[#292923] sm:text-8xl md:text-9xl"
//             >
//               {["O", "R", "I", "G", "O"].map((letter, index) => (
//                 <span
//                   key={index}
//                   className="welcome-letter"
//                   style={{
//                     animationDelay: `${index * 160}ms`,
//                   }}
//                 >
//                   {letter}
//                 </span>
//               ))}
//             </h1>

//             <p className="welcome-tagline mt-7 text-[10px] uppercase tracking-[0.3em] text-[#667253] md:text-xs">
//               A PLACE TO FEEL AT HOME
//             </p>
//           </div>

//           <button
//             onClick={handleSkip}
//             disabled={isExiting}
//             className="absolute bottom-9 right-8 text-[10px] uppercase tracking-[0.2em] text-[#292923]/70 transition-opacity hover:opacity-40 disabled:opacity-0"
//           >
//             Skip Intro
//           </button>
//         </section>
//       )}

//       <style jsx global>{`
//         .welcome-letter {
//           display: inline-block;
//           opacity: 0;
//           transform: translate3d(0, -110%, 0);
//           animation: welcomeLetterDrop 900ms
//             cubic-bezier(0.16, 1, 0.3, 1) forwards;
//         }

//         @keyframes welcomeLetterDrop {
//           0% {
//             opacity: 0;
//             transform: translate3d(0, -110%, 0);
//           }

//           75% {
//             opacity: 1;
//             transform: translate3d(0, 8%, 0);
//           }

//           100% {
//             opacity: 1;
//             transform: translate3d(0, 0, 0);
//           }
//         }

//         .welcome-caption,
//         .welcome-tagline {
//           opacity: 0;
//           animation: welcomeTextReveal 900ms ease-out forwards;
//         }

//         .welcome-caption {
//           animation-delay: 350ms;
//         }

//         .welcome-tagline {
//           animation-delay: 1200ms;
//         }

//         @keyframes welcomeTextReveal {
//           from {
//             opacity: 0;
//             transform: translateY(12px);
//           }

//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         /* Clean cinematic reveal of the existing homepage */
//         .welcome-screen {
//           transform: translateY(0);
//           will-change: transform;
//         }

//         .welcome-screen-exit {
//           animation: welcomeScreenReveal 1500ms
//             cubic-bezier(0.77, 0, 0.175, 1) forwards;
//           pointer-events: none;
//         }

//         .welcome-content-exit {
//           animation: welcomeContentFade 500ms ease-out forwards;
//         }

//         @keyframes welcomeScreenReveal {
//           from {
//             transform: translateY(0);
//           }

//           to {
//             transform: translateY(-100%);
//           }
//         }

//         @keyframes welcomeContentFade {
//           from {
//             opacity: 1;
//             transform: translateY(0);
//           }

//           to {
//             opacity: 0;
//             transform: translateY(-25px);
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .welcome-letter,
//           .welcome-caption,
//           .welcome-tagline {
//             animation-duration: 0.01ms;
//             animation-delay: 0ms;
//           }
//         }
//       `}</style>

//     </main>
//   );
// }









// "use client";

// import Image from "next/image";
// import { useEffect, useRef, useState } from "react";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// import Header from "@/components/layout/Header";
// import Footer from "@/components/layout/Footer";

// import Hero from "@/components/home/Hero";
// import About from "@/components/home/About";
// import Experiences from "@/components/home/Experiences";
// import Gallery from "@/components/home/Gallery";
// import BookingEnquiry from "@/components/home/BookingEnquiry";

// import Rooms from "@/components/rooms/Rooms";

// const COLLAGE_TILES = [
//   {
//     src: "/images/rooms/deluxe-room.jpg",
//     alt: "Origo Deluxe Room",
//     label: "01 · SUITE",
//   },
//   {
//     src: "/images/amenities/reception.jpg",
//     alt: "Origo Reception",
//     label: "02 · ARRIVAL",
//   },
//   {
//     src: "/images/amenities/convenience.jpg",
//     alt: "Origo Comforts",
//     label: "03 · SANCTUARY",
//   },
//   {
//     src: "/images/experiences/dining.jpg",
//     alt: "Origo Dining",
//     label: "04 · TABLE",
//   },
// ];

// export default function Home() {
//   const [showWelcome, setShowWelcome] = useState(false);
//   const [isCheckingIntro, setIsCheckingIntro] = useState(true);
//   const [isExiting, setIsExiting] = useState(false);
//   const [visibleCount, setVisibleCount] = useState(0);
//   const skipTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

//   useEffect(() => {
//     const hasVisited = sessionStorage.getItem("origoWelcomeSeen");
//     setIsCheckingIntro(false);

//     if (hasVisited) return;

//     setShowWelcome(true);
//     setVisibleCount(1);

//     const t1 = setTimeout(() => setVisibleCount(2), 550);
//     const t2 = setTimeout(() => setVisibleCount(3), 1100);
//     const t3 = setTimeout(() => setVisibleCount(4), 1650);

//     const exitTimer = setTimeout(() => {
//       setIsExiting(true);
//     }, 3150);

//     const finishTimer = setTimeout(() => {
//       sessionStorage.setItem("origoWelcomeSeen", "true");
//       setShowWelcome(false);
//       requestAnimationFrame(() => ScrollTrigger.refresh());
//     }, 4250);

//     return () => {
//       clearTimeout(t1);
//       clearTimeout(t2);
//       clearTimeout(t3);
//       clearTimeout(exitTimer);
//       clearTimeout(finishTimer);
//       if (skipTimer.current) clearTimeout(skipTimer.current);
//     };
//   }, []);

//   const handleSkip = () => {
//     if (isExiting) return;
//     setIsExiting(true);
//     sessionStorage.setItem("origoWelcomeSeen", "true");

//     skipTimer.current = setTimeout(() => {
//       setShowWelcome(false);
//       requestAnimationFrame(() => ScrollTrigger.refresh());
//     }, 950);
//   };

//   return (
//     <main className="relative min-h-screen overflow-x-clip bg-[#EAE5DC] text-[#292923]">
//       {/* Existing Homepage */}
//       <Header />
//       <Hero introStage={isExiting ? "exit" : "brand"} />
//       <About />
//       <Rooms />
//       <Experiences />
//       <Gallery />
//       <BookingEnquiry />
//       <Footer />

//       {/* ORIGO Sequential Collage + Zoom-Through Intro */}
//       {(showWelcome || isCheckingIntro) && (
//         <section
//           aria-label="Welcome to Origo"
//           className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#121210] ${isExiting ? "welcome-zoom-exit pointer-events-none" : ""
//             }`}
//         >
//       {showWelcome && (
//         <section
//           aria-label="Welcome to Origo"
//           className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#121210] ${isExiting ? "welcome-zoom-exit pointer-events-none" : ""
//             }`}
//         >
//           {/* Ambient radial glow behind centerpiece */}
//           <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,203,180,0.14)_0%,rgba(18,18,16,0.92)_70%)]" />

//           {/* 2x2 Sequential Collage Frame */}
//           <div
//             className={`relative grid h-[74vh] w-[90vw] max-w-4xl grid-cols-2 grid-rows-2 gap-3 sm:gap-4 md:h-[78vh] ${isExiting ? "collage-zoom-through" : ""
//               }`}
//           >
//             {COLLAGE_TILES.map((tile, idx) => {
//               const isShown = idx < visibleCount;
//               return (
//                 <div
//                   key={tile.src}
//                   className={`relative overflow-hidden rounded-md border border-[#F4EFE5]/10 bg-[#22221E] transition-all duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${isShown
//                       ? "translate-y-0 scale-100 opacity-100"
//                       : "translate-y-6 scale-[0.96] opacity-0"
//                     }`}
//                   style={{
//                     clipPath: isShown
//                       ? "inset(0% 0% 0% 0% round 6px)"
//                       : "inset(14% 0% 0% 0% round 6px)",
//                   }}
//                 >
//                   <Image
//                     src={tile.src}
//                     alt={tile.alt}
//                     fill
//                     priority
//                     sizes="(max-width: 768px) 45vw, 420px"
//                     className={`object-cover transition-transform duration-[2200ms] ease-out ${isShown ? "scale-100" : "scale-110"
//                       }`}
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-black/25" />
//                   <span className="absolute bottom-3 left-3 text-[9px] uppercase tracking-[0.28em] text-[#DCCBB4]/90">
//                     {tile.label}
//                   </span>
//                 </div>
//               );
//             })}

//             {/* Prominent Center ORIGO Brand + Loading */}
//             <div
//               className={`pointer-events-none absolute left-1/2 top-1/2 z-20 flex w-[min(86vw,380px)] -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-2xl border border-[#DCCBB4]/35 bg-[#141412]/80 px-7 py-6 text-center shadow-2xl backdrop-blur-md transition-all duration-700 ${isExiting ? "scale-125 opacity-0" : "scale-100 opacity-100"
//                 }`}
//             >
//               <p className="text-[10px] uppercase tracking-[0.45em] text-[#DCCBB4]">
//                 WELCOME TO
//               </p>

//               <h1 className="mt-1.5 font-serif text-5xl tracking-[0.24em] text-[#F4EFE5] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] sm:text-6xl">
//                 ORIGO
//               </h1>

//               <p className="mt-2 text-[9px] uppercase tracking-[0.32em] text-[#F4EFE5]/70">
//                 A PLACE TO FEEL AT HOME
//               </p>

//               {/* Loading Indicator */}
//               <div className="mt-5 flex w-44 flex-col items-center gap-2">
//                 <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#F4EFE5]/15">
//                   <div className="origo-loader-bar h-full w-full origin-left bg-[#DCCBB4]" />
//                 </div>
//                 <span className="text-[9px] uppercase tracking-[0.38em] text-[#DCCBB4]">
//                   LOADING
//                 </span>
//               </div>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={handleSkip}
//             disabled={isExiting}
//             className="absolute bottom-7 right-7 z-30 rounded-full border border-[#F4EFE5]/20 bg-black/35 px-4 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[#F4EFE5]/85 backdrop-blur-sm transition-opacity hover:opacity-60 disabled:opacity-0"
//           >
//             Skip Intro
//           </button>
//         </section>
//       )}
//     </section>
//   )
// }

// <style jsx global>{`
//         .origo-loader-bar {
//           transform: scaleX(0.08);
//           animation: origoProgress 3100ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
//         }

//         @keyframes origoProgress {
//           0% {
//             transform: scaleX(0.08);
//           }
//           55% {
//             transform: scaleX(0.68);
//           }
//           100% {
//             transform: scaleX(1);
//           }
//         }

//         .collage-zoom-through {
//           animation: collageZoomThrough 1050ms cubic-bezier(0.76, 0, 0.24, 1)
//             forwards;
//         }

//         @keyframes collageZoomThrough {
//           0% {
//             transform: scale(1);
//             opacity: 1;
//           }
//           100% {
//             transform: scale(1.48);
//             opacity: 0;
//           }
//         }

//         .welcome-zoom-exit {
//           animation: welcomeBackdropExit 1050ms cubic-bezier(0.76, 0, 0.24, 1)
//             forwards;
//         }

//         @keyframes welcomeBackdropExit {
//           0% {
//             opacity: 1;
//           }
//           75% {
//             opacity: 1;
//           }
//           100% {
//             opacity: 0;
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .origo-loader-bar,
//           .collage-zoom-through,
//           .welcome-zoom-exit {
//             animation-duration: 0.01ms !important;
//             animation-delay: 0ms !important;
//           }
//         }
//       `}</style>
//     </main >
//   );
// }





// "use client";

// import Image from "next/image";
// import { useEffect, useRef, useState } from "react";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// import Header from "@/components/layout/Header";
// import Footer from "@/components/layout/Footer";

// import Hero from "@/components/home/Hero";
// import About from "@/components/home/About";
// import Experiences from "@/components/home/Experiences";
// import Gallery from "@/components/home/Gallery";
// import BookingEnquiry from "@/components/home/BookingEnquiry";

// import Rooms from "@/components/rooms/Rooms";

// const COLLAGE_TILES = [
//   {
//     src: "/images/rooms/deluxe-room.jpg",
//     alt: "Origo Deluxe Room",
//     label: "01 · SUITE",
//   },
//   {
//     src: "/images/amenities/reception.jpg",
//     alt: "Origo Reception",
//     label: "02 · ARRIVAL",
//   },
//   {
//     src: "/images/amenities/convenience.jpg",
//     alt: "Origo Comforts",
//     label: "03 · SANCTUARY",
//   },
//   {
//     src: "/images/amenities/dining.jpg",
//     alt: "Origo Dining",
//     label: "04 · TABLE",
//   },
// ];

// export default function Home() {
//   const [showWelcome, setShowWelcome] = useState(false);
//   const [isCheckingIntro, setIsCheckingIntro] = useState(true);
//   const [isExiting, setIsExiting] = useState(false);
//   const [visibleCount, setVisibleCount] = useState(0);
//   const skipTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

//   // useEffect(() => {
//   //   let hasVisited = false;
//   //   try {
//   //     hasVisited = Boolean(sessionStorage.getItem("origoWelcomeSeen"));
//   //   } catch {
//   //     hasVisited = false;
//   //   }

//   //   setIsCheckingIntro(false);
//   //   if (hasVisited) return;

//   //   setShowWelcome(true);
//   //   setVisibleCount(1);

//   //   const t1 = setTimeout(() => setVisibleCount(2), 550);
//   //   const t2 = setTimeout(() => setVisibleCount(3), 1100);
//   //   const t3 = setTimeout(() => setVisibleCount(4), 1650);

//   //   const exitTimer = setTimeout(() => {
//   //     setIsExiting(true);
//   //   }, 3150);

//   //   const finishTimer = setTimeout(() => {
//   //     try {
//   //       sessionStorage.setItem("origoWelcomeSeen", "true");
//   //     } catch {
//   //       // ignore storage restrictions
//   //     }
//   //     setShowWelcome(false);
//   //     requestAnimationFrame(() => ScrollTrigger.refresh());
//   //   }, 4450);

//   //   return () => {
//   //     clearTimeout(t1);
//   //     clearTimeout(t2);
//   //     clearTimeout(t3);
//   //     clearTimeout(exitTimer);
//   //     clearTimeout(finishTimer);
//   //     if (skipTimer.current) clearTimeout(skipTimer.current);
//   //   };
//   // }, []);
// useEffect(() => {
//     let hasVisited = false;
//     try {
//       hasVisited = Boolean(sessionStorage.getItem("origoWelcomeSeen"));
//     } catch {
//       hasVisited = false;
//     }

//     setIsCheckingIntro(false);
//     if (!hasVisited) {
//       setShowWelcome(true);
//     }
//   }, []);

//   useEffect(() => {
//     if (!showWelcome) return;

//     setIsExiting(false);
//     setVisibleCount(1);

//     const timers = [
//       setTimeout(() => setVisibleCount(2), 550),
//       setTimeout(() => setVisibleCount(3), 1100),
//       setTimeout(() => setVisibleCount(4), 1650),
//       setTimeout(() => setIsExiting(true), 3400),
//       setTimeout(() => {
//         try {
//           sessionStorage.setItem("origoWelcomeSeen", "true");
//         } catch {}
//         setShowWelcome(false);
//         requestAnimationFrame(() => ScrollTrigger.refresh());
//       }, 4500),
//     ];

//     return () => timers.forEach(clearTimeout);
//   }, [showWelcome]);
//   const handleSkip = () => {
//     if (isExiting) return;
//     setIsExiting(true);
//     try {
//       sessionStorage.setItem("origoWelcomeSeen", "true");
//     } catch {
//       // ignore storage restrictions
//     }

//     skipTimer.current = setTimeout(() => {
//       setShowWelcome(false);
//       requestAnimationFrame(() => ScrollTrigger.refresh());
//     }, 1050);
//   };

//   return (
//     <main className="relative min-h-screen overflow-x-clip bg-[#EAE5DC] text-[#292923]">
//       {/* Existing Homepage */}
//       <Header />
//       <Hero introStage={isExiting ? "exit" : "brand"} />
//       <About />
//       <Rooms />
//       <Experiences />
//       <Gallery />
//       <BookingEnquiry />
//       <Footer />

//       {/* ORIGO Sequential Collage + Choreography Exit Intro */}
//       {(showWelcome || isCheckingIntro) && (
//         <section
//           aria-label="Welcome to Origo"
//           className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#121210] ${
//             isExiting ? "welcome-portal-exit pointer-events-none" : ""
//           }`}
//         >
//           {showWelcome && (
//             <>
//               {/* Ambient radial glow behind centerpiece */}
//               <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,203,180,0.16)_0%,rgba(18,18,16,0.94)_72%)]" />

//               {/* 2x2 Sequential Collage Frame */}
//               <div
//                 className={`collage-frame relative grid h-[74vh] w-[90vw] max-w-4xl grid-cols-2 grid-rows-2 gap-3 sm:gap-4 md:h-[78vh] ${
//                   isExiting ? "collage-frame-exit" : ""
//                 }`}
//               >
//                 {COLLAGE_TILES.map((tile, idx) => {
//                   const isShown = idx < visibleCount;
//                   return (
//                     <div
//                       key={tile.src}
//                       className={`relative overflow-hidden rounded-md border border-[#F4EFE5]/10 bg-[#22221E] transition-all duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
//                         isShown
//                           ? "translate-y-0 scale-100 opacity-100"
//                           : "translate-y-6 scale-[0.96] opacity-0"
//                       }`}
//                       style={{
//                         clipPath: isShown
//                           ? "inset(0% 0% 0% 0% round 6px)"
//                           : "inset(14% 0% 0% 0% round 6px)",
//                       }}
//                     >
//                       <Image
//                         src={tile.src}
//                         alt={tile.alt}
//                         fill
//                         priority
//                         sizes="(max-width: 768px) 45vw, 420px"
//                         className={`object-cover transition-transform duration-[2200ms] ease-out ${
//                           isShown ? "scale-100" : "scale-110"
//                         }`}
//                       />
//                       <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-black/25" />
//                       <span className="absolute bottom-3 left-3 text-[9px] uppercase tracking-[0.28em] text-[#DCCBB4]/90">
//                         {tile.label}
//                       </span>
//                     </div>
//                   );
//                 })}

//                 {/* Center ORIGO Brand + Loading (lifts & fades first on exit) */}
//                 <div
//                   className={`pointer-events-none absolute left-1/2 top-1/2 z-20 flex w-[min(86vw,380px)] -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-2xl border border-[#DCCBB4]/35 bg-[#141412]/80 px-7 py-6 text-center shadow-2xl backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
//                     isExiting
//                       ? "-translate-y-[62%] scale-95 opacity-0"
//                       : "translate-y-[-50%] scale-100 opacity-100"
//                   }`}
//                 >
//                   <p className="text-[10px] uppercase tracking-[0.45em] text-[#DCCBB4]">
//                     WELCOME TO
//                   </p>

//                   <h1 className="mt-1.5 font-serif text-5xl tracking-[0.24em] text-[#F4EFE5] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] sm:text-6xl">
//                     ORIGO
//                   </h1>

//                   <p className="mt-2 text-[9px] uppercase tracking-[0.32em] text-[#F4EFE5]/70">
//                     A PLACE TO FEEL AT HOME
//                   </p>

//                   <div className="mt-5 flex w-44 flex-col items-center gap-2">
//                     <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#F4EFE5]/15">
//                       <div className="origo-loader-bar h-full w-full origin-left bg-[#DCCBB4]" />
//                     </div>
//                     <span className="text-[9px] uppercase tracking-[0.38em] text-[#DCCBB4]">
//                       LOADING
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 onClick={handleSkip}
//                 disabled={isExiting}
//                 className="absolute bottom-7 right-7 z-30 rounded-full border border-[#F4EFE5]/20 bg-black/35 px-4 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[#F4EFE5]/85 backdrop-blur-sm transition-opacity hover:opacity-60 disabled:opacity-0"
//               >
//                 Skip Intro
//               </button>
//             </>
//           )}
//         </section>
//       )}

//       <style jsx global>{`
//         .origo-loader-bar {
//           transform: scaleX(0.08);
//           animation: origoProgress 3100ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
//         }

//         @keyframes origoProgress {
//           0% {
//             transform: scaleX(0.08);
//           }
//           55% {
//             transform: scaleX(0.68);
//           }
//           100% {
//             transform: scaleX(1);
//           }
//         }

//         .collage-frame-exit {
//           animation: collageMergeAndOpen 1250ms cubic-bezier(0.76, 0, 0.24, 1)
//             forwards;
//         }

//         @keyframes collageMergeAndOpen {
//           0% {
//             gap: 1rem;
//             transform: scale(1);
//             clip-path: inset(0% 0% 0% 0% round 0px);
//             opacity: 1;
//           }
//           28% {
//             gap: 0px;
//             transform: scale(1.03);
//             clip-path: inset(0% 0% 0% 0% round 0px);
//             opacity: 1;
//           }
//           100% {
//             gap: 0px;
//             transform: scale(1.24);
//             clip-path: inset(48% 48% 48% 48% round 999px);
//             opacity: 0;
//           }
//         }

//         .welcome-portal-exit {
//           animation: welcomePortalFade 1250ms cubic-bezier(0.76, 0, 0.24, 1)
//             forwards;
//         }

//         @keyframes welcomePortalFade {
//           0% {
//             opacity: 1;
//             backdrop-filter: blur(0px);
//           }
//           65% {
//             opacity: 1;
//             backdrop-filter: blur(2px);
//           }
//           100% {
//             opacity: 0;
//             backdrop-filter: blur(0px);
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .origo-loader-bar,
//           .collage-frame-exit,
//           .welcome-portal-exit {
//             animation-duration: 0.01ms !important;
//             animation-delay: 0ms !important;
//           }
//         }
//       `}</style>
//     </main>
//   );
// }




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
                    isShown
                      ? "translate-y-0 scale-100 opacity-100"
                      : "translate-y-6 scale-[0.96] opacity-0"
                  }`}
                  style={{
                    clipPath: isShown
                      ? "inset(0% 0% 0% 0% round 6px)"
                      : "inset(14% 0% 0% 0% round 6px)",
                  }}
                >
                  <Image
                    src={tile.src}
                    alt={tile.alt}
                    fill
                    priority
                    sizes="(max-width: 768px) 45vw, 420px"
                    className={`object-cover transition-transform duration-[2200ms] ease-out ${
                      isShown ? "scale-100" : "scale-110"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-black/25" />
                  <span className="absolute bottom-3 left-3 text-[9px] uppercase tracking-[0.28em] text-[#DCCBB4]/90">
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