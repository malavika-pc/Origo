// "use client";

// import Header from "@/components/layout/Header";
// import Footer from "@/components/layout/Footer";
// import Image from "next/image";
// import Link from "next/link";
// import { useEffect, useRef, useState } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// type DetailTrailCard = {
//   id: number;
//   x: number;
//   y: number;
//   rotate: number;
//   label: string;
//   detail: string;
// };

// const stayBasics = [
//   { label: "Easy Check-In", detail: "Simple, hassle-free arrival" },
//   { label: "Clean & Quiet", detail: "Comfortable rooms for restful sleep" },
//   { label: "Convenient Access", detail: "Well-connected base in Wayanad" },
//   { label: "Local Tips", detail: "Honest help finding your way around" },
// ];

// const pillars = [
//   {
//     number: "01",
//     title: "Comfort",
//     description:
//       "Clean, quiet rooms and the essentials you need to rest well after a day of travelling.",
//     note: "Restful sleep & tidy spaces",
//   },
//   {
//     number: "02",
//     title: "Clarity",
//     description:
//       "Straightforward hospitality with clear communication, honest pricing, and no unnecessary fuss.",
//     note: "Simple booking & check-in",
//   },
//   {
//     number: "03",
//     title: "Warmth",
//     description:
//       "A polite, welcoming team ready to help whenever you need directions or a local recommendation.",
//     note: "Friendly, unhurried support",
//   },
// ];

// const nearbyPlaces = [
//   {
//     number: "01",
//     name: "Pookode Lake",
//     category: "Nature & Relaxation",
//     description:
//       "A peaceful freshwater lake surrounded by greenery—an easy stop for a quiet morning or afternoon walk.",
//     image: "/images/experiences/nature.jpg",
//   },
//   {
//     number: "02",
//     name: "Wayanad Hills",
//     category: "Scenic Drive",
//     description:
//       "Take in the rolling green hills and cool air that make this region a calm break from city routines.",
//     image: "/images/hero/about-view.jpg",
//   },
//   {
//     number: "03",
//     name: "Local Surroundings",
//     category: "Explore at Your Pace",
//     description:
//       "Use Origo as a relaxed base while you visit nearby towns, viewpoints, and everyday local spots.",
//     image: "/images/hero/hero-main.jpg",
//   },
// ];

// export default function AboutPage() {
//   const pageRef = useRef<HTMLElement>(null);
// const heroRef = useRef<HTMLElement>(null);
//   const lastPosRef = useRef<{ x: number; y: number } | null>(null);
//   const trailIdRef = useRef(0);
//   const itemIndexRef = useRef(0);
//   const hideTimeoutRef = useRef<number | undefined>(undefined);

//   const [activePlace, setActivePlace] = useState(0);
//   const [detailCard, setDetailCard] = useState<DetailTrailCard | null>(null);

// const spawnDetailCard = (
//   clientX: number,
//   clientY: number,
//   options?: { force?: boolean }
// ) => {
//   const hero = heroRef.current;
//   if (!hero) return;

//   const rect = hero.getBoundingClientRect();
//   const rawX = clientX - rect.left;
//   const rawY = clientY - rect.top;

//   if (rawX < 0 || rawY < 0 || rawX > rect.width || rawY > rect.height) {
//     return;
//   }

//   const prev = lastPosRef.current;
//   if (!options?.force && prev && Math.hypot(rawX - prev.x, rawY - prev.y) < 125) {
//     return;
//   }
//   lastPosRef.current = { x: rawX, y: rawY };

//   const padX = Math.min(145, rect.width / 2);
//   const padY = Math.min(95, rect.height / 2);
//   const x = Math.min(Math.max(rawX, padX), Math.max(padX, rect.width - padX));
//   const y = Math.min(Math.max(rawY, padY), Math.max(padY, rect.height - padY));

//   const id = ++trailIdRef.current;
//   const item = stayBasics[itemIndexRef.current % stayBasics.length];
//   itemIndexRef.current += 1;

//   const rotate = Number((Math.random() * 10 - 5).toFixed(1));

//   setDetailCard({
//     id,
//     x,
//     y,
//     rotate,
//     label: item.label,
//     detail: item.detail,
//   });

//   if (hideTimeoutRef.current) {
//     window.clearTimeout(hideTimeoutRef.current);
//   }

//   hideTimeoutRef.current = window.setTimeout(() => {
//     setDetailCard((curr) => (curr?.id === id ? null : curr));
//   }, 1450);
// };

//   useEffect(() => {
//     return () => {
//       if (hideTimeoutRef.current) {
//         window.clearTimeout(hideTimeoutRef.current);
//       }
//     };
//   }, []);

//   useEffect(() => {
//     gsap.registerPlugin(ScrollTrigger);

//     const page = pageRef.current;
//     if (!page) return;

//     const prefersReducedMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     ).matches;

//     if (prefersReducedMotion) return;

//     const ctx = gsap.context(() => {
//       gsap.fromTo(
//         ".about-hero-img",
//         { scale: 1.08 },
//         { scale: 1, duration: 1.6, ease: "power2.out" }
//       );

//       gsap.from(".about-hero-content > *", {
//         opacity: 0,
//         y: 36,
//         duration: 0.9,
//         stagger: 0.16,
//         ease: "power3.out",
//         delay: 0.15,
//       });

//       gsap.utils.toArray<HTMLElement>(".about-heading").forEach((heading) => {
//         gsap.from(heading, {
//           scrollTrigger: {
//             trigger: heading,
//             start: "top 86%",
//             toggleActions: "play none none reverse",
//           },
//           opacity: 0,
//           y: 36,
//           duration: 0.85,
//           ease: "power3.out",
//         });
//       });

//       gsap.utils.toArray<HTMLElement>(".about-image-reveal").forEach((image) => {
//         gsap.from(image, {
//           clipPath: "inset(0 0 100% 0)",
//           duration: 1.2,
//           ease: "power3.inOut",
//           scrollTrigger: {
//             trigger: image,
//             start: "top 82%",
//             toggleActions: "play none none reverse",
//           },
//         });
//       });

//       gsap.utils
//         .toArray<HTMLElement>(".about-parallax-image")
//         .forEach((image) => {
//           gsap.fromTo(
//             image,
//             { yPercent: -6 },
//             {
//               yPercent: 6,
//               ease: "none",
//               scrollTrigger: {
//                 trigger: image.parentElement,
//                 start: "top bottom",
//                 end: "bottom top",
//                 scrub: true,
//               },
//             }
//           );
//         });

//       gsap.utils
//         .toArray<HTMLElement>(".experience-item")
//         .forEach((item, index) => {
//           gsap.from(item, {
//             scrollTrigger: {
//               trigger: item,
//               start: "top 86%",
//               toggleActions: "play none none reverse",
//             },
//             opacity: 0,
//             y: 32,
//             duration: 0.75,
//             delay: index * 0.1,
//             ease: "power3.out",
//           });
//         });

//       gsap.utils.toArray<HTMLElement>(".place-chapter").forEach((el, idx) => {
//         ScrollTrigger.create({
//           trigger: el,
//           start: "top center",
//           end: "bottom center",
//           onEnter: () => setActivePlace(idx),
//           onEnterBack: () => setActivePlace(idx),
//         });
//       });

//       gsap.from(".about-closing-content", {
//         scrollTrigger: {
//           trigger: ".about-closing",
//           start: "top 78%",
//           toggleActions: "play none none reverse",
//         },
//         opacity: 0,
//         y: 40,
//         duration: 0.9,
//         ease: "power3.out",
//       });
//     }, page);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <>
//       <Header />

//       <main ref={pageRef} className="overflow-x-clip bg-[#F4EFE5] text-[#292923]">
//         {/* 01 - Opening Hero with Single Non-Stacking Cursor Detail Pop */}
// <section
//   ref={heroRef}
//   onPointerMove={(e) => {
//     if (e.pointerType === "mouse") {
//       spawnDetailCard(e.clientX, e.clientY);
//     }
//   }}
//   onPointerDown={(e) => {
//     if (e.pointerType !== "mouse") {
//       spawnDetailCard(e.clientX, e.clientY, { force: true });
//     }
//   }}
//   onPointerLeave={(e) => {
//     if (e.pointerType === "mouse") {
//       lastPosRef.current = null;
//       setDetailCard(null);
//     }
//   }}
//   className="relative flex min-h-[84vh] items-center justify-center overflow-hidden px-6 text-center touch-pan-y"
// >
//   <div className="about-hero-img absolute inset-0">
//     <Image
//       src="/images/hero/hero-main.jpg"
//       alt="Origo surroundings in Wayanad"
//       fill
//       priority
//       sizes="100vw"
//       className="object-cover"
//     />
//   </div>

//   <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/45 to-black/65" />

//   {/* Full-hero cursor detail pop (single card, no stacking) */}
//   {detailCard && (
//     <div
//       key={detailCard.id}
//       className="origo-detail-pop pointer-events-none absolute z-30 max-w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-[#DCCBB4]/55 bg-[#181815]/95 px-4 py-2.5 text-left text-[#F4EFE5] shadow-2xl backdrop-blur-sm"
//       style={{
//         left: `${detailCard.x}px`,
//         top: `${detailCard.y}px`,
//         ["--detail-rotate" as string]: `${detailCard.rotate}deg`,
//       }}
//     >
//       <p className="font-serif text-sm text-[#DCCBB4] sm:text-base">
//         {detailCard.label}
//       </p>
//       <p className="text-[11px] leading-4 text-white/85">
//         {detailCard.detail}
//       </p>
//     </div>
//   )}

//   <div className="about-hero-content relative z-20 flex w-full max-w-5xl flex-col items-center text-white">
//     <p className="mb-4 text-xs uppercase tracking-[0.4em] text-[#DCCBB4]">
//       About Origo
//     </p>

//     <h1 className="select-none font-serif text-6xl font-bold uppercase tracking-[0.14em] text-white/95 sm:text-8xl md:text-[128px] md:leading-none">
//       ORIGO
//     </h1>

//     <p className="mt-5 max-w-xl text-base leading-8 text-white/85 md:text-lg">
//       A calm base in Wayanad—move across the image to reveal check-in,
//       comfort, access, and local basics.
//     </p>
//   </div>

//   <div className="pointer-events-none absolute bottom-7 left-6 z-20 hidden text-[10px] uppercase tracking-[0.3em] text-white/70 md:left-16 md:block">
//     Wayanad · Kerala
//   </div>

//   <div className="pointer-events-none absolute bottom-7 left-1/2 z-20 -translate-x-1/2 text-[10px] uppercase tracking-[0.32em] text-white/75">
//     Scroll to read ↓
//   </div>
// </section>
//         {/* 02 - Our Story */}
//         <section className="px-6 py-24 md:px-16 md:py-32">
//           <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2 md:gap-20">
//             <div>
//               <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#667253]">
//                 The Story of Origo
//               </p>

//               <h2 className="about-heading mb-8 font-serif text-4xl leading-tight md:text-5xl">
//                 Simple Stays, Done Well.
//               </h2>

//               <p className="mb-6 leading-8 text-[#292923]/75">
//                 Set amidst the greenery of Wayanad, Origo is built around a
//                 simple idea: when you travel, you want a clean room, a peaceful
//                 night&apos;s sleep, and people who make you feel welcome.
//               </p>

//               <p className="leading-8 text-[#292923]/75">
//                 Whether you are here for a weekend break, a family trip, or a
//                 short stopover, we focus on keeping everything comfortable,
//                 tidy, and easy from check-in to check-out.
//               </p>
//             </div>

//             <div className="about-image-reveal relative h-[420px] overflow-hidden rounded-sm md:h-[560px]">
//               <Image
//                 src="/images/hero/about-view.jpg"
//                 alt="Natural surroundings of Wayanad"
//                 fill
//                 sizes="(max-width: 768px) 100vw, 50vw"
//                 className="about-parallax-image scale-110 object-cover"
//               />
//             </div>
//           </div>
//         </section>

//         {/* 03 - What Matters to Us */}
//         <section className="bg-[#E9E2D5] px-6 py-24 md:px-16 md:py-32">
//           <div className="mx-auto max-w-7xl">
//             <div className="mb-16 max-w-2xl">
//               <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#667253]">
//                 What We Focus On
//               </p>

//               <h2 className="about-heading font-serif text-4xl leading-tight md:text-6xl">
//                 The basics that make a stay feel right.
//               </h2>
//             </div>

//             <div className="grid gap-12 md:grid-cols-3">
//               {pillars.map((pillar) => (
//                 <div
//                   key={pillar.number}
//                   className="experience-item group relative overflow-hidden border-t border-[#BDB6A8] pt-8"
//                 >
//                   <span
//                     aria-hidden="true"
//                     className="pointer-events-none absolute -top-2 right-0 select-none font-serif text-7xl text-[#667253]/10 transition-colors duration-500 group-hover:text-[#667253]/20"
//                   >
//                     {pillar.number}
//                   </span>

//                   <span className="mb-6 block text-xs uppercase tracking-[0.25em] text-[#667253]">
//                     {pillar.number}
//                   </span>

//                   <h3 className="mb-4 font-serif text-3xl text-[#292923]">
//                     {pillar.title}
//                   </h3>

//                   <p className="text-sm leading-7 text-[#292923]/70">
//                     {pillar.description}
//                   </p>

//                   <p className="mt-6 border-t border-[#BDB6A8]/50 pt-4 text-[10px] uppercase tracking-[0.25em] text-[#667253]">
//                     {pillar.note}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* 04 - Neighborhood Notes (Sticky Chapter Layout) */}
//         <section className="bg-[#292923] px-6 py-24 text-[#F4EFE5] md:px-16 md:py-32">
//           <div className="mx-auto max-w-7xl">
//             <div className="mb-16 max-w-2xl">
//               <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#C4C5A8]">
//                 Neighborhood Notes
//               </p>

//               <h2 className="about-heading font-serif text-4xl md:text-6xl">
//                 Around Wayanad.
//               </h2>

//               <p className="mt-5 max-w-lg text-sm leading-7 text-white/65">
//                 A few places worth keeping on your list while you&apos;re in the
//                 area.
//               </p>
//             </div>

//             <div className="grid items-start gap-12 md:grid-cols-12 md:gap-16">
//               <div className="md:sticky md:top-28 md:col-span-6">
//                 <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[180px] rounded-b-sm bg-[#1F1F1A]">
//                   {nearbyPlaces.map((place, idx) => (
//                     <Image
//                       key={place.number}
//                       src={place.image}
//                       alt={place.name}
//                       fill
//                       sizes="(max-width: 768px) 100vw, 45vw"
//                       className={`object-cover transition-all duration-700 ${
//                         idx === activePlace
//                           ? "scale-100 opacity-100"
//                           : "scale-105 opacity-0"
//                       }`}
//                     />
//                   ))}
//                   <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
//                   <p className="absolute bottom-5 left-6 text-[10px] uppercase tracking-[0.28em] text-[#DCCBB4]">
//                     {nearbyPlaces[activePlace].number} ·{" "}
//                     {nearbyPlaces[activePlace].name}
//                   </p>
//                 </div>
//               </div>

//               <div className="flex flex-col divide-y divide-white/15 md:col-span-6">
//                 {nearbyPlaces.map((place, idx) => {
//                   const isActive = idx === activePlace;
//                   return (
//                     <button
//                       key={place.number}
//                       type="button"
//                       onClick={() => setActivePlace(idx)}
//                       onMouseEnter={() => setActivePlace(idx)}
//                       className={`place-chapter py-10 text-left transition-opacity duration-300 md:py-16 ${
//                         isActive ? "opacity-100" : "opacity-50 hover:opacity-80"
//                       }`}
//                     >
//                       <div className="flex items-center justify-between">
//                         <span className="text-xs tracking-[0.25em] text-[#C4C5A8]">
//                           {place.number} / 03
//                         </span>
//                         <span className="text-[10px] uppercase tracking-[0.2em] text-white/55">
//                           {place.category}
//                         </span>
//                       </div>

//                       <h3 className="mb-4 mt-5 font-serif text-3xl text-white md:text-5xl">
//                         {place.name}
//                       </h3>

//                       <p className="max-w-md text-sm leading-7 text-white/70 md:text-base">
//                         {place.description}
//                       </p>
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>

//             <p className="mt-14 text-xs text-white/40">
//               Sample destination content. Actual nearby attractions and
//               distances should be confirmed once the hotel location is
//               finalised.
//             </p>
//           </div>
//         </section>

//         {/* 05 - Closing */}
//         <section className="about-closing px-6 py-28 text-center md:px-16 md:py-36">
//           <div className="about-closing-content mx-auto max-w-3xl">
//             <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#667253]">
//               Your Stay at Origo
//             </p>

//             <h2 className="mb-7 font-serif text-4xl leading-tight md:text-6xl">
//               A calm base for your trip.
//             </h2>

//             <p className="mx-auto mb-10 max-w-lg text-sm leading-8 text-[#292923]/65">
//               Take a look at our rooms or reach out with any questions about
//               availability and check-in details.
//             </p>

//             <div className="flex flex-wrap justify-center gap-4">
//               <Link
//                 href="/rooms"
//                 className="bg-[#667253] px-8 py-4 text-xs uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#292923]"
//               >
//                 Explore Our Rooms
//               </Link>

//               <Link
//                 href="/contact"
//                 className="border border-[#667253] px-8 py-4 text-xs uppercase tracking-[0.15em] transition-colors hover:bg-[#667253] hover:text-white"
//               >
//                 Contact Us
//               </Link>
//             </div>
//           </div>
//         </section>
//       </main>

//       <Footer />

//       <style jsx global>{`
//         .origo-detail-pop {
//           animation: origoDetailPop 1000ms cubic-bezier(0.22, 1, 0.36, 1)
//             forwards;
//         }

//         @keyframes origoDetailPop {
//           0% {
//             opacity: 0;
//             transform: translate(-50%, -35%) scale(0.8)
//               rotate(calc(var(--detail-rotate) * 1.4));
//           }
//           20% {
//             opacity: 1;
//             transform: translate(-50%, -50%) scale(1)
//               rotate(var(--detail-rotate));
//           }
//           75% {
//             opacity: 1;
//             transform: translate(-50%, -55%) scale(1.02)
//               rotate(var(--detail-rotate));
//           }
//           100% {
//             opacity: 0;
//             transform: translate(-50%, -68%) scale(0.94)
//               rotate(calc(var(--detail-rotate) * 0.6));
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .origo-detail-pop {
//             animation: none !important;
//             opacity: 0 !important;
//           }
//         }
//       `}</style>
//     </>
//   );
// }



// "use client";

// import Header from "@/components/layout/Header";
// import Footer from "@/components/layout/Footer";
// import Image from "next/image";
// import Link from "next/link";
// import { useEffect, useRef, useState } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// type DetailTrailCard = {
//   id: number;
//   x: number;
//   y: number;
//   rotate: number;
//   label: string;
//   detail: string;
// };

// type BookSpread = {
//   number: string;
//   folio: string;
//   kicker: string;
//   leftTitle: string;
//   leftSubtitle: string;
//   rightHeading: string;
//   rightBody: string[];
//   highlights?: string[];
//   image?: string;
//   cta?: { label: string; href: string; variant: "solid" | "outline" }[];
// };

// const stayBasics = [
//   { label: "Easy Check-In", detail: "Simple, hassle-free arrival" },
//   { label: "Clean & Quiet", detail: "Comfortable rooms for restful sleep" },
//   { label: "Convenient Access", detail: "Well-connected base in Wayanad" },
//   { label: "Local Tips", detail: "Honest help finding your way around" },
// ];

// const bookSpreads: BookSpread[] = [
//   {
//     number: "01",
//     folio: "01 / 07",
//     kicker: "What We Focus On",
//     leftTitle: "Comfort",
//     leftSubtitle: "Restful sleep & tidy spaces",
//     rightHeading: "Unhurried rest after travel.",
//     rightBody: [
//       "Clean, quiet rooms and the essentials you need to rest well after a day of travelling.",
//     ],
//     highlights: [
//       "Fresh linens & calm lighting",
//       "Sound-softened room atmosphere",
//       "Consistent housekeeping",
//     ],
//   },
//   {
//     number: "02",
//     folio: "02 / 07",
//     kicker: "What We Focus On",
//     leftTitle: "Clarity",
//     leftSubtitle: "Simple booking & check-in",
//     rightHeading: "Straightforward hospitality.",
//     rightBody: [
//       "Straightforward hospitality with clear communication, honest pricing, and no unnecessary fuss.",
//     ],
//     highlights: [
//       "Transparent tariff details",
//       "Smooth arrival instructions",
//       "No last-minute surprises",
//     ],
//   },
//   {
//     number: "03",
//     folio: "03 / 07",
//     kicker: "What We Focus On",
//     leftTitle: "Warmth",
//     leftSubtitle: "Friendly, unhurried support",
//     rightHeading: "Help when you need it.",
//     rightBody: [
//       "A polite, welcoming team ready to help whenever you need directions or a local recommendation.",
//     ],
//     highlights: [
//       "Honest local guidance",
//       "Attentive day & night desk",
//       "Relaxed, personal care",
//     ],
//   },
//   {
//     number: "04",
//     folio: "04 / 07",
//     kicker: "Neighborhood Notes",
//     leftTitle: "Pookode Lake",
//     leftSubtitle: "Nature & Relaxation",
//     rightHeading: "Still water & green edges.",
//     rightBody: [
//       "A peaceful freshwater lake surrounded by greenery—an easy stop for a quiet morning or afternoon walk.",
//     ],
//     image: "/images/amenities/nature.jpg",
//   },
//   {
//     number: "05",
//     folio: "05 / 07",
//     kicker: "Neighborhood Notes",
//     leftTitle: "Wayanad Hills",
//     leftSubtitle: "Scenic Drive",
//     rightHeading: "A calm break from routine.",
//     rightBody: [
//       "Take in the rolling green hills and cool air that make this region a calm break from city routines.",
//     ],
//     image: "/images/hero/about-view.jpg",
//   },
//   {
//     number: "06",
//     folio: "06 / 07",
//     kicker: "Neighborhood Notes",
//     leftTitle: "Local Surroundings",
//     leftSubtitle: "Explore at Your Pace",
//     rightHeading: "Your relaxed Wayanad base.",
//     rightBody: [
//       "Use Origo as a relaxed base while you visit nearby towns, viewpoints, and everyday local spots.",
//     ],
//     image: "/images/hero/hero-main.jpg",
//   },
//   {
//     number: "07",
//     folio: "07 / 07",
//     kicker: "Your Stay at Origo",
//     leftTitle: "A calm base for your trip.",
//     leftSubtitle: "Rooms & Enquiries",
//     rightHeading: "Ready when you are.",
//     rightBody: [
//       "Take a look at our rooms or reach out with any questions about availability and check-in details.",
//     ],
//     highlights: [
//       "Flexible stay enquiries",
//       "Direct room assistance",
//       "Easy Wayanad location",
//     ],
//     cta: [
//       { label: "Explore Our Rooms", href: "/rooms", variant: "solid" },
//       { label: "Contact Us", href: "/contact", variant: "outline" },
//     ],
//   },
// ];

// function TextFlipBook() {
//   const [current, setCurrent] = useState(0);
//   const [flipKey, setFlipKey] = useState(0);
//   const [flipDir, setFlipDir] = useState<"next" | "prev">("next");
//   const [isFlipping, setIsFlipping] = useState(false);
//   const dragStartXRef = useRef<number | null>(null);
//   const flipTimerRef = useRef<number | undefined>(undefined);

//   const turnPage = (dir: "next" | "prev", targetIndex: number) => {
//     if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
//     setFlipDir(dir);
//     setCurrent(targetIndex);
//     setFlipKey((k) => k + 1);
//     setIsFlipping(true);
//     flipTimerRef.current = window.setTimeout(() => {
//       setIsFlipping(false);
//     }, 680);
//   };

//   const goNext = () => {
//     turnPage("next", (current + 1) % bookSpreads.length);
//   };

//   const goPrev = () => {
//     turnPage("prev", (current - 1 + bookSpreads.length) % bookSpreads.length);
//   };

//   useEffect(() => {
//     return () => {
//       if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
//     };
//   }, []);

//   const spread = bookSpreads[current];

//   return (
//     <section className="border-t border-[#292923]/10 bg-[#E4DCCB] px-6 py-20 text-[#292923] md:px-16 md:py-28">
//       <div className="mx-auto max-w-7xl">
//         <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
//           <div>
//             <p className="text-xs uppercase tracking-[0.3em] text-[#667253]">
//               Origo Journal · {spread.folio}
//             </p>
//             <h2 className="mt-2 font-serif text-3xl text-[#292923] md:text-5xl">
//               {spread.kicker}
//             </h2>
//           </div>

//           <p className="text-[11px] uppercase tracking-[0.22em] text-[#667253]">
//             Tap or swipe page to turn
//           </p>
//         </div>

//         <div
//           onPointerDown={(e) => {
//             dragStartXRef.current = e.clientX;
//           }}
//           onPointerUp={(e) => {
//             if (dragStartXRef.current === null) return;
//             const delta = e.clientX - dragStartXRef.current;
//             dragStartXRef.current = null;
//             if (delta > 50) goPrev();
//             else if (delta < -50) goNext();
//           }}
//           className="relative mx-auto w-full max-w-[900px] cursor-pointer select-none touch-pan-y"
//           style={{ perspective: "2400px" }}
//         >
// {/* Book Cover Frame + Paper Edge Thickness */}
//           <div className="rounded-[20px] border border-[#667253]/30 bg-[#4A523F] p-1.5 shadow-[0_30px_75px_rgba(41,41,35,0.22)] sm:rounded-[24px] sm:p-3.5">
//             <div
//               onClick={(e) => {
//                 if ((e.target as HTMLElement).closest("a")) return;
//                 goNext();
//               }}
//               className="relative grid min-h-[360px] w-full grid-cols-2 rounded-[14px] bg-[#EFE9DC] sm:min-h-[500px] sm:rounded-[16px]"
//               style={{
//                 transformStyle: "preserve-3d",
//                 boxShadow:
//                   "-4px 0 0 #DDD4C3, -7px 2px 0 #C8BEAA, 4px 0 0 #DDD4C3, 7px 2px 0 #C8BEAA",
//               }}
//             >
//               {/* Center Spine Crease */}
//               <div className="pointer-events-none absolute inset-y-0 left-1/2 z-30 block w-4 -translate-x-1/2 bg-gradient-to-r from-black/5 via-black/20 to-black/5 sm:w-9" />

//               {/* Left Page */}
//               <div className="relative flex flex-col justify-between overflow-hidden rounded-l-[14px] border-r border-[#292923]/12 bg-[#F4EFE5] p-3.5 sm:rounded-l-[16px] sm:p-10">
//                 <span
//                   aria-hidden="true"
//                   className="pointer-events-none absolute -bottom-4 right-1 select-none font-serif text-[64px] leading-none text-[#667253]/10 sm:-bottom-6 sm:right-4 sm:text-[124px]"
//                 >
//                   {spread.number}
//                 </span>

//                 <div className="relative z-10 border-l-2 border-[#667253] pl-2.5 sm:pl-5">
//                   <p className="text-[8px] uppercase tracking-[0.18em] text-[#667253] sm:text-[10px] sm:tracking-[0.28em]">
//                     {spread.kicker}
//                   </p>
//                   <h3 className="mt-2 font-serif text-lg leading-tight text-[#292923] sm:mt-3 sm:text-5xl">
//                     {spread.leftTitle}
//                   </h3>
//                   <p className="mt-1.5 text-[11px] text-[#292923]/70 sm:mt-3 sm:text-sm">
//                     {spread.leftSubtitle}
//                   </p>
//                 </div>

//                 <div className="relative z-10 flex items-center justify-between border-t border-[#292923]/10 pt-2 text-[8px] uppercase tracking-[0.16em] text-[#292923]/55 sm:pt-4 sm:text-[10px] sm:tracking-[0.22em]">
//                   <span>{spread.folio}</span>
//                   <span className="hidden sm:inline">Origo</span>
//                 </div>
//               </div>

//               {/* Right Page */}
//               <div className="flex flex-col justify-between rounded-r-[14px] bg-[#FAF7F2] p-3.5 sm:rounded-r-[16px] sm:p-10">
//                 <div>
//                   <span className="text-[8px] uppercase tracking-[0.18em] text-[#667253] sm:text-[10px] sm:tracking-[0.26em]">
//                     Notes · {spread.number}
//                   </span>

//                   <h4 className="mt-1 font-serif text-sm leading-snug text-[#292923] sm:mt-2 sm:text-3xl">
//                     {spread.rightHeading}
//                   </h4>

//                   <span className="my-2.5 block h-px w-8 bg-[#667253]/45 sm:my-4 sm:w-12" />

//                   <div className="space-y-2 sm:space-y-3">
//                     {spread.rightBody.map((para) => (
//                       <p
//                         key={para}
//                         className="text-[11px] leading-4 text-[#292923]/80 sm:text-base sm:leading-7"
//                       >
//                         {para}
//                       </p>
//                     ))}
//                   </div>

//                   {spread.highlights && (
//                     <ul className="mt-3 space-y-1 border-t border-[#292923]/10 pt-2.5 text-[10px] text-[#292923]/75 sm:mt-5 sm:space-y-2 sm:pt-4 sm:text-xs">
//                       {spread.highlights.map((item) => (
//                         <li key={item} className="flex items-start gap-1.5 sm:items-center sm:gap-2.5">
//                           <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-[#667253] sm:mt-0 sm:h-1.5 sm:w-1.5" />
//                           <span>{item}</span>
//                         </li>
//                       ))}
//                     </ul>
//                   )}

//                   {spread.image && (
//                     <div className="relative mt-3 h-24 w-full overflow-hidden rounded-md ring-1 ring-[#292923]/10 sm:mt-5 sm:h-44 sm:rounded-lg">
//                       <Image
//                         src={spread.image}
//                         alt={spread.leftTitle}
//                         fill
//                         sizes="(max-width: 768px) 45vw, 400px"
//                         className="object-cover"
//                       />
//                     </div>
//                   )}
//                 </div>

//                 {spread.cta && (
//                   <div className="mt-3 flex flex-col gap-1.5 border-t border-[#292923]/12 pt-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-3 sm:pt-5">
//                     {spread.cta.map((btn) => (
//                       <Link
//                         key={btn.href}
//                         href={btn.href}
//                         className={
//                           btn.variant === "solid"
//                             ? "bg-[#667253] px-2.5 py-1.5 text-center text-[9px] uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#292923] sm:px-5 sm:py-2.5 sm:text-xs sm:tracking-[0.16em]"
//                             : "border border-[#667253] px-2.5 py-1.5 text-center text-[9px] uppercase tracking-[0.12em] text-[#292923] transition-colors hover:bg-[#667253] hover:text-white sm:px-5 sm:py-2.5 sm:text-xs sm:tracking-[0.16em]"
//                         }
//                       >
//                         {btn.label}
//                       </Link>
//                     ))}
//                   </div>
//                 )}
//               </div>

//               {/* Animated Turning Leaf from Center Spine */}
//               {isFlipping && (
//                 <div
//                   key={flipKey}
//                   aria-hidden="true"
//                   className={`pointer-events-none absolute inset-y-0 z-20 block w-1/2 ${
//                     flipDir === "next"
//                       ? "origo-leaf-next right-0 rounded-r-[14px] bg-gradient-to-l from-[#E9E2D5] via-[#FAF7F2] to-black/15 sm:rounded-r-[16px]"
//                       : "origo-leaf-prev left-0 rounded-l-[14px] bg-gradient-to-r from-[#E9E2D5] via-[#F4EFE5] to-black/15 sm:rounded-l-[16px]"
//                   }`}
//                   style={{
//                     transformOrigin:
//                       flipDir === "next" ? "left center" : "right center",
//                     transformStyle: "preserve-3d",
//                     boxShadow: "0 18px 40px rgba(0,0,0,0.22)",
//                   }}
//                 />
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         .origo-leaf-next {
//           animation: origoLeafNext 680ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
//         }
//         .origo-leaf-prev {
//           animation: origoLeafPrev 680ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
//         }
//         @keyframes origoLeafNext {
//           0% {
//             opacity: 0.92;
//             transform: rotateY(0deg);
//           }
//           100% {
//             opacity: 0;
//             transform: rotateY(-165deg);
//           }
//         }
//         @keyframes origoLeafPrev {
//           0% {
//             opacity: 0.92;
//             transform: rotateY(0deg);
//           }
//           100% {
//             opacity: 0;
//             transform: rotateY(165deg);
//           }
//         }
//       `}</style>
//     </section>
//   );
// }

// export default function AboutPage() {
//   const pageRef = useRef<HTMLElement>(null);
//   const heroRef = useRef<HTMLElement>(null);
//   const lastPosRef = useRef<{ x: number; y: number } | null>(null);
//   const trailIdRef = useRef(0);
//   const itemIndexRef = useRef(0);
//   const hideTimeoutRef = useRef<number | undefined>(undefined);

//   const [detailCard, setDetailCard] = useState<DetailTrailCard | null>(null);

//   const spawnDetailCard = (
//     clientX: number,
//     clientY: number,
//     options?: { force?: boolean }
//   ) => {
//     const hero = heroRef.current;
//     if (!hero) return;

//     const rect = hero.getBoundingClientRect();
//     const rawX = clientX - rect.left;
//     const rawY = clientY - rect.top;

//     if (rawX < 0 || rawY < 0 || rawX > rect.width || rawY > rect.height) {
//       return;
//     }

//     const prev = lastPosRef.current;
//     if (
//       !options?.force &&
//       prev &&
//       Math.hypot(rawX - prev.x, rawY - prev.y) < 125
//     ) {
//       return;
//     }
//     lastPosRef.current = { x: rawX, y: rawY };

//     const padX = Math.min(145, rect.width / 2);
//     const padY = Math.min(95, rect.height / 2);
//     const x = Math.min(Math.max(rawX, padX), Math.max(padX, rect.width - padX));
//     const y = Math.min(Math.max(rawY, padY), Math.max(padY, rect.height - padY));

//     const id = ++trailIdRef.current;
//     const item = stayBasics[itemIndexRef.current % stayBasics.length];
//     itemIndexRef.current += 1;

//     const rotate = Number((Math.random() * 10 - 5).toFixed(1));

//     setDetailCard({
//       id,
//       x,
//       y,
//       rotate,
//       label: item.label,
//       detail: item.detail,
//     });

//     if (hideTimeoutRef.current) {
//       window.clearTimeout(hideTimeoutRef.current);
//     }

//     hideTimeoutRef.current = window.setTimeout(() => {
//       setDetailCard((curr) => (curr?.id === id ? null : curr));
//     }, 1450);
//   };

//   useEffect(() => {
//     return () => {
//       if (hideTimeoutRef.current) {
//         window.clearTimeout(hideTimeoutRef.current);
//       }
//     };
//   }, []);

//   useEffect(() => {
//     gsap.registerPlugin(ScrollTrigger);

//     const page = pageRef.current;
//     if (!page) return;

//     const prefersReducedMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     ).matches;

//     if (prefersReducedMotion) return;

//     const ctx = gsap.context(() => {
//       gsap.fromTo(
//         ".about-hero-img",
//         { scale: 1.08 },
//         { scale: 1, duration: 1.6, ease: "power2.out" }
//       );

//       gsap.from(".about-hero-content > *", {
//         opacity: 0,
//         y: 36,
//         duration: 0.9,
//         stagger: 0.16,
//         ease: "power3.out",
//         delay: 0.15,
//       });

//       gsap.utils.toArray<HTMLElement>(".about-heading").forEach((heading) => {
//         gsap.from(heading, {
//           scrollTrigger: {
//             trigger: heading,
//             start: "top 86%",
//             toggleActions: "play none none reverse",
//           },
//           opacity: 0,
//           y: 36,
//           duration: 0.85,
//           ease: "power3.out",
//         });
//       });

//       gsap.utils.toArray<HTMLElement>(".about-image-reveal").forEach((image) => {
//         gsap.from(image, {
//           clipPath: "inset(0 0 100% 0)",
//           duration: 1.2,
//           ease: "power3.inOut",
//           clearProps: "clipPath",
//           scrollTrigger: {
//             trigger: image,
//             start: "top 82%",
//             toggleActions: "play none none reverse",
//           },
//         });
//       });

//       gsap.utils
//         .toArray<HTMLElement>(".about-parallax-image")
//         .forEach((image) => {
//           gsap.fromTo(
//             image,
//             { yPercent: -6 },
//             {
//               yPercent: 6,
//               ease: "none",
//               scrollTrigger: {
//                 trigger: image.parentElement,
//                 start: "top bottom",
//                 end: "bottom top",
//                 scrub: true,
//               },
//             }
//           );
//         });
//     }, page);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <>
//       <Header />

//       <main ref={pageRef} className="overflow-x-clip bg-[#F4EFE5] text-[#292923]">
//         {/* 01 - Opening Hero (Unchanged) */}
//         <section
//           ref={heroRef}
//           onPointerMove={(e) => {
//             if (e.pointerType === "mouse") {
//               spawnDetailCard(e.clientX, e.clientY);
//             }
//           }}
//           onPointerDown={(e) => {
//             if (e.pointerType !== "mouse") {
//               spawnDetailCard(e.clientX, e.clientY, { force: true });
//             }
//           }}
//           onPointerLeave={(e) => {
//             if (e.pointerType === "mouse") {
//               lastPosRef.current = null;
//               setDetailCard(null);
//             }
//           }}
//           className="relative flex min-h-[84vh] items-center justify-center overflow-hidden px-6 text-center touch-pan-y"
//         >
//           <div className="about-hero-img absolute inset-0">
//             <Image
//               src="/images/hero/hero-main.jpg"
//               alt="Origo surroundings in Wayanad"
//               fill
//               priority
//               sizes="100vw"
//               className="object-cover"
//             />
//           </div>

//           <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/45 to-black/65" />

//           {detailCard && (
//             <div
//               key={detailCard.id}
//               className="origo-detail-pop pointer-events-none absolute z-30 max-w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-[#DCCBB4]/55 bg-[#181815]/95 px-4 py-2.5 text-left text-[#F4EFE5] shadow-2xl backdrop-blur-sm"
//               style={{
//                 left: `${detailCard.x}px`,
//                 top: `${detailCard.y}px`,
//                 ["--detail-rotate" as string]: `${detailCard.rotate}deg`,
//               }}
//             >
//               <p className="font-serif text-sm text-[#DCCBB4] sm:text-base">
//                 {detailCard.label}
//               </p>
//               <p className="text-[11px] leading-4 text-white/85">
//                 {detailCard.detail}
//               </p>
//             </div>
//           )}

//           <div className="about-hero-content relative z-20 flex w-full max-w-5xl flex-col items-center text-white">
//             <p className="mb-4 text-xs uppercase tracking-[0.4em] text-[#DCCBB4]">
//               About Origo
//             </p>

//             <h1 className="select-none font-serif text-6xl font-bold uppercase tracking-[0.14em] text-white/95 sm:text-8xl md:text-[128px] md:leading-none">
//               ORIGO
//             </h1>

//             <p className="mt-5 max-w-xl text-base leading-8 text-white/85 md:text-lg">
//               A calm base in Wayanad—move across the image to reveal check-in,
//               comfort, access, and local basics.
//             </p>
//           </div>

//           <div className="pointer-events-none absolute bottom-7 left-6 z-20 hidden text-[10px] uppercase tracking-[0.3em] text-white/70 md:left-16 md:block">
//             Wayanad · Kerala
//           </div>

//           <div className="pointer-events-none absolute bottom-7 left-1/2 z-20 -translate-x-1/2 text-[10px] uppercase tracking-[0.32em] text-white/75">
//             Scroll to read ↓
//           </div>
//         </section>

//         {/* 02 - Our Story (Kept intact) */}
//         <section className="px-6 py-24 md:px-16 md:py-32">
//           <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2 md:gap-20">
//             <div>
//               <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#667253]">
//                 The Story of Origo
//               </p>

//               <h2 className="about-heading mb-8 font-serif text-4xl leading-tight md:text-5xl">
//                 Simple Stays, Done Well.
//               </h2>

//               <p className="mb-6 leading-8 text-[#292923]/75">
//                 Set amidst the greenery of Wayanad, Origo is built around a
//                 simple idea: when you travel, you want a clean room, a peaceful
//                 night&apos;s sleep, and people who make you feel welcome.
//               </p>

//               <p className="leading-8 text-[#292923]/75">
//                 Whether you are here for a weekend break, a family trip, or a
//                 short stopover, we focus on keeping everything comfortable,
//                 tidy, and easy from check-in to check-out.
//               </p>
//             </div>

//             <div className="about-image-reveal relative h-[420px] overflow-hidden rounded-sm ring-1 ring-[#292923]/10 md:h-[560px]">
//               <Image
//                 src="/images/hero/about-view.jpg"
//                 alt="Natural surroundings of Wayanad"
//                 fill
//                 sizes="(max-width: 768px) 100vw, 50vw"
//                 className="about-parallax-image scale-110 object-cover"
//               />
//             </div>
//           </div>
//         </section>

//         {/* 03 - Flip Book */}
//         <TextFlipBook />
//       </main>

//       <Footer />

//       <style jsx global>{`
//         .origo-detail-pop {
//           animation: origoDetailPop 1000ms cubic-bezier(0.22, 1, 0.36, 1)
//             forwards;
//         }

//         @keyframes origoDetailPop {
//           0% {
//             opacity: 0;
//             transform: translate(-50%, -35%) scale(0.8)
//               rotate(calc(var(--detail-rotate) * 1.4));
//           }
//           20% {
//             opacity: 1;
//             transform: translate(-50%, -50%) scale(1)
//               rotate(var(--detail-rotate));
//           }
//           75% {
//             opacity: 1;
//             transform: translate(-50%, -55%) scale(1.02)
//               rotate(var(--detail-rotate));
//           }
//           100% {
//             opacity: 0;
//             transform: translate(-50%, -68%) scale(0.94)
//               rotate(calc(var(--detail-rotate) * 0.6));
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .origo-detail-pop {
//             animation: none !important;
//             opacity: 0 !important;
//           }
//         }
//       `}</style>
//     </>
//   );
// }



//mission and value

"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type DetailTrailCard = {
  id: number;
  x: number;
  y: number;
  rotate: number;
  label: string;
  detail: string;
};

type BookSpread = {
  number: string;
  folio: string;
  kicker: string;
  leftTitle: string;
  leftSubtitle: string;
  rightHeading: string;
  rightBody: string[];
  highlights?: string[];
  image?: string;
  cta?: { label: string; href: string; variant: "solid" | "outline" }[];
};

const stayBasics = [
  { label: "Easy Check-In", detail: "Simple, hassle-free arrival" },
  { label: "Clean & Quiet", detail: "Comfortable rooms for restful sleep" },
  { label: "Convenient Access", detail: "Well-connected base in Wayanad" },
  { label: "Local Tips", detail: "Honest help finding your way around" },
];

const missionValues = [
  {
    id: "mission",
    label: "Our Mission",
    number: "01",
    title: "Calm, uncomplicated stays.",
    description:
      "To offer every traveller in Wayanad a genuinely clean, quiet, and welcoming base—without unnecessary fuss or hidden surprises.",
  },
  {
    id: "comfort",
    label: "Comfort",
    number: "02",
    title: "Restful sleep first.",
    description:
      "Fresh linens, calm lighting, and peaceful interiors designed so you wake up rested for the hills.",
  },
  {
    id: "clarity",
    label: "Clarity",
    number: "03",
    title: "Honest & straightforward.",
    description:
      "Clear pricing, easy check-in guidance, and polite communication from the moment you enquire.",
  },
  {
    id: "warmth",
    label: "Warmth",
    number: "04",
    title: "Local care at your pace.",
    description:
      "Genuine recommendations for viewpoints, food, and quiet routes whenever you feel like exploring.",
  },
];

const bookSpreads: BookSpread[] = [
  {
    number: "01",
    folio: "01 / 07",
    kicker: "What We Focus On",
    leftTitle: "Comfort",
    leftSubtitle: "Restful sleep & tidy spaces",
    rightHeading: "Unhurried rest after travel.",
    rightBody: [
      "Clean, quiet rooms and the essentials you need to rest well after a day of travelling.",
    ],
    highlights: [
      "Fresh linens & calm lighting",
      "Sound-softened room atmosphere",
      "Consistent housekeeping",
    ],
  },
  {
    number: "02",
    folio: "02 / 07",
    kicker: "What We Focus On",
    leftTitle: "Clarity",
    leftSubtitle: "Simple booking & check-in",
    rightHeading: "Straightforward hospitality.",
    rightBody: [
      "Straightforward hospitality with clear communication, honest pricing, and no unnecessary fuss.",
    ],
    highlights: [
      "Transparent tariff details",
      "Smooth arrival instructions",
      "No last-minute surprises",
    ],
  },
  {
    number: "03",
    folio: "03 / 07",
    kicker: "What We Focus On",
    leftTitle: "Warmth",
    leftSubtitle: "Friendly, unhurried support",
    rightHeading: "Help when you need it.",
    rightBody: [
      "A polite, welcoming team ready to help whenever you need directions or a local recommendation.",
    ],
    highlights: [
      "Honest local guidance",
      "Attentive day & night desk",
      "Relaxed, personal care",
    ],
  },
  {
    number: "04",
    folio: "04 / 07",
    kicker: "Neighborhood Notes",
    leftTitle: "Pookode Lake",
    leftSubtitle: "Nature & Relaxation",
    rightHeading: "Still water & green edges.",
    rightBody: [
      "A peaceful freshwater lake surrounded by greenery—an easy stop for a quiet morning or afternoon walk.",
    ],
    image: "/images/amenities/nature.jpg",
  },
  {
    number: "05",
    folio: "05 / 07",
    kicker: "Neighborhood Notes",
    leftTitle: "Wayanad Hills",
    leftSubtitle: "Scenic Drive",
    rightHeading: "A calm break from routine.",
    rightBody: [
      "Take in the rolling green hills and cool air that make this region a calm break from city routines.",
    ],
    image: "/images/hero/about-view.jpg",
  },
  {
    number: "06",
    folio: "06 / 07",
    kicker: "Neighborhood Notes",
    leftTitle: "Local Surroundings",
    leftSubtitle: "Explore at Your Pace",
    rightHeading: "Your relaxed Wayanad base.",
    rightBody: [
      "Use Origo as a relaxed base while you visit nearby towns, viewpoints, and everyday local spots.",
    ],
    image: "/images/hero/hero-main.jpg",
  },
  {
    number: "07",
    folio: "07 / 07",
    kicker: "Your Stay at Origo",
    leftTitle: "A calm base for your trip.",
    leftSubtitle: "Rooms & Enquiries",
    rightHeading: "Ready when you are.",
    rightBody: [
      "Take a look at our rooms or reach out with any questions about availability and check-in details.",
    ],
    highlights: [
      "Flexible stay enquiries",
      "Direct room assistance",
      "Easy Wayanad location",
    ],
    cta: [
      { label: "Explore Our Rooms", href: "/rooms", variant: "solid" },
      { label: "Contact Us", href: "/contact", variant: "outline" },
    ],
  },
];

function TextFlipBook() {
  const [current, setCurrent] = useState(0);
  const [flipKey, setFlipKey] = useState(0);
  const [flipDir, setFlipDir] = useState<"next" | "prev">("next");
  const [isFlipping, setIsFlipping] = useState(false);
  const dragStartXRef = useRef<number | null>(null);
  const flipTimerRef = useRef<number | undefined>(undefined);

  const turnPage = (dir: "next" | "prev", targetIndex: number) => {
    if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    setFlipDir(dir);
    setCurrent(targetIndex);
    setFlipKey((k) => k + 1);
    setIsFlipping(true);
    flipTimerRef.current = window.setTimeout(() => {
      setIsFlipping(false);
    }, 680);
  };

  const goNext = () => {
    turnPage("next", (current + 1) % bookSpreads.length);
  };

  const goPrev = () => {
    turnPage("prev", (current - 1 + bookSpreads.length) % bookSpreads.length);
  };

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    };
  }, []);

  const spread = bookSpreads[current];

  return (
    <section className="border-t border-[#292923]/10 bg-[#E4DCCB] px-3 py-8 text-[#292923] sm:px-6 sm:py-12 md:px-16 md:py-14">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3 px-1 sm:mb-10 sm:gap-4 sm:px-0">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#667253] sm:text-xs sm:tracking-[0.3em]">
              Origo Journal · {spread.folio}
            </p>
            <h2 className="mt-1.5 font-serif text-2xl text-[#292923] sm:text-3xl md:text-5xl">
              {spread.kicker}
            </h2>
          </div>

          <p className="text-[10px] uppercase tracking-[0.18em] text-[#667253] sm:text-[11px] sm:tracking-[0.22em]">
            Tap or swipe page to turn
          </p>
        </div>

        <div
          onPointerDown={(e) => {
            dragStartXRef.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (dragStartXRef.current === null) return;
            const delta = e.clientX - dragStartXRef.current;
            dragStartXRef.current = null;
            if (delta > 50) goPrev();
            else if (delta < -50) goNext();
          }}
          className="relative mx-auto w-full max-w-[900px] cursor-pointer select-none touch-pan-y"
          style={{ perspective: "2400px" }}
        >
          {/* Book Cover Frame + Paper Edge Thickness */}
          <div className="rounded-[16px] border border-[#667253]/30 bg-[#4A523F] p-1 shadow-[0_24px_60px_rgba(41,41,35,0.22)] sm:rounded-[24px] sm:p-3.5">
            <div
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("a")) return;
                goNext();
              }}
              className="relative grid min-h-[290px] w-full grid-cols-2 rounded-[12px] bg-[#EFE9DC] sm:min-h-[500px] sm:rounded-[16px]"
              style={{
                transformStyle: "preserve-3d",
                boxShadow:
                  "-3px 0 0 #DDD4C3, -5px 2px 0 #C8BEAA, 3px 0 0 #DDD4C3, 5px 2px 0 #C8BEAA",
              }}
            >
              {/* Center Spine Crease */}
              <div className="pointer-events-none absolute inset-y-0 left-1/2 z-30 block w-3.5 -translate-x-1/2 bg-gradient-to-r from-black/5 via-black/20 to-black/5 sm:w-9" />

              {/* Left Page */}
              <div className="relative flex flex-col justify-between overflow-hidden rounded-l-[12px] border-r border-[#292923]/12 bg-[#F4EFE5] p-2.5 sm:rounded-l-[16px] sm:p-10">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 right-1 select-none font-serif text-[46px] leading-none text-[#667253]/10 sm:-bottom-6 sm:right-4 sm:text-[124px]"
                >
                  {spread.number}
                </span>

                <div className="relative z-10 border-l-2 border-[#667253] pl-2 sm:pl-5">
                  <p className="text-[7px] uppercase tracking-[0.14em] text-[#667253] sm:text-[10px] sm:tracking-[0.28em]">
                    {spread.kicker}
                  </p>
                  <h3 className="mt-1.5 font-serif text-sm leading-tight text-[#292923] sm:mt-3 sm:text-5xl">
                    {spread.leftTitle}
                  </h3>
                  <p className="mt-1 text-[9px] leading-snug text-[#292923]/70 sm:mt-3 sm:text-sm">
                    {spread.leftSubtitle}
                  </p>
                </div>

                <div className="relative z-10 flex items-center justify-between border-t border-[#292923]/10 pt-1.5 text-[7px] uppercase tracking-[0.14em] text-[#292923]/55 sm:pt-4 sm:text-[10px] sm:tracking-[0.22em]">
                  <span>{spread.folio}</span>
                  <span className="hidden sm:inline">Origo</span>
                </div>
              </div>

              {/* Right Page */}
              <div className="flex flex-col justify-between rounded-r-[12px] bg-[#FAF7F2] p-2.5 sm:rounded-r-[16px] sm:p-10">
                <div>
                  <span className="text-[7px] uppercase tracking-[0.14em] text-[#667253] sm:text-[10px] sm:tracking-[0.26em]">
                    Notes · {spread.number}
                  </span>

                  <h4 className="mt-1 font-serif text-xs leading-snug text-[#292923] sm:mt-2 sm:text-3xl">
                    {spread.rightHeading}
                  </h4>

                  <span className="my-1.5 block h-px w-6 bg-[#667253]/45 sm:my-4 sm:w-12" />

                  <div className="space-y-1.5 sm:space-y-3">
                    {spread.rightBody.map((para) => (
                      <p
                        key={para}
                        className="text-[9px] leading-[1.35] text-[#292923]/80 sm:text-base sm:leading-7"
                      >
                        {para}
                      </p>
                    ))}
                  </div>

                  {spread.highlights && (
                    <ul className="mt-2 space-y-1 border-t border-[#292923]/10 pt-2 text-[8px] text-[#292923]/75 sm:mt-5 sm:space-y-2 sm:pt-4 sm:text-xs">
                      {spread.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-1 sm:items-center sm:gap-2.5"
                        >
                          <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-[#667253] sm:mt-0 sm:h-1.5 sm:w-1.5" />
                          <span className="leading-tight">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {spread.image && (
                    <div className="relative mt-2 h-20 w-full overflow-hidden rounded-md ring-1 ring-[#292923]/10 sm:mt-5 sm:h-44 sm:rounded-lg">
                      <Image
                        src={spread.image}
                        alt={spread.leftTitle}
                        fill
                        sizes="(max-width: 768px) 45vw, 400px"
                        className="object-cover"
                      />
                    </div>
                  )}
                </div>

                {spread.cta && (
                  <div className="mt-2.5 flex flex-col gap-1 border-t border-[#292923]/12 pt-2 sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-3 sm:pt-5">
                    {spread.cta.map((btn) => (
                      <Link
                        key={btn.href}
                        href={btn.href}
                        className={
                          btn.variant === "solid"
                            ? "bg-[#667253] px-2 py-1.5 text-center text-[8px] uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#292923] sm:px-5 sm:py-2.5 sm:text-xs sm:tracking-[0.16em]"
                            : "border border-[#667253] px-2 py-1.5 text-center text-[8px] uppercase tracking-[0.08em] text-[#292923] transition-colors hover:bg-[#667253] hover:text-white sm:px-5 sm:py-2.5 sm:text-xs sm:tracking-[0.16em]"
                        }
                      >
                        {btn.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Animated Turning Leaf from Center Spine */}
              {isFlipping && (
                <div
                  key={flipKey}
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 z-20 block w-1/2 ${
                    flipDir === "next"
                      ? "origo-leaf-next right-0 rounded-r-[12px] bg-gradient-to-l from-[#E9E2D5] via-[#FAF7F2] to-black/15 sm:rounded-r-[16px]"
                      : "origo-leaf-prev left-0 rounded-l-[12px] bg-gradient-to-r from-[#E9E2D5] via-[#F4EFE5] to-black/15 sm:rounded-l-[16px]"
                  }`}
                  style={{
                    transformOrigin:
                      flipDir === "next" ? "left center" : "right center",
                    transformStyle: "preserve-3d",
                    boxShadow: "0 18px 40px rgba(0,0,0,0.22)",
                  }}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .origo-leaf-next {
          animation: origoLeafNext 680ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .origo-leaf-prev {
          animation: origoLeafPrev 680ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes origoLeafNext {
          0% {
            opacity: 0.92;
            transform: rotateY(0deg);
          }
          100% {
            opacity: 0;
            transform: rotateY(-165deg);
          }
        }
        @keyframes origoLeafPrev {
          0% {
            opacity: 0.92;
            transform: rotateY(0deg);
          }
          100% {
            opacity: 0;
            transform: rotateY(165deg);
          }
        }
      `}</style>
    </section>
  );
}

export default function AboutPage() {
  const pageRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const trailIdRef = useRef(0);
  const itemIndexRef = useRef(0);
  const hideTimeoutRef = useRef<number | undefined>(undefined);

  const [detailCard, setDetailCard] = useState<DetailTrailCard | null>(null);
  const [activeValue, setActiveValue] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveValue((prev) => (prev + 1) % missionValues.length);
    }, 3800);

    return () => window.clearInterval(timer);
  }, []);

  const spawnDetailCard = (
    clientX: number,
    clientY: number,
    options?: { force?: boolean }
  ) => {
    const hero = heroRef.current;
    if (!hero) return;

    const rect = hero.getBoundingClientRect();
    const rawX = clientX - rect.left;
    const rawY = clientY - rect.top;

    if (rawX < 0 || rawY < 0 || rawX > rect.width || rawY > rect.height) {
      return;
    }

    const prev = lastPosRef.current;
    if (
      !options?.force &&
      prev &&
      Math.hypot(rawX - prev.x, rawY - prev.y) < 125
    ) {
      return;
    }
    lastPosRef.current = { x: rawX, y: rawY };

    const padX = Math.min(145, rect.width / 2);
    const padY = Math.min(95, rect.height / 2);
    const x = Math.min(Math.max(rawX, padX), Math.max(padX, rect.width - padX));
    const y = Math.min(Math.max(rawY, padY), Math.max(padY, rect.height - padY));

    const id = ++trailIdRef.current;
    const item = stayBasics[itemIndexRef.current % stayBasics.length];
    itemIndexRef.current += 1;

    const rotate = Number((Math.random() * 10 - 5).toFixed(1));

    setDetailCard({
      id,
      x,
      y,
      rotate,
      label: item.label,
      detail: item.detail,
    });

    if (hideTimeoutRef.current) {
      window.clearTimeout(hideTimeoutRef.current);
    }

    hideTimeoutRef.current = window.setTimeout(() => {
      setDetailCard((curr) => (curr?.id === id ? null : curr));
    }, 1450);
  };

  useEffect(() => {
    return () => {
      if (hideTimeoutRef.current) {
        window.clearTimeout(hideTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const page = pageRef.current;
    if (!page) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-hero-img",
        { scale: 1.08 },
        { scale: 1, duration: 1.6, ease: "power2.out" }
      );

      gsap.from(".about-hero-content > *", {
        opacity: 0,
        y: 36,
        duration: 0.9,
        stagger: 0.16,
        ease: "power3.out",
        delay: 0.15,
      });

      gsap.utils.toArray<HTMLElement>(".about-heading").forEach((heading) => {
        gsap.from(heading, {
          scrollTrigger: {
            trigger: heading,
            start: "top 86%",
            toggleActions: "play none none reverse",
          },
          opacity: 0,
          y: 36,
          duration: 0.85,
          ease: "power3.out",
        });
      });
    }, page);

    return () => ctx.revert();
  }, []);

  const currentValue = missionValues[activeValue];

  return (
    <>
      <Header />

      <main ref={pageRef} className="overflow-x-clip bg-[#F4EFE5] text-[#292923]">
        {/* 01 - Opening Hero */}
        <section
          ref={heroRef}
          onPointerMove={(e) => {
            if (e.pointerType === "mouse") {
              spawnDetailCard(e.clientX, e.clientY);
            }
          }}
          onPointerDown={(e) => {
            if (e.pointerType !== "mouse") {
              spawnDetailCard(e.clientX, e.clientY, { force: true });
            }
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") {
              lastPosRef.current = null;
              setDetailCard(null);
            }
          }}
          className="relative flex min-h-[84vh] items-center justify-center overflow-hidden px-6 text-center touch-pan-y"
        >
          <div className="about-hero-img absolute inset-0">
            <Image
              src="/images/hero/hero-main.jpg"
              alt="Origo surroundings in Wayanad"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/45 to-black/65" />

          {detailCard && (
            <div
              key={detailCard.id}
              className="origo-detail-pop pointer-events-none absolute z-30 max-w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-[#DCCBB4]/55 bg-[#181815]/95 px-4 py-2.5 text-left text-[#F4EFE5] shadow-2xl backdrop-blur-sm"
              style={{
                left: `${detailCard.x}px`,
                top: `${detailCard.y}px`,
                ["--detail-rotate" as string]: `${detailCard.rotate}deg`,
              }}
            >
              <p className="font-serif text-sm text-[#DCCBB4] sm:text-base">
                {detailCard.label}
              </p>
              <p className="text-[11px] leading-4 text-white/85">
                {detailCard.detail}
              </p>
            </div>
          )}

          <div className="about-hero-content relative z-20 flex w-full max-w-5xl flex-col items-center text-white">
            <p className="mb-4 text-xs uppercase tracking-[0.4em] text-[#DCCBB4]">
              About Origo
            </p>

            <h1 className="select-none font-serif text-6xl font-bold uppercase tracking-[0.14em] text-white/95 sm:text-8xl md:text-[128px] md:leading-none">
              ORIGO
            </h1>

            <p className="mt-5 max-w-xl text-base leading-8 text-white/85 md:text-lg">
              A calm base in Wayanad—move across the image to reveal check-in,
              comfort, access, and local basics.
            </p>
          </div>

          <div className="pointer-events-none absolute bottom-7 left-6 z-20 hidden text-[10px] uppercase tracking-[0.3em] text-white/70 md:left-16 md:block">
            Wayanad · Kerala
          </div>

          <div className="pointer-events-none absolute bottom-7 left-1/2 z-20 -translate-x-1/2 text-[10px] uppercase tracking-[0.32em] text-white/75">
            Scroll to read ↓
          </div>
        </section>

{/* 02 - Our Story + Split Spotlight & Numbered Rail */}
<section className="relative overflow-hidden border-t border-[#292923]/10 bg-gradient-to-b from-[#F4EFE5] via-[#EFE8DA] to-[#F4EFE5] px-5 py-8 sm:px-6 sm:py-10 md:px-16 md:py-14">
  {/* Subtle warm botanical wash */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#667253]/[0.07] blur-3xl"
  />
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#DCCBB4]/45 blur-3xl"
  />

  <div className="relative z-10 mx-auto grid max-w-7xl items-start gap-10 md:grid-cols-2 md:items-center md:gap-16">
    {/* <div className="max-w-xl rounded-2xl border border-[#292923]/10 bg-[#FAF7F2]/75 p-6 backdrop-blur-[2px] sm:p-8">
      <p className="mb-3 text-xs uppercase tracking-[0.26em] text-[#667253] sm:mb-4 sm:tracking-[0.3em]">
        The Story of Origo
      </p>

      <h2 className="about-heading mb-5 font-serif text-3xl leading-tight sm:text-4xl md:mb-6 md:text-5xl">
        Simple Stays, Done Well.
      </h2>

      <p className="mb-4 text-[15px] leading-7 text-[#292923]/75 sm:mb-5 sm:text-base sm:leading-8">
        Set amidst the greenery of Wayanad, Origo is built around a simple
        idea: when you travel, you want a clean room, a peaceful night&apos;s
        sleep, and people who make you feel welcome.
      </p>

      <p className="text-[15px] leading-7 text-[#292923]/75 sm:text-base sm:leading-8">
        Whether you are here for a weekend break, a family trip, or a short
        stopover, we focus on keeping everything comfortable, tidy, and easy
        from check-in to check-out.
      </p>
    </div> */}
<div
  className="group relative max-w-xl"
  style={{ perspective: "1100px" }}
>
  {/* Offset olive shadow block */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-2xl bg-[#667253]/25 transition-transform duration-500 ease-out group-hover:translate-x-4 group-hover:translate-y-4"
  />

  <article className="relative overflow-hidden rounded-2xl border border-[#667253]/35 bg-[#EAE1CF] p-6 shadow-[0_20px_45px_rgba(41,41,35,0.14)] transition-all duration-500 ease-out [transform-style:preserve-3d] group-hover:-translate-y-1 group-hover:[transform:rotateX(2deg)_rotateY(-2deg)] sm:p-8">
    {/* Top olive accent bar */}
    <div
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#667253] via-[#8A9676] to-[#DCCBB4]"
    />

    {/* Inner hairline inset */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-3 rounded-xl border border-[#292923]/10"
    />

    <div className="relative z-10">
      <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#4A523F]">
        The Story of Origo
      </p>

      <h2 className="about-heading mt-3 font-serif text-3xl leading-tight text-[#292923] sm:text-4xl md:text-[44px]">
        Simple Stays, Done Well.
      </h2>

      <p className="mt-4 text-[15px] leading-7 text-[#292923]/85 sm:text-base">
        Set amidst the greenery of Wayanad, Origo is built around a simple idea:
        when you travel, you want a clean room, a peaceful night&apos;s sleep, and
        people who make you feel welcome.
      </p>

      <p className="mt-3.5 text-[15px] leading-7 text-[#292923]/75 sm:text-base">
        Whether you are here for a weekend break, a family trip, or a short
        stopover, we focus on keeping everything comfortable, tidy, and easy from
        check-in to check-out.
      </p>
    </div>
  </article>
</div>
{/* Right: Editorial Spotlight + Numbered Rail */}
{/* Right: Stacked Editorial Deck + Spotlight (Compact Size) */}
<div className="relative min-w-0 border-t border-[#292923]/15 pt-4 sm:pt-5">
  <div className="grid grid-cols-2 gap-2 pb-2.5 sm:grid-cols-4 sm:gap-2.5">
    {missionValues.map((item, idx) => {
      const isActive = idx === activeValue;
      const tabTitle = item.label.replace("Our ", "");
      return (
        <button
          key={item.id}
          type="button"
          onClick={() => setActiveValue(idx)}
          className={`group relative overflow-hidden rounded-xl border px-2.5 py-2 text-left transition-all duration-300 sm:px-3 ${
            isActive
              ? "border-[#2E3426] bg-[#2E3426] text-[#F4EFE5] shadow-[0_10px_22px_rgba(46,52,38,0.18)]"
              : "border-[#292923]/12 bg-[#FFFDF9]/85 text-[#292923] hover:border-[#667253]/40 hover:bg-[#EAE1CF]"
          }`}
        >
          <div className="flex items-center justify-between text-[9px] tracking-[0.18em] sm:text-[10px] sm:tracking-[0.22em]">
            <span className={isActive ? "text-[#DCCBB4]" : "text-[#667253]"}>
              {item.number}
            </span>
            <span
              className={`h-1.5 w-1.5 rounded-full transition-transform duration-300 ${
                isActive ? "scale-110 bg-[#DCCBB4]" : "bg-[#292923]/20"
              }`}
            />
          </div>
          <p
            className={`mt-0.5 truncate font-serif text-sm sm:text-[15px] ${
              isActive ? "italic text-white" : "text-[#292923]/80"
            }`}
          >
            {tabTitle}
          </p>
          {isActive && (
            <span
              key={`bar-${item.id}`}
              className="origo-tab-progress absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#DCCBB4]"
            />
          )}
        </button>
      );
    })}
  </div>

  <div className="relative mt-2.5 sm:mt-3">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-3 -bottom-2.5 h-full rounded-2xl border border-[#292923]/10 bg-[#DCCBB4]/50 transition-transform duration-500"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-1.5 -bottom-1 h-full -rotate-[0.6deg] rounded-2xl border border-[#667253]/25 bg-[#4A523F]/25 transition-transform duration-500"
    />

    <div
      key={currentValue.id}
      onPointerMove={(e) => {
        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
        el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
      }}
      className="origo-value-swap relative overflow-hidden rounded-2xl border border-[#DCCBB4]/35 bg-[#23281D] p-5 text-[#F4EFE5] shadow-[0_20px_50px_rgba(35,40,29,0.22)] sm:p-6"
      style={
        {
          "--spot-x": "80%",
          "--spot-y": "20%",
        } as React.CSSProperties
      }
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-80 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(240px circle at var(--spot-x, 80%) var(--spot-y, 20%), rgba(220, 203, 180, 0.16), transparent 70%)",
        }}
      />

      <div className="relative z-10 flex items-center justify-between border-b border-white/12 pb-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#DCCBB4]">
          {currentValue.number} · {currentValue.label}
        </span>
        <span className="rounded-full border border-[#DCCBB4]/30 bg-white/[0.04] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#F4EFE5]/75">
          0{activeValue + 1} / 0{missionValues.length}
        </span>
      </div>

      {(() => {
        const words = currentValue.title.split(" ");
        const lastWord = words.pop();
        const leadWords = words.join(" ");
        return (
          <h3 className="relative z-10 mt-3.5 font-serif text-2xl leading-tight sm:text-4xl">
            <span className="text-white">{leadWords} </span>
            <span className="italic text-[#DCCBB4]">{lastWord}</span>
          </h3>
        );
      })()}

      <p className="relative z-10 mt-2.5 max-w-md text-sm leading-6 text-[#F4EFE5]/82 sm:leading-7">
        {currentValue.description}
      </p>

      <div className="relative z-10 mt-4 flex items-center justify-between border-t border-white/12 pt-3">
        <div className="flex items-center gap-1.5">
          {missionValues.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Select ${item.label}`}
              onClick={() => setActiveValue(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === activeValue
                  ? "w-7 bg-[#DCCBB4]"
                  : "w-2 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>

        {/* <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              setActiveValue(
                (prev) => (prev - 1 + missionValues.length) % missionValues.length
              )
            }
            aria-label="Previous value"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 text-xs text-[#F4EFE5]/80 transition-colors hover:border-[#DCCBB4] hover:text-[#DCCBB4]"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() =>
              setActiveValue((prev) => (prev + 1) % missionValues.length)
            }
            aria-label="Next value"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 text-xs text-[#F4EFE5]/80 transition-colors hover:border-[#DCCBB4] hover:text-[#DCCBB4]"
          >
            →
          </button>
        </div> */}
      </div>
    </div>
  </div>
</div>
  </div>
</section>

        {/* 03 - Flip Book */}
        <TextFlipBook />
      </main>

      <Footer />

      <style jsx global>{`
        .origo-detail-pop {
          animation: origoDetailPop 1000ms cubic-bezier(0.22, 1, 0.36, 1)
            forwards;
        }

        @keyframes origoDetailPop {
          0% {
            opacity: 0;
            transform: translate(-50%, -35%) scale(0.8)
              rotate(calc(var(--detail-rotate) * 1.4));
          }
          20% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1)
              rotate(var(--detail-rotate));
          }
          75% {
            opacity: 1;
            transform: translate(-50%, -55%) scale(1.02)
              rotate(var(--detail-rotate));
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -68%) scale(0.94)
              rotate(calc(var(--detail-rotate) * 0.6));
          }
        }

        .origo-value-swap {
          animation: origoValueSwap 480ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes origoValueSwap {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .origo-detail-pop,
          .origo-value-swap {
            animation: none !important;
          }
          .origo-detail-pop {
            opacity: 0 !important;
          }
        }
      `}</style>
    </>
  );
}