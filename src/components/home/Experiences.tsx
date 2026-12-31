
// "use client";

// import Image from "next/image";
// import { useLayoutEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// const experiences = [
//   {
//     number: "01",
//     title: "Comfortable Stay",
//     description:
//       "Enjoy a relaxing stay with clean rooms, comfortable beds and essential facilities.",
//     image: "/images/rooms/deluxe-room.jpg",
//   },
//   {
//     number: "02",
//     title: "Guest Assistance",
//     description:
//       "Our welcoming team is here to help make your stay smooth and comfortable.",
//     image: "/images/amenities/reception.jpg",
//   },
//   {
//     number: "03",
//     title: "Parking Facilities",
//     description:
//       "Enjoy convenient parking facilities during your visit to Origo.",
//     image: "/images/amenities/parking.jpg",
//   },
//   {
//     number: "04",
//     title: "Modern Conveniences",
//     description:
//       "Enjoy everyday conveniences designed to make your stay easier and more comfortable.",
//     image: "/images/amenities/convenience.jpg",
//   },
//   {
//     number: "05",
//     title: "Food & Dining",
//     description: "Explore convenient dining options during your stay.",
//     image: "/images/amenities/dining.jpg",
//   },
// ];

// export default function Experiences() {
//   const sectionRef = useRef<HTMLElement>(null);
//   const pinRef = useRef<HTMLDivElement>(null);
//   const headingRef = useRef<HTMLDivElement>(null);
//   const cardsRef = useRef<(HTMLElement | null)[]>([]);

//   useLayoutEffect(() => {
//     const section = sectionRef.current;
//     const pin = pinRef.current;
//     const heading = headingRef.current;
//     const cards = cardsRef.current.filter((el): el is HTMLElement => Boolean(el));

//     if (!section || !pin || !heading || cards.length === 0) return;

//     const ctx = gsap.context(() => {
//       // എപ്പോഴും 01-ൽ നിന്ന് തുടങ്ങാൻ initial state ഉറപ്പാക്കുന്നു
//       gsap.set(cards, { xPercent: 110, zIndex: 0, force3D: true });
//       gsap.set(cards[0], { xPercent: 0, zIndex: 2, force3D: true });
//       gsap.set(heading, { autoAlpha: 1, x: 0 });

//       const timeline = gsap.timeline({
//         paused: true,
//         repeat: -1,
//         repeatDelay: 0.3,
//       });

//       for (let i = 0; i < cards.length; i++) {
//         const current = cards[i];
//         const next = cards[(i + 1) % cards.length];

//         timeline
//           .to({}, { duration: 1.4 }) // ഓരോ കാർഡും കാണാനുള്ള സമയം
//           .set(next, { xPercent: 110, zIndex: 3, force3D: true })
//           .set(current, { zIndex: 2, force3D: true })
//           .to(
//             current,
//             {
//               xPercent: -110,
//               duration: 0.55,
//               ease: "power2.inOut",
//               force3D: true,
//             },
//             ">"
//           )
//           .to(
//             next,
//             {
//               xPercent: 0,
//               duration: 0.55,
//               ease: "power2.inOut",
//               force3D: true,
//             },
//             "<"
//           )
//           .set(current, { zIndex: 0, xPercent: 110 });
//       }

//       ScrollTrigger.create({
//         trigger: section,
//         start: "top 80%",
//         onEnter: () => {
//           timeline.progress(0).play();
//         },
//         onEnterBack: () => {
//           timeline.progress(0).play();
//         },
//         onLeave: () => {
//           timeline.pause();
//         },
//       });
//     }, sectionRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section ref={sectionRef} className="relative bg-[#F4EFE5]">
//       <div
//         ref={pinRef}
//         className="flex min-h-screen flex-col justify-center overflow-hidden px-6 py-16 md:px-16"
//       >
//         <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
//           <div ref={headingRef} className="relative z-10 lg:col-span-4">
//             <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.35em] text-[#667253] lg:mb-5">
//               THE ORIGO AMENITIES
//             </p>

//             <h2 className="font-serif text-3xl leading-tight text-[#292923] sm:text-5xl md:text-6xl">
//               Comfort in every
//               <span className="block italic text-[#667253]">little detail.</span>
//             </h2>

//             <p className="mt-4 hidden max-w-sm text-sm leading-8 text-[#292923]/65 lg:mt-6 lg:block">
//               It is the little things that make a stay memorable. Discover the
//               comforts and conveniences that make your time at Origo feel
//               special.
//             </p>

//             <div className="mt-5 flex items-center gap-3 lg:mt-8">
//               <span className="h-px w-12 bg-[#667253]" />
//               <span className="text-[9px] uppercase tracking-[0.25em] text-[#667253]">
//                 EXPLORE OUR FACILITIES
//               </span>
//             </div>
//           </div>

//           <div className="relative h-[56vh] min-h-[390px] overflow-hidden lg:col-span-8 lg:h-[72vh] lg:min-h-[520px]">
//             {experiences.map((experience, idx) => (
//               <article
//                 key={experience.number}
//                 ref={(el) => {
//                   cardsRef.current[idx] = el;
//                 }}
//                 className="absolute inset-0 flex flex-col bg-[#E6DDCF] will-change-transform"
//               >
//                 <div className="relative min-h-0 flex-1 overflow-hidden">
//                   <Image
//                     src={experience.image}
//                     alt={experience.title}
//                     fill
//                     sizes="(max-width: 1024px) 100vw, 65vw"
//                     className="object-cover"
//                   />

//                   <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#E6DDCF] via-[#E6DDCF]/65 to-transparent" />

//                   <span className="absolute right-5 top-5 font-serif text-3xl text-white">
//                     {experience.number}
//                   </span>
//                 </div>

//                 <div className="relative z-10 -mt-6 flex flex-col justify-between gap-2 bg-gradient-to-b from-transparent via-[#E6DDCF]/95 to-[#E6DDCF] px-5 pb-4 pt-7 sm:-mt-8 sm:flex-row sm:items-center sm:px-8 sm:pb-6 sm:pt-9">
//                   <div>
//                     <h3 className="font-serif text-2xl text-[#292923] sm:text-3xl">
//                       {experience.title}
//                     </h3>

//                     <p className="mt-1.5 max-w-md text-sm leading-6 text-[#292923]/65 sm:mt-2 sm:leading-7">
//                       {experience.description}
//                     </p>
//                   </div>

//                   <span className="hidden font-serif text-3xl text-[#667253] sm:block">
//                     ↗
//                   </span>
//                 </div>
//               </article>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


"use client";

import type React from "react";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    number: "01",
    title: "Comfortable Stay",
    description:
      "Enjoy a relaxing stay with clean rooms, comfortable beds and essential facilities.",
    image: "/images/rooms/deluxe-room.jpg",
  },
  {
    number: "02",
    title: "Guest Assistance",
    description:
      "Our welcoming team is here to help make your stay smooth and comfortable.",
    image: "/images/amenities/reception.jpg",
  },
  {
    number: "03",
    title: "Parking Facilities",
    description:
      "Enjoy convenient parking facilities during your visit to Origo.",
    image: "/images/amenities/parking.jpg",
  },
  {
    number: "04",
    title: "Modern Conveniences",
    description:
      "Enjoy everyday conveniences designed to make your stay easier and more comfortable.",
    image: "/images/amenities/convenience.jpg",
  },
  {
    number: "05",
    title: "Food & Dining",
    description: "Explore convenient dining options during your stay.",
    image: "/images/amenities/dining.jpg",
  },
];

export default function Experiences() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const heading = headingRef.current;
    const cards = cardsRef.current.filter((el): el is HTMLElement =>
      Boolean(el)
    );

    if (!section || !pin || !heading || cards.length === 0) return;

    const ctx = gsap.context(() => {
      // എപ്പോഴും 01-ൽ നിന്ന് തുടങ്ങാൻ initial state ഉറപ്പാക്കുന്നു
      gsap.set(cards, { xPercent: 110, zIndex: 0, force3D: true });
      gsap.set(cards[0], { xPercent: 0, zIndex: 2, force3D: true });
      gsap.set(heading, { autoAlpha: 1, x: 0, z: 0 });

      // Subtle 3D floating movement for the left heading box
      gsap.to(heading, {
        y: -10,
        z: 18,
        rotateX: 1.5,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      const timeline = gsap.timeline({
        paused: true,
        repeat: -1,
        repeatDelay: 0.3,
      });

      for (let i = 0; i < cards.length; i++) {
        const current = cards[i];
        const next = cards[(i + 1) % cards.length];

        timeline
          .to({}, { duration: 1.4 }) // ഓരോ കാർഡും കാണാനുള്ള സമയം
          .set(next, { xPercent: 110, zIndex: 3, force3D: true })
          .set(current, { zIndex: 2, force3D: true })
          .to(
            current,
            {
              xPercent: -110,
              duration: 0.55,
              ease: "power2.inOut",
              force3D: true,
            },
            ">"
          )
          .to(
            next,
            {
              xPercent: 0,
              duration: 0.55,
              ease: "power2.inOut",
              force3D: true,
            },
            "<"
          )
          .set(current, { zIndex: 0, xPercent: 110 });
      }

      ScrollTrigger.create({
        trigger: section,
        start: "top 80%",
        onEnter: () => {
          timeline.progress(0).play();
        },
        onEnterBack: () => {
          timeline.progress(0).play();
        },
        onLeave: () => {
          timeline.pause();
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleBoxMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = headingRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(el, {
      rotateY: x * 16,
      rotateX: -y * 16,
      z: 36,
      transformPerspective: 900,
      duration: 0.35,
      ease: "power2.out",
    });

    if (sheenRef.current) {
      gsap.to(sheenRef.current, {
        opacity: 0.55,
        x: `${x * 60}%`,
        y: `${y * 60}%`,
        duration: 0.35,
        ease: "power2.out",
      });
    }
  };

  const handleBoxLeave = () => {
    const el = headingRef.current;
    if (!el) return;

    gsap.to(el, {
      rotateY: 0,
      rotateX: 0,
      z: 0,
      duration: 0.65,
      ease: "power2.out",
    });

    if (sheenRef.current) {
      gsap.to(sheenRef.current, {
        opacity: 0,
        x: "0%",
        y: "0%",
        duration: 0.5,
        ease: "power2.out",
      });
    }
  };

  return (
    <section ref={sectionRef} className="relative bg-[#F4EFE5]">
      <div
        ref={pinRef}
        className="flex min-h-screen flex-col justify-center overflow-hidden px-6 py-16 md:px-16"
      >
        <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* 3D Perspective Wrapper */}
          <div
            className="relative z-10 lg:col-span-4"
            style={{ perspective: "1100px" }}
          >
            {/* Soft 3D Ground Shadow */}
            <div className="pointer-events-none absolute -inset-x-3 -bottom-4 h-10 rounded-full bg-[#292923]/15 blur-xl" />

            <div
              ref={headingRef}
              onMouseMove={handleBoxMove}
              onMouseLeave={handleBoxLeave}
              style={{ transformStyle: "preserve-3d" }}
              className="relative overflow-hidden rounded-3xl border border-[#DCCBB4] bg-[#FAF7F2] p-6 shadow-[0_28px_60px_rgba(41,41,35,0.16),inset_0_1px_0_rgba(255,255,255,0.85)] will-change-transform lg:p-8"
            >
              {/* Subtle Light Sheen */}
              <div
                ref={sheenRef}
                className="pointer-events-none absolute -inset-12 rounded-full bg-[radial-gradient(circle,rgba(220,203,180,0.45)_0%,transparent_65%)] opacity-0"
              />

              <div
                className="relative z-10"
                style={{ transform: "translateZ(24px)" }}
              >
                <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.35em] text-[#667253] lg:mb-5">
                  THE ORIGO AMENITIES
                </p>

                <h2 className="font-serif text-3xl leading-tight text-[#292923] sm:text-5xl lg:text-5xl">
                  Comfort in every
                  <span className="block italic text-[#667253]">
                    little detail.
                  </span>
                </h2>

                <p className="mt-4 hidden max-w-sm text-sm leading-8 text-[#292923]/65 lg:mt-6 lg:block">
                  It is the little things that make a stay memorable. Discover
                  the comforts and conveniences that make your time at Origo
                  feel special.
                </p>

                <div className="mt-5 flex items-center gap-3 border-t border-[#DCCBB4]/80 pt-4 lg:mt-7">
                  <span className="h-px w-10 bg-[#667253]" />
                  <span className="text-[9px] uppercase tracking-[0.25em] text-[#667253]">
                    EXPLORE OUR FACILITIES
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative h-[56vh] min-h-[390px] overflow-hidden lg:col-span-8 lg:h-[72vh] lg:min-h-[520px]">
            {experiences.map((experience, idx) => (
              <article
                key={experience.number}
                ref={(el) => {
                  cardsRef.current[idx] = el;
                }}
                className="absolute inset-0 flex flex-col bg-[#E6DDCF] will-change-transform"
              >
                <div className="relative min-h-0 flex-1 overflow-hidden">
                  <Image
                    src={experience.image}
                    alt={experience.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 65vw"
                    className="object-cover"
                  />

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#E6DDCF] via-[#E6DDCF]/65 to-transparent" />

                  <span className="absolute right-5 top-5 font-serif text-3xl text-white">
                    {experience.number}
                  </span>
                </div>

                <div className="relative z-10 -mt-6 flex flex-col justify-between gap-2 bg-gradient-to-b from-transparent via-[#E6DDCF]/95 to-[#E6DDCF] px-5 pb-4 pt-7 sm:-mt-8 sm:flex-row sm:items-center sm:px-8 sm:pb-6 sm:pt-9">
                  <div>
                    <h3 className="font-serif text-2xl text-[#292923] sm:text-3xl">
                      {experience.title}
                    </h3>

                    <p className="mt-1.5 max-w-md text-sm leading-6 text-[#292923]/65 sm:mt-2 sm:leading-7">
                      {experience.description}
                    </p>
                  </div>

                  <span className="hidden font-serif text-3xl text-[#667253] sm:block">
                    ↗
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}