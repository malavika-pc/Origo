// "use client";

// import Image from "next/image";
// import { useEffect, useRef, useState } from "react";

// const STORY_SLIDES = [
//   {
//     src: "/images/hero/about-view.jpg",
//     alt: "View of the surroundings at Origo",
//     badge: "TIMELESS COMFORT",
//   },
//   {
//     src: "/images/rooms/deluxe-room.jpg",
//     alt: "Calm room interior at Origo",
//     badge: "WAYANAD SERENITY",
//   },
//   {
//     src: "/images/amenities/reception.jpg",
//     alt: "Welcoming hospitality at Origo",
//     badge: "WARM HOSPITALITY",
//   },
//   {
//     src: "/images/experiences/dining.jpg",
//     alt: "Dining moments at Origo",
//     badge: "SUSTAINABLE STAY",
//   },
// ];

// export default function About() {
//   const sectionRef = useRef<HTMLElement>(null);
//   const [isVisible, setIsVisible] = useState(false);
//   const [parallaxY, setParallaxY] = useState(0);
//   const [activeSlide, setActiveSlide] = useState(0);
//   const [isTransitioning, setIsTransitioning] = useState(false);

//   useEffect(() => {
//     const section = sectionRef.current;
//     if (!section) return;

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsVisible(true);
//           observer.disconnect();
//         }
//       },
//       { threshold: 0.12 }
//     );

//     observer.observe(section);

//     const reduceMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     );

//     let animationFrame = 0;

//     const handleScroll = () => {
//       if (reduceMotion.matches) return;

//       cancelAnimationFrame(animationFrame);

//       animationFrame = requestAnimationFrame(() => {
//         const rect = section.getBoundingClientRect();
//         const progress =
//           (window.innerHeight - rect.top) /
//           (window.innerHeight + rect.height);

//         setParallaxY((progress - 0.5) * -18);
//       });
//     };

//     window.addEventListener("scroll", handleScroll, {
//       passive: true,
//     });

//     return () => {
//       observer.disconnect();
//       window.removeEventListener("scroll", handleScroll);
//       cancelAnimationFrame(animationFrame);
//     };
//   }, []);

//   useEffect(() => {
//     const reduceMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     );
//     if (reduceMotion.matches || !isVisible) return;

//     let swapTimeout: ReturnType<typeof setTimeout> | undefined;
//     let settleTimeout: ReturnType<typeof setTimeout> | undefined;

//     const interval = setInterval(() => {
//       setIsTransitioning(true);
//       swapTimeout = setTimeout(() => {
//         setActiveSlide((prev) => (prev + 1) % STORY_SLIDES.length);
//         settleTimeout = setTimeout(() => setIsTransitioning(false), 260);
//       }, 220);
//     }, 3600);

//     return () => {
//       clearInterval(interval);
//       clearTimeout(swapTimeout);
//       clearTimeout(settleTimeout);
//     };
//   }, [isVisible]);

//   const currentSlide = STORY_SLIDES[activeSlide];

//   return (
//     <section
//       id="about"
//       ref={sectionRef}
//       className="relative overflow-hidden bg-[#F4EFE5] px-6 py-24 md:px-14 md:py-28"
//     >
//       {/* Decorative Background Typography */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute -right-8 top-20 select-none font-serif text-[140px] leading-none text-[#667253]/[0.04] md:text-[230px]"
//       >
//         ORIGO
//       </div>

//       <div className="relative mx-auto max-w-6xl">
//         {/* Section Introduction */}
//         <div className="mb-12 md:mb-16">
//           <div className="flex items-center gap-4">
//             <span
//               className={`h-px w-10 origin-left bg-[#667253] transition-transform duration-1000 ${
//                 isVisible ? "scale-x-100" : "scale-x-0"
//               }`}
//             />

//             <p
//               className={`text-[10px] font-medium uppercase tracking-[0.35em] text-[#667253] transition-all duration-700 ${
//                 isVisible
//                   ? "translate-y-0 opacity-100"
//                   : "translate-y-4 opacity-0"
//               }`}
//             >
//               01 — GET TO KNOW US
//             </p>
//           </div>

//           {/* Balanced Heading */}
//           <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-[1.14] tracking-tight text-[#292923] sm:text-5xl md:text-6xl lg:text-7xl">
//             <span
//               className={`block transition-all duration-1000 ${
//                 isVisible
//                   ? "translate-y-0 opacity-100"
//                   : "translate-y-12 opacity-0"
//               }`}
//             >
//               More than just
//             </span>

//             <span
//               className={`block transition-all delay-200 duration-1000 ${
//                 isVisible
//                   ? "translate-y-0 opacity-100"
//                   : "translate-y-12 opacity-0"
//               }`}
//             >
//               a place to{" "}
//               <span className="font-normal italic text-[#667253]">
//                 stay.
//               </span>
//             </span>
//           </h2>
//         </div>

//         {/* Editorial Arc Showcase + Story Content */}
//         <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
//           {/* Left: Video-style D-Arc Carousel */}
//           <div
//             className={`relative transition-all delay-300 duration-1000 md:col-span-7 ${
//               isVisible
//                 ? "translate-y-0 opacity-100"
//                 : "translate-y-12 opacity-0"
//             }`}
//           >
//             <div className="relative pr-6 sm:pr-10">
//               <div
//                 className="group relative aspect-[4/3] w-full overflow-hidden rounded-l-md rounded-r-[220px] bg-[#DCCBB4]/50 shadow-sm sm:rounded-r-[280px] md:rounded-r-[320px]"
//                 style={{
//                   clipPath: "inset(0 0 0 0 round 6px 999px 999px 6px)",
//                 }}
//               >
//                 <div
//                   className="relative h-full w-full"
//                   style={{
//                     transform: `translateY(${parallaxY}px)`,
//                     willChange: "transform",
//                   }}
//                 >
//                   <Image
//                     src={currentSlide.src}
//                     alt={currentSlide.alt}
//                     fill
//                     sizes="(max-width: 768px) 100vw, 55vw"
//                     className={`object-cover transition-all duration-700 ${
//                       isTransitioning
//                         ? "scale-[1.04] opacity-25 blur-[2px]"
//                         : "scale-100 opacity-100 blur-0"
//                     }`}
//                   />
//                 </div>

//                 {/* Soft Editorial Vignette */}
//                 <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/15" />

//                 {/* Image Reveal Overlay */}
//                 <div
//                   className="absolute inset-0 bg-[#DCCBB4] transition-transform duration-[1300ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
//                   style={{
//                     transform: isVisible
//                       ? "translateY(-101%)"
//                       : "translateY(0)",
//                   }}
//                 />
//               </div>

//               {/* Floating Circular Badge on Arc Edge */}
//               <button
//                 type="button"
//                 onClick={() =>
//                   setActiveSlide((prev) => (prev + 1) % STORY_SLIDES.length)
//                 }
//                 aria-label="Next story highlight"
//                 className="absolute right-0 top-1/2 z-10 flex h-24 w-24 -translate-y-1/2 items-center justify-center rounded-full border border-[#F4EFE5]/40 bg-[#667253] p-3 text-center text-[#F4EFE5] shadow-xl transition-transform duration-300 hover:scale-105 sm:h-28 sm:w-28"
//               >
//                 <span
//                   className={`font-serif text-[10px] uppercase leading-tight tracking-[0.16em] transition-all duration-300 sm:text-[11px] ${
//                     isTransitioning
//                       ? "scale-90 opacity-0"
//                       : "scale-100 opacity-100"
//                   }`}
//                 >
//                   {currentSlide.badge}
//                 </span>
//               </button>
//             </div>

//             {/* Caption + Slide Controls */}
//             <div className="mt-5 flex items-center justify-between pr-6 sm:pr-10">
//               <p className="text-[9px] uppercase tracking-[0.3em] text-[#667253]">
//                 A WELCOMING PLACE TO STAY
//               </p>

//               <div className="flex items-center gap-2">
//                 {STORY_SLIDES.map((slide, idx) => (
//                   <button
//                     key={slide.badge}
//                     type="button"
//                     onClick={() => setActiveSlide(idx)}
//                     aria-label={`Show ${slide.badge}`}
//                     className={`h-1.5 rounded-full transition-all ${
//                       idx === activeSlide
//                         ? "w-6 bg-[#667253]"
//                         : "w-2 bg-[#667253]/30 hover:bg-[#667253]/60"
//                     }`}
//                   />
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Right: Story Content */}
//           <div
//             className={`flex flex-col transition-all delay-500 duration-1000 md:col-span-5 md:pl-4 ${
//               isVisible
//                 ? "translate-y-0 opacity-100"
//                 : "translate-y-12 opacity-0"
//             }`}
//           >
//             <p className="max-w-sm font-serif text-3xl leading-snug text-[#292923] md:text-4xl">
//               A stay that feels like{" "}
//               <span className="italic text-[#667253]">home.</span>
//             </p>

//             <p className="mt-6 max-w-md text-sm leading-8 text-[#292923]/70 md:text-base">
//               At Origo, we believe every stay should feel welcoming and
//               comfortable. Whether you&apos;re travelling for a holiday or simply
//               looking for a place to unwind, we&apos;re here to make your stay
//               a pleasant one.
//             </p>

//             <a
//               href="/about"
//               className="group mt-8 inline-flex w-fit items-center gap-5 border-b border-[#667253]/40 pb-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#667253] transition-colors duration-300 hover:border-[#292923] hover:text-[#292923]"
//             >
//               Discover Our Story
//               <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
//                 →
//               </span>
//             </a>

//             <p className="mt-10 text-[9px] uppercase tracking-[0.3em] text-[#667253]">
//               ORIGO · WAYANAD
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Reduced Motion Support */}
//       <style jsx global>{`
//         @media (prefers-reduced-motion: reduce) {
//           #about *,
//           #about *::before,
//           #about *::after {
//             transition-duration: 0.01ms !important;
//             transition-delay: 0ms !important;
//             scroll-behavior: auto !important;
//           }
//         }
//       `}</style>
//     </section>
//   );
// }



"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const STORY_SLIDES = [
  {
    src: "/images/hero/about-view.jpg",
    alt: "View of the surroundings at Origo",
    badge: "TIMELESS COMFORT",
  },
  {
    src: "/images/rooms/deluxe-room.jpg",
    alt: "Calm room interior at Origo",
    badge: "WAYANAD SERENITY",
  },
  {
    src: "/images/amenities/reception.jpg",
    alt: "Welcoming hospitality at Origo",
    badge: "WARM HOSPITALITY",
  },
  {
    src: "/images/experiences/dining.jpg",
    alt: "Dining moments at Origo",
    badge: "SUSTAINABLE STAY",
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [parallaxY, setParallaxY] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(section);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let animationFrame = 0;

    const handleScroll = () => {
      if (reduceMotion.matches) return;

      cancelAnimationFrame(animationFrame);

      animationFrame = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const progress =
          (window.innerHeight - rect.top) /
          (window.innerHeight + rect.height);

        setParallaxY((progress - 0.5) * -14);
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    if (reduceMotion.matches || !isVisible) return;

    let swapTimeout: ReturnType<typeof setTimeout> | undefined;
    let settleTimeout: ReturnType<typeof setTimeout> | undefined;

    const interval = setInterval(() => {
      setIsTransitioning(true);
      swapTimeout = setTimeout(() => {
        setActiveSlide((prev) => (prev + 1) % STORY_SLIDES.length);
        settleTimeout = setTimeout(() => setIsTransitioning(false), 260);
      }, 220);
    }, 3600);

    return () => {
      clearInterval(interval);
      clearTimeout(swapTimeout);
      clearTimeout(settleTimeout);
    };
  }, [isVisible]);

  const currentSlide = STORY_SLIDES[activeSlide];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="origo-about-fonts relative overflow-hidden bg-[#F4EFE5] px-6 py-14 text-[#292923] md:px-14 md:py-16"
    >
      {/* Decorative Background Typography */}
      <div
        aria-hidden="true"
        className="origo-about-display pointer-events-none absolute -right-6 top-8 select-none text-[110px] font-semibold leading-none tracking-[0.04em] text-[#667253]/[0.045] md:text-[175px]"
      >
        ORIGO
      </div>

      <div className="relative mx-auto max-w-6xl">
        {/* Section Introduction */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:mb-10 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span
                className={`h-px w-9 origin-left bg-[#667253] transition-transform duration-1000 ${
                  isVisible ? "scale-x-100" : "scale-x-0"
                }`}
              />

              <p
                className={`text-[10px] font-medium uppercase tracking-[0.32em] text-[#667253] transition-all duration-700 ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-3 opacity-0"
                }`}
              >
                01 — Get to Know Us
              </p>
            </div>

            <h2 className="origo-about-display mt-3 max-w-2xl text-4xl font-medium leading-[1.05] tracking-[-0.01em] text-[#292923] sm:text-5xl md:text-6xl">
              <span
                className={`inline transition-all duration-1000 ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
              >
                More than just a place to{" "}
              </span>
              <span
                className={`inline font-normal italic text-[#667253] transition-all delay-200 duration-1000 ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
              >
                stay.
              </span>
            </h2>
          </div>

          <p className="text-[10px] uppercase tracking-[0.28em] text-[#667253]/80">
            Origo · Wayanad
          </p>
        </div>

        {/* Editorial Arc Showcase + Story Content */}
        <div className="grid items-center gap-7 md:grid-cols-12 md:gap-9">
          {/* Left: Video-style D-Arc Carousel */}
          <div
            className={`relative transition-all delay-300 duration-1000 md:col-span-7 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <div className="relative pr-5 sm:pr-8">
              <div
                className="group relative aspect-[16/11] w-full overflow-hidden rounded-l-md rounded-r-[200px] bg-[#DCCBB4]/50 shadow-sm sm:rounded-r-[260px]"
                style={{
                  clipPath: "inset(0 0 0 0 round 6px 999px 999px 6px)",
                }}
              >
                <div
                  className="relative h-full w-full"
                  style={{
                    transform: `translateY(${parallaxY}px)`,
                    willChange: "transform",
                  }}
                >
                  <Image
                    src={currentSlide.src}
                    alt={currentSlide.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 55vw"
                    className={`object-cover transition-all duration-700 ${
                      isTransitioning
                        ? "scale-[1.04] opacity-25 blur-[2px]"
                        : "scale-100 opacity-100 blur-0"
                    }`}
                  />
                </div>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/15" />

                <div
                  className="absolute inset-0 bg-[#DCCBB4] transition-transform duration-[1300ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
                  style={{
                    transform: isVisible
                      ? "translateY(-101%)"
                      : "translateY(0)",
                  }}
                />
              </div>

              {/* Floating Circular Badge on Arc Edge */}
              <button
                type="button"
                onClick={() =>
                  setActiveSlide((prev) => (prev + 1) % STORY_SLIDES.length)
                }
                aria-label="Next story highlight"
                className="absolute right-0 top-1/2 z-10 flex h-20 w-20 -translate-y-1/2 items-center justify-center rounded-full border border-[#F4EFE5]/45 bg-[#667253] p-2.5 text-center text-[#F4EFE5] shadow-xl transition-transform duration-300 hover:scale-105 sm:h-24 sm:w-24"
              >
                <span
                  className={`origo-about-display text-[9px] font-medium uppercase leading-tight tracking-[0.16em] transition-all duration-300 sm:text-[10px] ${
                    isTransitioning
                      ? "scale-90 opacity-0"
                      : "scale-100 opacity-100"
                  }`}
                >
                  {currentSlide.badge}
                </span>
              </button>
            </div>

            {/* Caption + Slide Controls */}
            <div className="mt-3.5 flex items-center justify-between pr-5 sm:pr-8">
              <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-[#667253]">
                A Welcoming Place to Stay
              </p>

              <div className="flex items-center gap-1.5">
                {STORY_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.badge}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Show ${slide.badge}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeSlide
                        ? "w-6 bg-[#667253]"
                        : "w-2 bg-[#667253]/30 hover:bg-[#667253]/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right: Story Content */}
          <div
            className={`flex flex-col transition-all delay-500 duration-1000 md:col-span-5 md:pl-2 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <p className="origo-about-display max-w-sm text-3xl font-medium leading-snug text-[#292923] md:text-4xl">
              A stay that feels like{" "}
              <span className="italic text-[#667253]">home.</span>
            </p>

            <p className="mt-4 max-w-md text-sm leading-7 text-[#292923]/75 md:text-[15px]">
              At Origo, we believe every stay should feel welcoming and
              comfortable. Whether you&apos;re travelling for a holiday or simply
              looking for a place to unwind, we&apos;re here to make your stay
              a pleasant one.
            </p>

            <a
              href="/about"
              className="group mt-6 inline-flex w-fit items-center gap-4 border-b border-[#667253]/45 pb-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#667253] transition-colors duration-300 hover:border-[#292923] hover:text-[#292923]"
            >
              Discover Our Story
              <span className="text-base transition-transform duration-300 group-hover:translate-x-1.5">
                →
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Fonts & Reduced Motion Support */}
      <style jsx global>{`
        .origo-about-fonts {
          font-family: var(--font-origo-sans), "Plus Jakarta Sans", ui-sans-serif,
            system-ui, -apple-system, sans-serif;
        }
        .origo-about-fonts .origo-about-display {
          font-family: var(--font-origo-serif), "Cormorant Garamond", Georgia,
            "Times New Roman", serif;
        }

        @media (prefers-reduced-motion: reduce) {
          #about *,
          #about *::before,
          #about *::after {
            transition-duration: 0.01ms !important;
            transition-delay: 0ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>
    </section>
  );
}