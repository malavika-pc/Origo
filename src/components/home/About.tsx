
// "use client";

// import Image from "next/image";
// import { useEffect, useRef, useState } from "react";

// export default function About() {
//   const sectionRef = useRef<HTMLElement>(null);
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsVisible(true);
//           observer.disconnect();
//         }
//       },
//       { threshold: 0.15 }
//     );

//     const section = sectionRef.current;

//     if (section) observer.observe(section);

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <section
//       id="about"
//       ref={sectionRef}
//       className="relative overflow-hidden bg-[#F4EFE5] px-6 py-28 md:px-16 md:py-36"
//     >
//       {/* Background Decorative Text */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute -right-10 top-24 select-none font-serif text-[180px] leading-none text-[#667253]/[0.045] md:top-32 md:text-[300px]"
//       >
//         ORIGO
//       </div>

//       <div className="relative mx-auto max-w-7xl">

//         {/* Section Introduction */}
//         <div
//           className={`mb-16 transition-all duration-1000 md:mb-24 ${
//             isVisible
//               ? "translate-y-0 opacity-100"
//               : "translate-y-10 opacity-0"
//           }`}
//         >
//           <div className="flex items-center gap-4">
//             <span className="h-px w-10 bg-[#667253]" />
//             <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#667253] md:text-xs">
//               01 — GET TO KNOW US
//             </p>
//           </div>

//           <h2 className="mt-8 max-w-4xl font-serif text-5xl leading-[1.12] tracking-tight text-[#292923] sm:text-6xl md:text-7xl lg:text-8xl">
//             More than just
//             <br />
//             a place to{" "}
//             <span className="font-normal italic text-[#667253]">
//               stay.
//             </span>
//           </h2>
//         </div>

//         {/* Editorial Image and Story Layout */}
//         <div className="grid items-start gap-12 md:grid-cols-12 md:gap-8">

//           {/* Main Image */}
//           <div
//             className={`relative md:col-span-7 transition-all duration-1000 delay-200 ${
//               isVisible
//                 ? "translate-y-0 opacity-100"
//                 : "translate-y-12 opacity-0"
//             }`}
//           >
//             <div className="group relative aspect-[4/5] overflow-hidden">
//               <Image
//                 src="/images/hero/about-view.jpg"
//                 alt="View of the surroundings at Origo"
//                 fill
//                 sizes="(max-width: 768px) 100vw, 58vw"
//                 className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
//               />
//             </div>

//             <p className="mt-4 text-[9px] uppercase tracking-[0.3em] text-[#667253]">
//               A WELCOMING PLACE TO STAY
//             </p>
//           </div>

//           {/* Story Content */}
//           <div
//             className={`flex flex-col md:col-span-5 md:pl-8 md:pt-16 transition-all duration-1000 delay-300 ${
//               isVisible
//                 ? "translate-y-0 opacity-100"
//                 : "translate-y-12 opacity-0"
//             }`}
//           >
//             <p className="max-w-sm font-serif text-3xl leading-snug text-[#292923] md:text-4xl">
//               A stay that feels like{" "}
//               <span className="italic text-[#667253]">home.</span>
//             </p>

//             <p className="mt-7 max-w-md text-sm leading-8 text-[#292923]/70 md:text-base">
//               At Origo, we believe every stay should feel welcoming and
//               comfortable. Whether you're travelling for a holiday or simply
//               looking for a place to unwind, we're here to make your stay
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

//             {/* Secondary Image */}
//             <div className="group relative mt-14 ml-auto aspect-[5/4] w-[80%] overflow-hidden md:mt-20">
//               <Image
//                 src="/images/hero/about2.jpg"
//                 alt="Another view of Origo"
//                 fill
//                 sizes="(max-width: 768px) 80vw, 30vw"
//                 className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
//               />
//             </div>

//             <p className="mt-4 text-right text-[9px] uppercase tracking-[0.3em] text-[#667253]">
//               ORIGO · WAYANAD
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [parallaxY, setParallaxY] = useState(0);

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

        setParallaxY((progress - 0.5) * -35);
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

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F4EFE5] px-6 py-28 md:px-16 md:py-36"
    >
      {/* Decorative Background Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-24 select-none font-serif text-[180px] leading-none text-[#667253]/[0.045] md:top-32 md:text-[300px]"
      >
        ORIGO
      </div>

      <div className="relative mx-auto max-w-7xl">

        {/* Section Introduction */}
        <div className="mb-16 md:mb-24">
          <div className="flex items-center gap-4">
            <span
              className={`h-px w-10 origin-left bg-[#667253] transition-transform duration-1000 ${
                isVisible ? "scale-x-100" : "scale-x-0"
              }`}
            />

            <p
              className={`text-[10px] font-medium uppercase tracking-[0.35em] text-[#667253] transition-all duration-700 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0"
              }`}
            >
              01 — GET TO KNOW US
            </p>
          </div>

          {/* Staggered Heading */}
          <h2 className="mt-8 max-w-4xl font-serif text-5xl leading-[1.12] tracking-tight text-[#292923] sm:text-6xl md:text-7xl lg:text-8xl">
            <span
              className={`block transition-all duration-1000 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-12 opacity-0"
              }`}
            >
              More than just
            </span>

            <span
              className={`block transition-all delay-200 duration-1000 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-12 opacity-0"
              }`}
            >
              a place to{" "}
              <span className="font-normal italic text-[#667253]">
                stay.
              </span>
            </span>
          </h2>
        </div>

        {/* Editorial Image and Story Layout */}
        <div className="grid items-start gap-12 md:grid-cols-12 md:gap-8">

          {/* Main Image with Parallax */}
          <div
            className={`md:col-span-7 transition-all duration-1000 delay-300 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-12 opacity-0"
            }`}
          >
            <div className="group relative aspect-[4/5] overflow-hidden">
              <div
                className="absolute inset-0"
                style={{
                  transform: `translateY(${parallaxY}px) scale(1.12)`,
                  willChange: "transform",
                }}
              >
                <Image
                  src="/images/hero/about-view.jpg"
                  alt="View of the surroundings at Origo"
                  fill
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>

              {/* Image Reveal Overlay */}
              <div
                className="absolute inset-0 bg-[#DCCBB4] transition-transform duration-[1400ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
                style={{
                  transform: isVisible
                    ? "translateY(-101%)"
                    : "translateY(0)",
                }}
              />
            </div>

            <p className="mt-4 text-[9px] uppercase tracking-[0.3em] text-[#667253]">
              A WELCOMING PLACE TO STAY
            </p>
          </div>

          {/* Story Content */}
          <div
            className={`flex flex-col md:col-span-5 md:pl-8 md:pt-16 transition-all duration-1000 delay-500 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-12 opacity-0"
            }`}
          >
            <p className="max-w-sm font-serif text-3xl leading-snug text-[#292923] md:text-4xl">
              A stay that feels like{" "}
              <span className="italic text-[#667253]">home.</span>
            </p>

            <p className="mt-7 max-w-md text-sm leading-8 text-[#292923]/70 md:text-base">
              At Origo, we believe every stay should feel welcoming and
              comfortable. Whether you're travelling for a holiday or simply
              looking for a place to unwind, we're here to make your stay
              a pleasant one.
            </p>

            <a
              href="/about"
              className="group mt-8 inline-flex w-fit items-center gap-5 border-b border-[#667253]/40 pb-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#667253] transition-colors duration-300 hover:border-[#292923] hover:text-[#292923]"
            >
              Discover Our Story

              <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </a>

            {/* Secondary Image */}
            <div className="group relative mt-14 ml-auto aspect-[5/4] w-[80%] overflow-hidden md:mt-20">
              <Image
                src="/images/hero/about2.jpg"
                alt="Another view of Origo"
                fill
                sizes="(max-width: 768px) 80vw, 30vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />

              {/* Secondary Image Reveal */}
              <div
                className="absolute inset-0 bg-[#DCCBB4] transition-transform duration-[1400ms] delay-200 ease-[cubic-bezier(0.76,0,0.24,1)]"
                style={{
                  transform: isVisible
                    ? "translateY(-101%)"
                    : "translateY(0)",
                }}
              />
            </div>

            <p className="mt-4 text-right text-[9px] uppercase tracking-[0.3em] text-[#667253]">
              ORIGO · WAYANAD
            </p>
          </div>
        </div>
      </div>

      {/* Reduced Motion Support */}
      <style jsx global>{`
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



// "use client";

// import Image from "next/image";
// import { useEffect, useRef, useState } from "react";

// const clamp = (value: number) => Math.min(1, Math.max(0, value));

// const smoothStep = (value: number) => {
//   const t = clamp(value);
//   return t * t * (3 - 2 * t);
// };

// export default function About() {
//   const sectionRef = useRef<HTMLElement>(null);
//   const [progress, setProgress] = useState(0);

//   useEffect(() => {
//     const section = sectionRef.current;
//     if (!section) return;

//     const reduceMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     );

//     let frame = 0;

//     const updateAnimation = () => {
//       cancelAnimationFrame(frame);

//       frame = requestAnimationFrame(() => {
//         if (reduceMotion.matches) {
//           setProgress(1);
//           return;
//         }

//         const rect = section.getBoundingClientRect();

//         // The sticky animation progresses across the section's scroll distance.
//         const scrollDistance = section.offsetHeight - window.innerHeight;

//         const nextProgress =
//           scrollDistance > 0
//             ? clamp(-rect.top / scrollDistance)
//             : 1;

//         setProgress(nextProgress);
//       });
//     };

//     updateAnimation();

//     window.addEventListener("scroll", updateAnimation, {
//       passive: true,
//     });

//     window.addEventListener("resize", updateAnimation);

//     return () => {
//       cancelAnimationFrame(frame);
//       window.removeEventListener("scroll", updateAnimation);
//       window.removeEventListener("resize", updateAnimation);
//     };
//   }, []);

//   // Stage 1: Images appear diagonally.
//   // Stage 2: Images move towards the same horizontal line.
//   const alignment = smoothStep((progress - 0.18) / 0.48);

//   // Stage 3: Both images zoom together.
//   const zoomProgress = smoothStep((progress - 0.58) / 0.25);

//   // About text appears after the images have nearly aligned.
// const textProgress = smoothStep((progress - 0.68) / 0.2);
// const imageScale = 1 + zoomProgress * 0.12;
//   const firstX = alignment * 7;
//   const secondX = alignment * -7;

//   const firstY = alignment * 17;
//   const secondY = (1 - alignment) * 25;

//   const firstRotation = -7 * (1 - alignment);
//   const secondRotation = 7 * (1 - alignment);

//   return (
//     <section
//       id="about"
//       ref={sectionRef}
//       className="relative h-[300svh] bg-[#F4EFE5]"
//     >
//       <div className="sticky top-0 h-[100svh] overflow-hidden">

//         {/* Background typography */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute -right-8 top-20 select-none font-serif text-[150px] leading-none text-[#667253]/[0.045] md:text-[280px]"
//         >
//           ORIGO
//         </div>

//         {/* Section label */}
//         <div
//           className="absolute left-6 top-24 z-20 flex items-center gap-4 md:left-16 md:top-28"
//           style={{
//             opacity: 1 - textProgress,
//           }}
//         >
//           <span className="h-px w-10 bg-[#667253]" />

//           <p className="text-[9px] font-medium uppercase tracking-[0.35em] text-[#667253]">
//             01 — GET TO KNOW US
//           </p>
//         </div>

//         {/* Image composition */}
//         <div className="absolute inset-0 flex items-center justify-center">

//           {/* First image */}
//           <div
//             className="absolute left-[5%] top-[19%] h-[39vh] w-[43%] overflow-hidden md:left-[9%] md:top-[17%] md:h-[52vh] md:w-[39%]"
//            style={{
//   top: `${17 - zoomProgress * 7}%`,
//   transform: `
//     translate(${firstX}%, ${firstY}%)
//     rotate(${firstRotation}deg)
//     scale(1.08, ${1 - zoomProgress * 0.3})
//   `,
//   transformOrigin: "center center",
//   willChange: "transform",
// }}
//           >
//             <Image
//               src="/images/hero/about-view.jpg"
//               alt="View of the surroundings at Origo"
//               fill
//               priority
//               sizes="(max-width: 768px) 45vw, 40vw"
//               className="object-cover"
//               style={{
//                 transform: `scale(${imageScale})`,
//                 willChange: "transform",
//               }}
//             />
//           </div>

//           {/* Second image */}
//           <div
//             className="absolute left-[52%] top-[38%] h-[39vh] w-[43%] overflow-hidden md:left-[52%] md:top-[37%] md:h-[52vh] md:w-[39%]"
//            style={{
//   top: `${37 - alignment * 20 - zoomProgress * 7}%`,
//   transform: `
//     translate(${secondX}%, ${secondY}%)
//     rotate(${secondRotation}deg)
//     scale(1.08, ${1 - zoomProgress * 0.3})
//   `,
//   transformOrigin: "center center",
//   willChange: "transform",
// }}
//           >
//             <Image
//               src="/images/hero/about2.jpg"
//               alt="Another view of Origo"
//               fill
//               sizes="(max-width: 768px) 45vw, 40vw"
//               className="object-cover"
//               style={{
//                 transform: `scale(${imageScale})`,
//                 willChange: "transform",
//               }}
//             />
//           </div>

//         </div>

//         {/* About content */}
//         <div
// className="absolute bottom-12 left-5 right-5 z-30 mx-auto max-w-7xl md:bottom-14 md:left-16 md:right-16"          style={{
//             opacity: textProgress,
//             transform: `translateY(${(1 - textProgress) * 35}px)`,
//             pointerEvents: textProgress > 0.8 ? "auto" : "none",
//           }}
//         >
//           <div className="grid items-end gap-5 md:grid-cols-12 md:gap-10">

//             <div className="md:col-span-7">
//               <p className="mb-3 text-[9px] uppercase tracking-[0.3em] text-[#667253]">
//                 A PLACE TO FEEL AT HOME
//               </p>

//               <h2 className="font-serif text-3xl leading-[1.05] tracking-tight text-[#292923] sm:text-4xl md:text-6xl">
//                 More than just
//                 <br />
//                 a place to{" "}
//                 <span className="font-normal italic text-[#667253]">
//                   stay.
//                 </span>
//               </h2>
//             </div>

//             <div className="md:col-span-5 md:pb-2">
//               <p className="max-w-md text-xs leading-6 text-[#292923]/70 md:text-sm md:leading-7">
//                 At Origo, we believe every stay should feel welcoming
//                 and comfortable. Whether you're travelling for a
//                 holiday or simply looking for a place to unwind,
//                 we're here to make your stay a pleasant one.
//               </p>

//               <a
//                 href="/about"
//                 className="group mt-5 inline-flex items-center gap-5 border-b border-[#667253]/40 pb-2 text-[9px] font-medium uppercase tracking-[0.2em] text-[#667253] transition-colors duration-300 hover:border-[#292923] hover:text-[#292923]"
//               >
//                 Discover Our Story

//                 <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
//                   →
//                 </span>
//               </a>
//             </div>

//           </div>
//         </div>

//         {/* Scroll progress */}
//         <div className="absolute bottom-5 right-6 z-40 flex items-center gap-3 md:right-16">
//           <span className="text-[8px] uppercase tracking-[0.2em] text-[#667253]">
//             SCROLL TO EXPLORE
//           </span>

//           <div className="h-px w-16 overflow-hidden bg-[#667253]/20">
//             <div
//               className="h-full bg-[#667253]"
//               style={{
//                 width: `${progress * 100}%`,
//               }}
//             />
//           </div>
//         </div>

//       </div>

//       <style jsx global>{`
//         @media (prefers-reduced-motion: reduce) {
//           #about * {
//             transition-duration: 0.01ms !important;
//           }
//         }
//       `}</style>
//     </section>
//   );
// }
