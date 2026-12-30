
// import Image from "next/image";

// const experiences = [
//   {
//     title: "Nature & Outdoors",
//     description: "Discover the beauty of the natural surroundings.",
//     image: "/images/experiences/nature.jpg",
//   },
//   {
//     title: "Dining Experience",
//     description: "Enjoy memorable moments with delicious food.",
//     image: "/images/experiences/dining.jpg",
//   },
//   {
//     title: "Relax & Unwind",
//     description: "Take a break and enjoy a peaceful atmosphere.",
//     image: "/images/experiences/relaxation.jpg",
//   },
// ];

// export default function Experiences() {
//   return (
//     <section
//       id="experiences"
//       className="bg-[#F4EFE5] px-6 py-24 md:px-16"
//     >
//       <div className="mx-auto max-w-7xl">

//         {/* Section heading */}
//         <div className="mb-14 text-center">
//           <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#667253]">
//             Discover More
//           </p>

//           <h2 className="text-4xl md:text-5xl">
//             Experiences at Origo
//           </h2>

//           <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#292923]/75">
//             Make your stay special with moments of relaxation,
//             discovery and memorable experiences.
//           </p>
//         </div>

//         {/* Experience cards */}
//         <div className="grid gap-8 md:grid-cols-3">
//           {experiences.map((experience) => (
//             <div
//               key={experience.title}
//               className="border border-[#DCCBB4] text-center"
//             >
//               {/* Experience Image */}
//               <div className="relative h-64">
//                 <Image
//                   src={experience.image}
//                   alt={experience.title}
//                   fill
//                   sizes="(max-width: 768px) 100vw, 33vw"
//                   className="object-cover"
//                 />
//               </div>

//               <div className="p-9">
//                 <h3 className="mb-4 text-2xl">
//                   {experience.title}
//                 </h3>

//                 <p className="leading-7 text-[#292923]/75">
//                   {experience.description}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// }

//before gsap
// "use client";

// import Image from "next/image";
// import { useEffect, useRef, useState } from "react";

// const amenities = [
//   {
//     number: "01",
//     title: "Comfortable Stay",
//     description:
//       "Enjoy a relaxing stay with clean rooms, comfortable beds and essential facilities.",
//     image: "/images/rooms/deluxe-room.jpg",
//     label: "REST & RELAX",
//   },
//   {
//     number: "02",
//     title: "Guest Convenience",
//     description:
//       "Everyday conveniences designed to make your stay simple and comfortable.",
//     image: "/images/experiences/nature.jpg",
//     label: "THOUGHTFUL DETAILS",
//   },
//   {
//     number: "03",
//     title: "Food & Dining",
//     description:
//       "Explore convenient dining options during your stay.",
//     image: "/images/experiences/dining.jpg",
//     label: "FOOD & MOMENTS",
//   },
// ];

// function useScrollReveal<T extends HTMLElement>() {
//   const elementRef = useRef<T | null>(null);
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     const element = elementRef.current;
//     if (!element) return;

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsVisible(true);
//           observer.unobserve(element);
//         }
//       },
//       {
//         threshold: 0.15,
//         rootMargin: "0px 0px -40px 0px",
//       }
//     );

//     observer.observe(element);

//     return () => observer.disconnect();
//   }, []);

//   return { elementRef, isVisible };
// }

// function AmenityCard({
//   amenity,
//   index,
//   featured = false,
// }: {
//   amenity: (typeof amenities)[number];
//   index: number;
//   featured?: boolean;
// }) {
// const { elementRef, isVisible } = useScrollReveal<HTMLElement>();
//   return (
//     <article
//       ref={elementRef}
//       className={`group ${
//         featured ? "lg:row-span-2" : ""
//       }`}
//       style={{
//         opacity: isVisible ? 1 : 0,
//         transform: isVisible
//           ? "translateY(0)"
//           : "translateY(45px)",
//         transition: `opacity 1s ease ${index * 180}ms, transform 1s cubic-bezier(0.22, 1, 0.36, 1) ${index * 180}ms`,
//       }}
//     >
//       {/* Image */}
//       <div
//         className={`relative overflow-hidden bg-[#DCCBB4] ${
//           featured
//             ? "h-[380px] sm:h-[480px] lg:h-[610px]"
//             : "h-[230px] sm:h-[280px]"
//         }`}
//         style={{
//           clipPath: isVisible
//             ? "inset(0 0 0 0)"
//             : "inset(0 0 100% 0)",
//           transition: `clip-path 1.3s cubic-bezier(0.76, 0, 0.24, 1) ${index * 180 + 100}ms`,
//         }}
//       >
//         <Image
//           src={amenity.image}
//           alt={amenity.title}
//           fill
//           sizes={
//             featured
//               ? "(max-width: 1024px) 100vw, 58vw"
//               : "(max-width: 768px) 100vw, 42vw"
//           }
//           className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
//         />

//         <div className="absolute inset-0 bg-gradient-to-t from-[#292923]/35 via-transparent to-transparent" />

//         <span className="absolute bottom-5 left-5 text-[10px] tracking-[0.25em] text-white">
//           {amenity.label}
//         </span>

//         <span className="absolute right-5 top-5 font-serif text-2xl text-white/90">
//           {amenity.number}
//         </span>
//       </div>

//       {/* Text */}
//       <div
//         className={`flex flex-col justify-between gap-4 border-b border-[#667253]/20 py-6 sm:flex-row sm:items-start ${
//           featured ? "lg:py-8" : "lg:py-6"
//         }`}
//         style={{
//           opacity: isVisible ? 1 : 0,
//           transform: isVisible
//             ? "translateY(0)"
//             : "translateY(20px)",
//           transition: `opacity 800ms ease ${index * 180 + 500}ms, transform 800ms ease ${index * 180 + 500}ms`,
//         }}
//       >
//         <div>
//           <h3 className="font-serif text-2xl text-[#292923] sm:text-3xl">
//             {amenity.title}
//           </h3>

//           <p className="mt-3 max-w-md text-sm leading-7 text-[#292923]/65">
//             {amenity.description}
//           </p>
//         </div>

//         <span className="mt-1 text-2xl text-[#667253] transition-transform duration-300 group-hover:translate-x-2">
//           ↗
//         </span>
//       </div>
//     </article>
//   );
// }

// export default function Experiences() {
// const { elementRef, isVisible } = useScrollReveal<HTMLDivElement>();
//   return (
//     <section className="overflow-hidden bg-[#F4EFE5] px-6 py-24 md:px-16 md:py-32">
//       <div className="mx-auto max-w-7xl">

//         {/* Editorial Section Heading */}
//         <div
//           ref={elementRef}
//           className="mb-16 grid gap-8 md:mb-20 md:grid-cols-2 md:items-end"
//           style={{
//             opacity: isVisible ? 1 : 0,
//             transform: isVisible
//               ? "translateY(0)"
//               : "translateY(35px)",
//             transition:
//               "opacity 1s ease, transform 1s cubic-bezier(0.22, 1, 0.36, 1)",
//           }}
//         >
//           <div>
//             <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.35em] text-[#667253]">
//               THE ORIGO EXPERIENCE
//             </p>

//             <h2 className="max-w-xl font-serif text-4xl leading-[1.15] text-[#292923] sm:text-5xl md:text-6xl">
//               Thoughtful comforts,
//               <span className="block italic text-[#667253]">
//                 naturally.
//               </span>
//             </h2>
//           </div>

//           <div className="md:justify-self-end md:pb-2">
//             <p className="max-w-md text-sm leading-8 text-[#292923]/65 md:text-base">
//               It is the little things that make a stay memorable.
//               Discover the comforts and conveniences that make
//               your time at Origo feel special.
//             </p>

//             <div className="mt-6 flex items-center gap-3">
//               <span className="h-px w-12 bg-[#667253]" />
//               <span className="text-[9px] uppercase tracking-[0.25em] text-[#667253]">
//                 EXPLORE OUR FACILITIES
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* Editorial Amenities Layout */}
//         <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">

//           {/* Featured Amenity */}
//           <div className="lg:col-span-7">
//             <AmenityCard
//               amenity={amenities[0]}
//               index={0}
//               featured
//             />
//           </div>

//           {/* Supporting Amenities */}
//           <div className="flex flex-col gap-10 lg:col-span-5 lg:justify-between">
//             <AmenityCard
//               amenity={amenities[1]}
//               index={1}
//             />

//             <AmenityCard
//               amenity={amenities[2]}
//               index={2}
//             />
//           </div>

//         </div>

//         {/* Bottom Detail */}
//         <div className="mt-16 flex items-center justify-between border-t border-[#667253]/20 pt-6">
//           <p className="text-[9px] uppercase tracking-[0.25em] text-[#292923]/50">
//             COMFORT IN EVERY DETAIL
//           </p>

//           <p className="font-serif text-sm italic text-[#667253]">
//             Your stay, your space.
//           </p>
//         </div>

//       </div>
//     </section>
//   );
// }


//using gsap


// "use client";

// import Image from "next/image";
// import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// const experiences = [
//   {
//     number: "01",
//     title: "Comfortable Stay",
//     description:
//       "Enjoy a relaxing stay with clean rooms, comfortable beds and essential facilities.",
//     image: "/images/rooms/deluxe-room.jpg",
//     label: "REST & RELAX",
//   },
//   {
//     number: "02",
//     title: "Guest Assistance",
//     description:
//       "Our welcoming team is here to help make your stay smooth and comfortable.",
//     image: "/images/amenities/reception.jpg",
//     label: "HERE TO HELP",
//   },
// {
//     number: "03",
//     title: "Parking Facilities",
//     description:
//       "Enjoy convenient parking facilities during your visit to Origo.",
//     image: "/images/amenities/parking.jpg",
//     label: "EASY ARRIVAL",
//   },

//   {
//     number: "04",
//     title: "Modern Conveniences",
//     description:
//       "Enjoy everyday conveniences designed to make your stay easier and more comfortable.",
//     image: "/images/amenities/convenience.jpg",
//     label: "EVERYDAY COMFORT",
//   },
//   {
//     number: "05",
//     title: "Food & Dining",
//     description:
//       "Explore convenient dining options during your stay.",
//     image: "/images/experiences/dining.jpg",
//     label: "FOOD & MOMENTS",
//   },
// ];

// export default function Experiences() {
//   const sectionRef = useRef<HTMLElement>(null);
//   const pinRef = useRef<HTMLDivElement>(null);
// const headingRef = useRef<HTMLDivElement>(null);

// useEffect(() => {
//   gsap.registerPlugin(ScrollTrigger);

//   const section = sectionRef.current;
//   const pin = pinRef.current;
//   const heading = headingRef.current;

//   if (!section || !pin || !heading) return;

//   const ctx = gsap.context(() => {
//     const cards = gsap.utils.toArray<HTMLElement>(
//       ".experience-card"
//     );

//     // Initially, show the first image and keep
//     // the remaining images outside on the right.
//     gsap.set(cards, { xPercent: 110 });
//     gsap.set(cards[0], { xPercent: 0 });

//     // Initially show the heading.
//     gsap.set(heading, {
//       autoAlpha: 1,
//       x: 0,
//     });

//     const timeline = gsap.timeline({
//       scrollTrigger: {
//         trigger: section,
//         start: "top top",
//         end: () => `+=${window.innerHeight * 3}`,
//         pin: pin,
//         scrub: 1,
//         invalidateOnRefresh: true,
//       },
//     });

//     // Hide the heading only once, when scrolling begins.
//     timeline.to(heading, {
//       autoAlpha: 0,
//       x: -30,
//       duration: 0.25,
//       ease: "power2.in",
//     });

//     // Move each image from right to left.
//     for (let i = 0; i < cards.length - 1; i++) {
//       timeline.to(
//         cards[i],
//         {
//           xPercent: -110,
//           duration: 1,
//           ease: "none",
//         },
//         ">"
//       );

//       timeline.to(
//         cards[i + 1],
//         {
//           xPercent: 0,
//           duration: 1,
//           ease: "none",
//         },
//         "<"
//       );
//     }
//   }, section);

//   return () => ctx.revert();
// }, []);

//   return (
//     <section
//       ref={sectionRef}
//       className="relative bg-[#F4EFE5]"
//     >
//       <div
//         ref={pinRef}
//         className="flex min-h-screen flex-col justify-center overflow-hidden px-6 py-16 md:px-16"
//       >
//         <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-12 lg:items-center">

//           {/* Left Side - Fixed Heading */}
// <div
//   ref={headingRef}
//   className="relative z-10 lg:col-span-4"
// >            <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.35em] text-[#667253]">
//               THE ORIGO AMENITIES
//             </p>

//             <h2 className="font-serif text-4xl leading-tight text-[#292923] sm:text-5xl md:text-6xl">
//              Comfort in every
// <span className="block italic text-[#667253]">
//   little detail.
// </span>
//             </h2>

//             <p className="mt-6 max-w-sm text-sm leading-8 text-[#292923]/65">
//               It is the little things that make a stay memorable.
//               Discover the comforts and conveniences that make
//               your time at Origo feel special.
//             </p>

//             <div className="mt-8 flex items-center gap-3">
//               <span className="h-px w-12 bg-[#667253]" />
//               <span className="text-[9px] uppercase tracking-[0.25em] text-[#667253]">
//                 EXPLORE OUR FACILITIES
//               </span>
//             </div>
//           </div>

//           {/* Right Side - Sliding Experiences */}
// <div className="relative h-[55vh] min-h-[380px] lg:col-span-8 lg:h-[72vh] lg:min-h-[520px]">            {experiences.map((experience) => (
//               <article
//                 key={experience.number}
//                 className="experience-card absolute inset-0 flex flex-col bg-[#E6DDCF]"
//               >
//                 {/* Image */}
//                 <div className="relative min-h-0 flex-1 overflow-hidden">
//                   <Image
//                     src={experience.image}
//                     alt={experience.title}
//                     fill
//                     sizes="(max-width: 1024px) 100vw, 65vw"
//                     className="object-cover"
//                   />

//                   <div className="absolute inset-0 bg-gradient-to-t from-[#292923]/40 via-transparent to-transparent" />

//                   <span className="absolute bottom-5 left-5 text-[10px] tracking-[0.25em] text-white">
//                     {experience.label}
//                   </span>

//                   <span className="absolute right-5 top-5 font-serif text-3xl text-white">
//                     {experience.number}
//                   </span>
//                 </div>

//                 {/* Description */}
//                 <div className="flex flex-col justify-between gap-3 bg-[#E6DDCF] px-5 py-5 sm:flex-row sm:items-center sm:px-8 sm:py-6">
//                   <div>
//                     <h3 className="font-serif text-2xl text-[#292923] sm:text-3xl">
//                       {experience.title}
//                     </h3>

//                     <p className="mt-2 max-w-md text-sm leading-7 text-[#292923]/65">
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
//     label: "FOOD & MOMENTS",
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

//     let mm: gsap.MatchMedia | null = null;

//     const ctx = gsap.context(() => {
//       gsap.set(cards, { xPercent: 110 });
//       gsap.set(cards[0], { xPercent: 0 });
//       gsap.set(heading, { autoAlpha: 1, x: 0 });

//       const timeline = gsap.timeline({
//         scrollTrigger: {
//           id: "experiences-pin",
//           trigger: section,
//           start: "top top",
//           end: () => `+=${window.innerHeight * cards.length}`,
//           pin: pin,
//           pinSpacing: true,
//           scrub: 1,
//           anticipatePin: 1,
//           invalidateOnRefresh: true,
//         },
//       });

//       mm = gsap.matchMedia();
//       mm.add("(min-width: 1024px)", () => {
//         timeline.to(heading, {
//           autoAlpha: 0,
//           x: -30,
//           duration: 0.25,
//           ease: "power2.in",
//         });
//       });

//       for (let i = 0; i < cards.length - 1; i++) {
//         timeline
//           .to(
//             cards[i],
//             {
//               xPercent: -110,
//               duration: 1,
//               ease: "none",
//             },
//             ">"
//           )
//           .to(
//             cards[i + 1],
//             {
//               xPercent: 0,
//               duration: 1,
//               ease: "none",
//             },
//             "<"
//           );
//       }
//     }, sectionRef);

//     return () => {
//       mm?.revert();
//       ctx.revert();
//     };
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

//           <div className="relative h-[56vh] min-h-[390px] lg:col-span-8 lg:h-[72vh] lg:min-h-[520px]">
//             {experiences.map((experience, idx) => (
//               <article
//                 key={experience.number}
//                 ref={(el) => {
//                   cardsRef.current[idx] = el;
//                 }}
// className="absolute inset-0 flex flex-col bg-[#E6DDCF]"
// >
//                 <div className="relative min-h-0 flex-1 overflow-hidden">
//                   <Image
//                     src={experience.image}
//                     alt={experience.title}
//                     fill
//                     sizes="(max-width: 1024px) 100vw, 65vw"
//                     className="object-cover"
//                   />

// <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#E6DDCF] via-[#E6DDCF]/65 to-transparent" />
//                   <span className="absolute bottom-5 left-5 text-[10px] tracking-[0.25em] text-white">
//                     {experience.label}
//                   </span>

//                   <span className="absolute right-5 top-5 font-serif text-3xl text-white">
//                     {experience.number}
//                   </span>
//                 </div>

// <div className="relative z-10 -mt-6 flex flex-col justify-between gap-2 bg-gradient-to-b from-transparent via-[#E6DDCF]/95 to-[#E6DDCF] px-5 pt-7 pb-4 sm:-mt-8 sm:flex-row sm:items-center sm:px-8 sm:pt-9 sm:pb-6">      
//             <div>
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
  const cardsRef = useRef<(HTMLElement | null)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const heading = headingRef.current;
    const cards = cardsRef.current.filter((el): el is HTMLElement => Boolean(el));

    if (!section || !pin || !heading || cards.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.set(cards, { xPercent: 110 });
      gsap.set(cards[0], { xPercent: 0 });
      gsap.set(heading, { autoAlpha: 1, x: 0 });

const timeline = gsap.timeline({
  repeat: -1,
  repeatDelay: 0.3,
});

for (let i = 0; i < cards.length; i++) {
  const current = cards[i];
  const next = cards[(i + 1) % cards.length];

  timeline
    .to({}, { duration: 1.1 }) // ഓരോ കാർഡും നിൽക്കുന്ന സമയം (നേരത്തെ 2.2 ആയിരുന്നു)
    .set(next, { xPercent: 105, zIndex: 2, force3D: true })
    .set(current, { zIndex: 1, force3D: true })
    .to(
      current,
      {
        xPercent: -105,
        duration: 0.45, // സ്ലൈഡ് വേഗത (നേരത്തെ 0.9 ആയിരുന്നു)
        ease: "power2.out",
        force3D: true,
      },
      ">"
    )
    .to(
      next,
      {
        xPercent: 0,
        duration: 0.45,
        ease: "power2.out",
        force3D: true,
      },
      "<"
    );
}

      for (let i = 0; i < cards.length; i++) {
        const current = cards[i];
        const next = cards[(i + 1) % cards.length];

        timeline
          .to({}, { duration: 2.2 }) // ഓരോ കാർഡും കാണാനുള്ള സമയം
          .set(next, { xPercent: 110, zIndex: 2 })
          .set(current, { zIndex: 1 })
          .to(
            current,
            {
              xPercent: -110,
              duration: 0.9,
              ease: "power2.inOut",
            },
            ">"
          )
          .to(
            next,
            {
              xPercent: 0,
              duration: 0.9,
              ease: "power2.inOut",
            },
            "<"
          );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-[#F4EFE5]">
      <div
        ref={pinRef}
        className="flex min-h-screen flex-col justify-center overflow-hidden px-6 py-16 md:px-16"
      >
        <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div ref={headingRef} className="relative z-10 lg:col-span-4">
            <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.35em] text-[#667253] lg:mb-5">
              THE ORIGO AMENITIES
            </p>

            <h2 className="font-serif text-3xl leading-tight text-[#292923] sm:text-5xl md:text-6xl">
              Comfort in every
              <span className="block italic text-[#667253]">little detail.</span>
            </h2>

            <p className="mt-4 hidden max-w-sm text-sm leading-8 text-[#292923]/65 lg:mt-6 lg:block">
              It is the little things that make a stay memorable. Discover the
              comforts and conveniences that make your time at Origo feel
              special.
            </p>

            <div className="mt-5 flex items-center gap-3 lg:mt-8">
              <span className="h-px w-12 bg-[#667253]" />
              <span className="text-[9px] uppercase tracking-[0.25em] text-[#667253]">
                EXPLORE OUR FACILITIES
              </span>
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