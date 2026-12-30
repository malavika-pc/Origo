
// "use client";
// import Header from "@/components/layout/Header";
// import Image from "next/image";
// import Link from "next/link";
// import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// const roomDetails = [
//   {
//     number: "01",
//     name: "Deluxe Room",
//     subtitle: "A comfortable place to unwind.",
//     description:
//       "Settle into a welcoming space designed to make every moment of your stay relaxing. The Deluxe Room brings together simple comfort and a peaceful atmosphere.",
//     image: "/images/rooms/deluxe-room.jpg",
//     suitableFor: "Couples and individual travellers",
//     roomStyle: "Warm and comfortable",
//     highlights: [
//       "Thoughtfully arranged interiors",
//       "Comfortable sleeping space",
//       "A relaxing atmosphere",
//     ],
//   },
//   {
//     number: "02",
//     name: "Premium Room",
//     subtitle: "A little more space. A little more comfort.",
//     description:
//       "Enjoy a stay with additional space and thoughtfully arranged interiors. The Premium Room offers a welcoming setting to relax after a day exploring Wayanad.",
//     image: "/images/rooms/premium-room.jpg",
//     suitableFor: "Guests looking for extra comfort",
//     roomStyle: "Spacious and inviting",
//     highlights: [
//       "Additional space to relax",
//       "Comfort-focused interiors",
//       "A calm and welcoming setting",
//     ],
//   },
//   {
//     number: "03",
//     name: "Luxury Suite",
//     subtitle: "Space to make yourself at home.",
//     description:
//       "Discover a spacious setting designed for a more relaxed stay. With its generous layout and inviting atmosphere, the Luxury Suite offers room to slow down and enjoy your time at Origo.",
//     image: "/images/rooms/luxury-suite.jpg",
//     suitableFor: "Families and small groups",
//     roomStyle: "Spacious and relaxing",
//     highlights: [
//       "Generous living space",
//       "Comfortable room arrangement",
//       "A welcoming atmosphere",
//     ],
//   },
// ];

// export default function RoomsPage() {
//   const pageRef = useRef<HTMLElement>(null);

//   useEffect(() => {
//     gsap.registerPlugin(ScrollTrigger);

//     const page = pageRef.current;
//     if (!page) return;

//     const ctx = gsap.context(() => {
//       // Opening animation
//       const introTimeline = gsap.timeline();

//       introTimeline
//         .from(".rooms-intro-label", {
//           opacity: 0,
//           y: 20,
//           duration: 0.7,
//         })
//         .from(
//           ".rooms-intro-title span",
//           {
//             opacity: 0,
//             y: 65,
//             duration: 1,
//             stagger: 0.15,
//             ease: "power3.out",
//           },
//           "-=0.3"
//         )
//         .from(
//           ".rooms-intro-description",
//           {
//             opacity: 0,
//             y: 25,
//             duration: 0.8,
//           },
//           "-=0.5"
//         );

//       // Individual room curtain reveals
//       const roomSections =
//         page.querySelectorAll<HTMLElement>(".room-feature");

//       roomSections.forEach((section) => {
//         const imageReveal = section.querySelector(
//           ".room-image-reveal"
//         );

//         const roomImage = section.querySelector(".room-image");

//         const roomText = section.querySelectorAll(
//           ".room-copy-item"
//         );

//         if (!imageReveal || !roomImage) return;

//         gsap.set(imageReveal, {
//           clipPath: "inset(0 0 100% 0)",
//         });

//         gsap.set(roomImage, {
//           scale: 1.15,
//         });

//         gsap.set(roomText, {
//           opacity: 0,
//           y: 30,
//         });

//         const timeline = gsap.timeline({
//           scrollTrigger: {
//             trigger: section,
//             start: "top 70%",
//             toggleActions: "play none none reverse",
//           },
//         });

//         timeline
//           .to(imageReveal, {
//             clipPath: "inset(0 0 0% 0)",
//             duration: 1.3,
//             ease: "power3.inOut",
//           })
//           .to(
//             roomImage,
//             {
//               scale: 1,
//               duration: 1.5,
//               ease: "power2.out",
//             },
//             "<"
//           )
//           .to(
//             roomText,
//             {
//               opacity: 1,
//               y: 0,
//               duration: 0.7,
//               stagger: 0.12,
//               ease: "power2.out",
//             },
//             "-=0.7"
//           );
//       });

//       // Final enquiry section
//       gsap.from(".rooms-closing-content", {
//         scrollTrigger: {
//           trigger: ".rooms-closing",
//           start: "top 75%",
//           toggleActions: "play none none reverse",
//         },
//         opacity: 0,
//         y: 45,
//         duration: 1,
//         ease: "power3.out",
//       });
//     }, page);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <>
//       <Header />
//     <main ref={pageRef} className="bg-[#F4EFE5] text-[#292923]">
//       {/* Opening */}
//       <section className="px-6 pb-20 pt-36 md:px-16 md:pb-28 md:pt-44">
//         <div className="mx-auto max-w-7xl">
//           <div className="rooms-intro-label mb-7 flex items-center gap-4">
//             <span className="h-px w-12 bg-[#667253]" />
//             <p className="text-xs tracking-[0.3em] text-[#667253]">
//               THE ROOMS AT ORIGO
//             </p>
//           </div>

//           <div className="grid gap-10 md:grid-cols-[1.4fr_0.6fr] md:items-end">
//             <h1 className="rooms-intro-title max-w-4xl font-serif text-5xl leading-[1.08] md:text-7xl lg:text-8xl">
//               <span className="block">Find your</span>
//               <span className="block text-[#667253]">
//                 space to unwind.
//               </span>
//             </h1>

//             <p className="rooms-intro-description max-w-sm pb-2 text-base leading-8 text-[#6C6A60]">
//               Every stay deserves a space where you can slow down,
//               feel comfortable and enjoy the little moments.
//               Discover the rooms waiting for you at Origo.
//             </p>
//           </div>

//           <div className="mt-16 flex items-center gap-4 border-t border-[#DCCBB4] pt-5">
//             <span className="text-xs tracking-[0.2em] text-[#667253]">
//               EXPLORE OUR ROOMS
//             </span>
//             <span className="h-px w-16 bg-[#667253]" />
//             <span className="text-xs text-[#8C897D]">
//               01 — 03
//             </span>
//           </div>
//         </div>
//       </section>

//       {/* Individual room showcases */}
//       <section className="px-6 pb-20 md:px-16 md:pb-28">
//         <div className="mx-auto max-w-7xl space-y-28 md:space-y-40">
//           {roomDetails.map((room, index) => (
//             <article
//               key={room.number}
//               className="room-feature grid items-center gap-10 md:grid-cols-2 md:gap-16"
//             >
//               {/* Room image */}
//               <div
//                 className={`room-image-reveal relative h-[420px] overflow-hidden bg-[#DCCBB4] md:h-[620px] ${
//                   index % 2 === 1 ? "md:order-2" : ""
//                 }`}
//               >
//                 <Image
//                   src={room.image}
//                   alt={room.name}
//                   fill
//                   sizes="(max-width: 768px) 100vw, 50vw"
//                   className="room-image object-cover"
//                 />

//                 <div className="absolute bottom-6 left-6 z-10">
//                   <span className="bg-[#F4EFE5] px-4 py-2 text-xs tracking-[0.2em] text-[#292923]">
//                     ROOM {room.number}
//                   </span>
//                 </div>
//               </div>

//               {/* Room information */}
//               <div
//                 className={`${
//                   index % 2 === 1 ? "md:order-1" : ""
//                 }`}
//               >
//                 <div className="room-copy-item mb-6 flex items-center gap-4">
//                   <span className="text-sm text-[#667253]">
//                     {room.number}
//                   </span>
//                   <span className="h-px w-12 bg-[#667253]" />
//                   <span className="text-xs tracking-[0.22em] text-[#777468]">
//                     ORIGO ACCOMMODATION
//                   </span>
//                 </div>

//                 <h2 className="room-copy-item mb-4 font-serif text-4xl leading-tight md:text-6xl">
//                   {room.name}
//                 </h2>

//                 <p className="room-copy-item mb-6 text-lg text-[#667253]">
//                   {room.subtitle}
//                 </p>

//                 <p className="room-copy-item mb-9 max-w-lg text-sm leading-8 text-[#6C6A60] md:text-base">
//                   {room.description}
//                 </p>

//                 {/* Room details */}
//                 <div className="room-copy-item grid grid-cols-2 gap-x-6 gap-y-7 border-y border-[#DCCBB4] py-7">
//                   <div>
//                     <p className="mb-2 text-[10px] tracking-[0.2em] text-[#8C897D]">
//                       SUITABLE FOR
//                     </p>
//                     <p className="text-sm leading-6">
//                       {room.suitableFor}
//                     </p>
//                   </div>

//                   <div>
//                     <p className="mb-2 text-[10px] tracking-[0.2em] text-[#8C897D]">
//                       ROOM STYLE
//                     </p>
//                     <p className="text-sm leading-6">
//                       {room.roomStyle}
//                     </p>
//                   </div>
//                 </div>

//                 {/* Highlights */}
//                 <div className="room-copy-item py-7">
//                   <p className="mb-5 text-[10px] tracking-[0.2em] text-[#8C897D]">
//                     ROOM HIGHLIGHTS
//                   </p>

//                   <ul className="space-y-4">
//                     {room.highlights.map((highlight) => (
//                       <li
//                         key={highlight}
//                         className="flex items-center gap-3 text-sm text-[#555449]"
//                       >
//                         <span className="h-1.5 w-1.5 rounded-full bg-[#667253]" />
//                         {highlight}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>

//                 <div className="room-copy-item mt-2">
//                   <Link
//                     href="/contact"
//                     className="inline-flex items-center gap-5 border-b border-[#667253] pb-2 text-xs tracking-[0.18em] transition-all duration-300 hover:gap-8"
//                   >
//                     ENQUIRE ABOUT THIS ROOM
//                     <span className="text-lg">↗</span>
//                   </Link>
//                 </div>
//               </div>
//             </article>
//           ))}
//         </div>
//       </section>

//       {/* Closing enquiry section */}
//       <section className="rooms-closing bg-[#292923] px-6 py-24 text-center text-[#F4EFE5] md:px-16 md:py-32">
//         <div className="rooms-closing-content mx-auto max-w-3xl">
//           <p className="mb-6 text-xs tracking-[0.3em] text-[#C4C5A8]">
//             YOUR STAY STARTS HERE
//           </p>

//           <h2 className="mb-7 font-serif text-4xl leading-tight md:text-6xl">
//             A comfortable stay
//             <br />
//             is waiting for you.
//           </h2>

//           <p className="mx-auto mb-10 max-w-lg text-sm leading-7 text-[#D0CFC4]">
//             Have questions or planning a visit? Get in touch with
//             us and let us help you plan your stay at Origo.
//           </p>

//           <Link
//             href="/contact"
//             className="inline-flex border border-[#DCCBB4] px-9 py-4 text-xs tracking-[0.2em] transition-colors duration-300 hover:bg-[#F4EFE5] hover:text-[#292923]"
//           >
//             MAKE AN ENQUIRY
//           </Link>
//         </div>
//       </section>
//     </main>
//     </>
//   );
// }




// "use client";

// import Header from "@/components/layout/Header";
// import Image from "next/image";
// import Link from "next/link";
// import { useEffect, useRef, useState } from "react";
// import gsap from "gsap";
// import Footer from "@/components/layout/Footer";

// const roomDetails = [
//   {
//     number: "01",
//     name: "Deluxe Room",
//     tabLabel: "01 Deluxe Room",
//     subtitle: "A comfortable place to unwind.",
//     description:
//       "Settle into a welcoming space designed to make every moment of your stay relaxing. The Deluxe Room brings together simple comfort and a peaceful atmosphere.",
//     image: "/images/rooms/deluxe-room.jpg",
//     suitableFor: "Couples and individual travellers",
//     roomStyle: "Warm and comfortable",
//     highlights: [
//       "Thoughtfully arranged interiors",
//       "Comfortable sleeping space",
//       "A relaxing atmosphere",
//     ],
//   },
//   {
//     number: "02",
//     name: "Premium Room",
//     tabLabel: "02 Premium Room",
//     subtitle: "A little more space. A little more comfort.",
//     description:
//       "Enjoy a stay with additional space and thoughtfully arranged interiors. The Premium Room offers a welcoming setting to relax after a day exploring Wayanad.",
//     image: "/images/rooms/premium-room.jpg",
//     suitableFor: "Guests looking for extra comfort",
//     roomStyle: "Spacious and inviting",
//     highlights: [
//       "Additional space to relax",
//       "Comfort-focused interiors",
//       "A calm and welcoming setting",
//     ],
//   },
//   {
//     number: "03",
//     name: "Luxury Suite",
//     tabLabel: "03 Luxury Suite",
//     subtitle: "Space to make yourself at home.",
//     description:
//       "Discover a spacious setting designed for a more relaxed stay. With its generous layout and inviting atmosphere, the Luxury Suite offers room to slow down and enjoy your time at Origo.",
//     image: "/images/rooms/luxury-suite.jpg",
//     suitableFor: "Families and small groups",
//     roomStyle: "Spacious and relaxing",
//     highlights: [
//       "Generous living space",
//       "Comfortable room arrangement",
//       "A welcoming atmosphere",
//     ],
//   },
// ];

// export default function RoomsPage() {
//   const pageRef = useRef<HTMLElement>(null);
//   const detailRef = useRef<HTMLElement>(null);

//   const [frontIndex, setFrontIndex] = useState(0);
//   const [isSpread, setIsSpread] = useState(false);
//   const [selectedRoomIndex, setSelectedRoomIndex] = useState<number | null>(
//     null
//   );
// const [isMobile, setIsMobile] = useState(false);
//   const stackRef = useRef<HTMLDivElement>(null);
//   useEffect(() => {
//     const page = pageRef.current;
//     if (!page) return;

//     const ctx = gsap.context(() => {
//       gsap.from(".rooms-intro-anim", {
//         opacity: 0,
//         y: 24,
//         duration: 0.8,
//         stagger: 0.12,
//         ease: "power3.out",
//       });
//     }, page);

//     return () => ctx.revert();
//   }, []);

//   useEffect(() => {
//     if (selectedRoomIndex === null || !detailRef.current) return;

//     gsap.fromTo(
//       detailRef.current,
//       { opacity: 0, y: 26 },
//       { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }
//     );
//   }, [selectedRoomIndex]);

//   useEffect(() => {
//     const mq = window.matchMedia("(max-width: 767px)");
//     const update = () => setIsMobile(mq.matches);
//     update();
//     mq.addEventListener("change", update);
//     return () => mq.removeEventListener("change", update);
//   }, []);

//   useEffect(() => {
//     if (!isMobile || !stackRef.current) return;

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         setIsSpread(entry.isIntersecting);
//       },
//       {
//         threshold: 0.45,
//         rootMargin: "-40px 0px -40px 0px",
//       }
//     );

//     observer.observe(stackRef.current);
//     return () => observer.disconnect();
//   }, [isMobile]);

// const handleCardClick = (index: number) => {
//     setFrontIndex(index);
//     setSelectedRoomIndex(index);
//     if (!isMobile) {
//       setIsSpread(false);
//     }

//     requestAnimationFrame(() => {
//       detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
//     });
//   };

//   const selectedRoom =
//     selectedRoomIndex !== null ? roomDetails[selectedRoomIndex] : null;

//   return (
//     <>
//       <Header />
//       <main ref={pageRef} className="min-h-screen bg-[#F4EFE5] text-[#292923]">
//         {/* Opening */}
//         <section className="px-6 pb-12 pt-20 md:px-16 md:pt-24">
//           <div className="mx-auto max-w-7xl">
//             <div className="rooms-intro-anim mb-6 flex items-center gap-4">
//               <span className="h-px w-12 bg-[#667253]" />
//               <p className="text-xs tracking-[0.3em] text-[#667253]">
//                 THE ROOMS AT ORIGO
//               </p>
//             </div>

//             <div className="grid gap-8 md:grid-cols-[1.4fr_0.6fr] md:items-end">
//               <h1 className="rooms-intro-anim max-w-4xl font-serif text-5xl leading-[1.08] md:text-7xl lg:text-8xl">
//                 <span className="block">Find your</span>
//                 <span className="block text-[#667253]">space to unwind.</span>
//               </h1>

//               {/* <p className="rooms-intro-anim max-w-sm pb-2 text-base leading-8 text-[#6C6A60]">
//                 Move across the room stack to fan them out, then click a room
//                 to view its details.
//               </p> */}
//             </div>
//           </div>
//         </section>

//         {/* Video-inspired 3D Folder Stack */}
//         <section className="px-4 pb-20 md:px-16 md:pb-24">
//           <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#2E3426] px-5 py-12 text-[#F4EFE5] md:px-12 md:py-16">
//             <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
//               <div>
//                 <h2 className="mt-1.5 font-serif text-2xl md:text-4xl">
//                   {roomDetails[frontIndex].name}
//                 </h2>
//               </div>

//                 {/* <button
//                   type="button"
//                   onClick={() => setIsSpread((prev) => !prev)}
//                   className="rounded-full border border-[#DCCBB4]/40 px-5 py-2 text-xs tracking-[0.2em] text-[#F4EFE5] transition hover:bg-[#F4EFE5] hover:text-[#0D0D0C] md:hidden"
//                 >
//                   {isSpread ? "STACK" : "SPREAD"}
//                 </button> */}
              
//             </div>

//             {/* Single consistent hover trigger on the stack container */}
//         <div
//               ref={stackRef}
//               className="relative mx-auto flex h-[360px] w-full max-w-5xl items-center justify-center sm:h-[430px]"
//               style={{ perspective: "1600px" }}
//               onPointerEnter={(e) => {
//                 if (e.pointerType === "mouse") setIsSpread(true);
//               }}
//               onPointerLeave={(e) => {
//                 if (e.pointerType === "mouse") setIsSpread(false);
//               }}
//             >
//               {roomDetails.map((room, index) => {
//                 // frontIndex-നെ അടിസ്ഥാനമാക്കി cyclic order (വീഡിയോയിലെ 3-card depth പോലെ)
//                 const rel =
//                   (index - frontIndex + roomDetails.length) % roomDetails.length;
//                 const isFront = rel === 0;

// const spreadX = isMobile
//                   ? rel === 0
//                     ? -48
//                     : rel === 1
//                       ? 0
//                       : 48
//                   : rel === 0
//                     ? -155
//                     : rel === 1
//                       ? 35
//                       : 215;

//                 const spreadY = isMobile
//                   ? rel === 0
//                     ? 14
//                     : rel === 1
//                       ? -8
//                       : -24
//                   : rel === 0
//                     ? 12
//                     : rel === 1
//                       ? -14
//                       : -34;

//                 const spreadZ = isMobile
//                   ? rel === 0
//                     ? 36
//                     : -28
//                   : rel === 0
//                     ? 110
//                     : rel === 1
//                       ? 0
//                       : -110;

//                 const spreadRotY = isMobile
//                   ? rel === 0
//                     ? -7
//                     : -11
//                   : rel === 0
//                     ? -16
//                     : rel === 1
//                       ? -20
//                       : -24;
//                 const stackX = 0;
//                 const stackY = rel === 0 ? 14 : rel === 1 ? -14 : -32;
//                 const stackZ = rel === 0 ? 40 : rel === 1 ? -55 : -130;
//                 const stackRotY = 0;

//                 const transform = isSpread
//                   ? `translate3d(${spreadX}px, ${spreadY}px, ${spreadZ}px) rotateY(${spreadRotY}deg) scale(${
//                       isFront ? 1 : 0.94
//                     })`
//                   : `translate3d(${stackX}px, ${stackY}px, ${stackZ}px) rotateY(${stackRotY}deg) scale(${
//                       isFront ? 1 : rel === 1 ? 0.95 : 0.9
//                     })`;

//                 return (
//                   <button
//                     key={room.number}
//                     type="button"
//                     onClick={() => handleCardClick(index)}
//                     style={{
//                       transform,
//                       zIndex: rel === 0 ? 30 : rel === 1 ? 20 : 10,
//                       transformStyle: "preserve-3d",
//                     }}
//                     className="group absolute w-[76%] max-w-[460px] text-left transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none"
//                   >
//                     {/* Folder Tab */}
//                     <div
//                       className={`ml-4 inline-flex rounded-t-xl border border-b-0 px-4 py-1.5 text-[11px] tracking-[0.14em] transition-colors ${
//                         selectedRoomIndex === index
//                           ? "border-[#DCCBB4] bg-[#2A2A24] text-[#F4EFE5]"
//                           : "border-white/15 bg-[#1B1B18] text-[#DCCBB4]"
//                       }`}
//                     >
//                       {room.tabLabel}
//                     </div>

//                     {/* Card */}
//                     <div className="relative h-[265px] overflow-hidden rounded-2xl rounded-tl-none border border-white/15 bg-[#1B1B18] shadow-[0_28px_70px_rgba(0,0,0,0.65)] sm:h-[320px]">
//                       <Image
//                         src={room.image}
//                         alt={room.name}
//                         fill
//                         priority={index === 0}
//                         sizes="(max-width: 768px) 82vw, 460px"
//                         className="object-cover transition-transform duration-700 group-hover:scale-105"
//                       />
//                       <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
//                       <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
//                         <div>
//                           <p className="text-[10px] tracking-[0.26em] text-[#DCCBB4]">
//                             ROOM {room.number}
//                           </p>
//                           <p className="mt-1 font-serif text-2xl text-white">
//                             {room.name}
//                           </p>
//                         </div>
//                         <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] tracking-[0.2em] text-white backdrop-blur-sm">
//                           DETAILS ↗
//                         </span>
//                       </div>
//                     </div>
//                   </button>
//                 );
//               })}
//             </div>
//           </div>
//         </section>

//         {/* Clicked room details ONLY */}
//         {selectedRoom && (
//           <section
//             ref={detailRef}
//             className="scroll-mt-28 px-6 pb-24 md:px-16 md:pb-32"
//           >
//             <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-3xl border border-[#DCCBB4] bg-[#FAF7F2] p-6 md:grid-cols-2 md:gap-14 md:p-12">
//               <div className="relative h-[380px] overflow-hidden rounded-2xl bg-[#DCCBB4] md:h-[520px]">
//                 <Image
//                   src={selectedRoom.image}
//                   alt={selectedRoom.name}
//                   fill
//                   sizes="(max-width: 768px) 100vw, 50vw"
//                   className="object-cover"
//                 />
//                 <div className="absolute bottom-5 left-5">
//                   <span className="bg-[#F4EFE5] px-4 py-2 text-xs tracking-[0.2em] text-[#292923]">
//                     ROOM {selectedRoom.number}
//                   </span>
//                 </div>
//               </div>

//               <div>
//                 <div className="mb-5 flex items-center gap-4">
//                   <span className="text-sm text-[#667253]">
//                     {selectedRoom.number}
//                   </span>
//                   <span className="h-px w-12 bg-[#667253]" />
//                   <span className="text-xs tracking-[0.22em] text-[#777468]">
//                     ORIGO ACCOMMODATION
//                   </span>
//                 </div>

//                 <h2 className="mb-3 font-serif text-4xl leading-tight md:text-6xl">
//                   {selectedRoom.name}
//                 </h2>

//                 <p className="mb-5 text-lg text-[#667253]">
//                   {selectedRoom.subtitle}
//                 </p>

//                 <p className="mb-8 max-w-lg text-sm leading-8 text-[#6C6A60] md:text-base">
//                   {selectedRoom.description}
//                 </p>

//                 <div className="grid grid-cols-2 gap-6 border-y border-[#DCCBB4] py-6">
//                   <div>
//                     <p className="mb-1.5 text-[10px] tracking-[0.2em] text-[#8C897D]">
//                       SUITABLE FOR
//                     </p>
//                     <p className="text-sm leading-6">
//                       {selectedRoom.suitableFor}
//                     </p>
//                   </div>

//                   <div>
//                     <p className="mb-1.5 text-[10px] tracking-[0.2em] text-[#8C897D]">
//                       ROOM STYLE
//                     </p>
//                     <p className="text-sm leading-6">{selectedRoom.roomStyle}</p>
//                   </div>
//                 </div>

//                 <div className="py-6">
//                   <p className="mb-4 text-[10px] tracking-[0.2em] text-[#8C897D]">
//                     ROOM HIGHLIGHTS
//                   </p>
//                   <ul className="space-y-3">
//                     {selectedRoom.highlights.map((highlight) => (
//                       <li
//                         key={highlight}
//                         className="flex items-center gap-3 text-sm text-[#555449]"
//                       >
//                         <span className="h-1.5 w-1.5 rounded-full bg-[#667253]" />
//                         {highlight}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>

//                 <div className="flex flex-wrap items-center gap-6 pt-2">
//                   <Link
//                     href="/contact"
//                     className="inline-flex items-center gap-4 border-b border-[#667253] pb-2 text-xs tracking-[0.18em] transition-all duration-300 hover:gap-6"
//                   >
//                     ENQUIRE ABOUT THIS ROOM
//                     <span className="text-lg">↗</span>
//                   </Link>

//                   <button
//                     type="button"
//                     onClick={() => setSelectedRoomIndex(null)}
//                     className="text-xs tracking-[0.18em] text-[#777468] underline underline-offset-4 hover:text-[#292923]"
//                   >
//                     CLOSE
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </section>
//         )}

//         {/* Closing enquiry section */}
//         {/* <section className="bg-[#292923] px-6 py-24 text-center text-[#F4EFE5] md:px-16 md:py-32">
//           <div className="mx-auto max-w-3xl">
//             <p className="mb-6 text-xs tracking-[0.3em] text-[#C4C5A8]">
//               YOUR STAY STARTS HERE
//             </p>
//             <h2 className="mb-7 font-serif text-4xl leading-tight md:text-6xl">
//               A comfortable stay
//               <br />
//               is waiting for you.
//             </h2>
//             <p className="mx-auto mb-10 max-w-lg text-sm leading-7 text-[#D0CFC4]">
//               Have questions or planning a visit? Get in touch with us and let
//               us help you plan your stay at Origo.
//             </p>
//             <Link
//               href="/contact"
//               className="inline-flex border border-[#DCCBB4] px-9 py-4 text-xs tracking-[0.2em] transition-colors duration-300 hover:bg-[#F4EFE5] hover:text-[#292923]"
//             >
//               MAKE AN ENQUIRY
//             </Link>
//           </div>
//         </section> */}

//       </main>
//       <Footer/>
//     </>
//   );
// }





"use client";

import Header from "@/components/layout/Header";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Footer from "@/components/layout/Footer";

const roomDetails = [
  {
    number: "01",
    name: "Deluxe Room",
    tabLabel: "01 Deluxe Room",
    subtitle: "A comfortable place to unwind.",
    description:
      "Settle into a welcoming space designed to make every moment of your stay relaxing. The Deluxe Room brings together simple comfort and a peaceful atmosphere.",
    image: "/images/rooms/deluxe-room.jpg",
    suitableFor: "Couples and individual travellers",
    roomStyle: "Warm and comfortable",
    highlights: [
      "Thoughtfully arranged interiors",
      "Comfortable sleeping space",
      "A relaxing atmosphere",
    ],
  },
  {
    number: "02",
    name: "Premium Room",
    tabLabel: "02 Premium Room",
    subtitle: "A little more space. A little more comfort.",
    description:
      "Enjoy a stay with additional space and thoughtfully arranged interiors. The Premium Room offers a welcoming setting to relax after a day exploring Wayanad.",
    image: "/images/rooms/premium-room.jpg",
    suitableFor: "Guests looking for extra comfort",
    roomStyle: "Spacious and inviting",
    highlights: [
      "Additional space to relax",
      "Comfort-focused interiors",
      "A calm and welcoming setting",
    ],
  },
  {
    number: "03",
    name: "Luxury Suite",
    tabLabel: "03 Luxury Suite",
    subtitle: "Space to make yourself at home.",
    description:
      "Discover a spacious setting designed for a more relaxed stay. With its generous layout and inviting atmosphere, the Luxury Suite offers room to slow down and enjoy your time at Origo.",
    image: "/images/rooms/luxury-suite.jpg",
    suitableFor: "Families and small groups",
    roomStyle: "Spacious and relaxing",
    highlights: [
      "Generous living space",
      "Comfortable room arrangement",
      "A welcoming atmosphere",
    ],
  },
];

export default function RoomsPage() {
  const pageRef = useRef<HTMLElement>(null);
  const detailRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);

  const [frontIndex, setFrontIndex] = useState(0);
  const [isSpread, setIsSpread] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedRoomIndex, setSelectedRoomIndex] = useState<number | null>(
    null
  );
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const ctx = gsap.context(() => {
      gsap.from(".rooms-intro-anim", {
        opacity: 0,
        y: 24,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
      });
    }, page);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (selectedRoomIndex === null || !detailRef.current) return;

    gsap.fromTo(
      detailRef.current,
      { opacity: 0, y: 26 },
      { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }
    );
  }, [selectedRoomIndex]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = stackRef.current;
    if (!el || !isMobile) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setIsSpread(true);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isMobile]);
useEffect(() => {
    if (!isMobile || !isSpread) {
      setHoveredIndex(null);
      return;
    }

    let current = 0;
    setHoveredIndex(0);

    const timer = window.setInterval(() => {
      current = (current + 1) % roomDetails.length;
      setHoveredIndex(current);
    }, 1500);

    return () => {
      window.clearInterval(timer);
    };
  }, [isMobile, isSpread]);
  const handleCardClick = (index: number) => {
    setFrontIndex(index);
    setSelectedRoomIndex(index);
    if (!isMobile) {
      setIsSpread(false);
      setHoveredIndex(null);
    }

    requestAnimationFrame(() => {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const selectedRoom =
    selectedRoomIndex !== null ? roomDetails[selectedRoomIndex] : null;

  return (
    <>
      <Header />
      <main ref={pageRef} className="min-h-screen bg-[#F4EFE5] text-[#292923]">
        {/* Opening */}
        <section className="px-6 pb-12 pt-20 md:px-16 md:pt-24">
          <div className="mx-auto max-w-7xl">
            <div className="rooms-intro-anim mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-[#667253]" />
              <p className="text-xs tracking-[0.3em] text-[#667253]">
                THE ROOMS AT ORIGO
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-[1.4fr_0.6fr] md:items-end">
              <h1 className="rooms-intro-anim max-w-4xl font-serif text-5xl leading-[1.08] md:text-7xl lg:text-8xl">
                <span className="block">Find your</span>
                <span className="block text-[#667253]">space to unwind.</span>
              </h1>
            </div>
          </div>
        </section>

        {/* Video-inspired 3D Folder Stack */}
        <section className="px-4 pb-20 md:px-16 md:pb-24">
          <div className="mx-auto max-w-7xl overflow-x-clip rounded-3xl bg-[#2E3426] px-5 py-12 text-[#F4EFE5] sm:overflow-hidden md:px-12 md:py-16">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="mt-1.5 font-serif text-2xl md:text-4xl">
                  {roomDetails[frontIndex].name}
                </h2>
              </div>
            </div>

            {/* Single consistent hover trigger on the stack container */}
            <div
              ref={stackRef}
              className="relative mx-auto flex h-[390px] w-full max-w-5xl items-center justify-center sm:h-[430px]"
              style={{ perspective: "1600px" }}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setIsSpread(true);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") {
                  setIsSpread(false);
                  setHoveredIndex(null);
                }
              }}
            >
              {roomDetails.map((room, index) => {
                const rel =
                  (index - frontIndex + roomDetails.length) % roomDetails.length;
                const isFront = rel === 0;
const isHovered = hoveredIndex === index;
                const spreadX = isMobile
                  ? rel === 0
                    ? -54
                    : rel === 1
                      ? 0
                      : 54
                  : rel === 0
                    ? -155
                    : rel === 1
                      ? 35
                      : 215;

                const spreadY = isMobile
                  ? rel === 0
                    ? 14
                    : rel === 1
                      ? -4
                      : -20
                  : rel === 0
                    ? 12
                    : rel === 1
                      ? -14
                      : -34;

                const spreadZ = isMobile
                  ? rel === 0
                    ? 36
                    : -28
                  : rel === 0
                    ? 110
                    : rel === 1
                      ? 0
                      : -110;

                const spreadRotY = isMobile
                  ? rel === 0
                    ? -10
                    : rel === 1
                      ? -13
                      : -16
                  : rel === 0
                    ? -16
                    : rel === 1
                      ? -20
                      : -24;

                const stackX = 0;
                const stackY = rel === 0 ? 14 : rel === 1 ? -14 : -32;
                const stackZ = rel === 0 ? 40 : rel === 1 ? -55 : -130;
                const stackRotY = 0;

                const liftY = isHovered ? -16 : 0;
                const baseX = isSpread ? spreadX : stackX;
                const baseY = (isSpread ? spreadY : stackY) + liftY;
                const baseZ = isSpread ? spreadZ : stackZ;
                const baseRotY = isSpread ? spreadRotY : stackRotY;
                const baseScale = isSpread
                  ? isFront
                    ? 1
                    : 0.94
                  : isFront
                    ? 1
                    : rel === 1
                      ? 0.95
                      : 0.9;

                const transform = `translate3d(${baseX}px, ${baseY}px, ${baseZ}px) rotateY(${baseRotY}deg) scale(${baseScale})`;

                return (
                  <button
                    key={room.number}
                    type="button"
                    onClick={() => handleCardClick(index)}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") {
                        setIsSpread(true);
                        setHoveredIndex(index);
                      }
                    }}
                    onPointerLeave={(e) => {
                      if (e.pointerType === "mouse") setHoveredIndex(null);
                    }}
                    style={{
                      transform,
                      zIndex: rel === 0 ? 30 : rel === 1 ? 20 : 10,
                      transformStyle: "preserve-3d",
                      willChange: "transform",
                    }}
                    className="group absolute w-[72%] max-w-[460px] text-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none sm:w-[76%]"
                  >
                    {/* Folder Tab */}
                    <div
                      className={`ml-3 inline-flex rounded-t-xl border border-b-0 px-2.5 py-1 text-[9px] tracking-[0.12em] transition-colors sm:ml-4 sm:px-4 sm:py-1.5 sm:text-[11px] sm:tracking-[0.14em] ${
                        selectedRoomIndex === index
                          ? "border-[#DCCBB4] bg-[#2A2A24] text-[#F4EFE5]"
                          : "border-white/15 bg-[#1B1B18] text-[#DCCBB4]"
                      }`}
                    >
                      {room.tabLabel}
                    </div>

                    {/* Card */}
                    <div className="relative h-[265px] overflow-hidden rounded-2xl rounded-tl-none border border-white/15 bg-[#1B1B18] shadow-[0_28px_70px_rgba(0,0,0,0.65)] sm:h-[320px]">
                      <Image
                        src={room.image}
                        alt={room.name}
                        fill
                        priority={index === 0}
                        sizes="(max-width: 768px) 82vw, 460px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2 sm:bottom-5 sm:left-5 sm:right-5">
                        <div className="min-w-0">
                          <p className="text-[9px] tracking-[0.22em] text-[#DCCBB4] sm:text-[10px] sm:tracking-[0.26em]">
                            ROOM {room.number}
                          </p>
                          <p className="mt-1 truncate font-serif text-lg text-white sm:text-2xl">
                            {room.name}
                          </p>
                        </div>
                        <span
                          className={`shrink-0 rounded-full bg-white/15 px-2.5 py-1 text-[9px] tracking-[0.14em] text-white backdrop-blur-sm sm:px-3 sm:text-[10px] sm:tracking-[0.2em] ${
                            isMobile && !isFront ? "hidden" : ""
                          }`}
                        >
                          DETAILS ↗
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Clicked room details ONLY */}
        {selectedRoom && (
          <section
            ref={detailRef}
            className="scroll-mt-28 px-6 pb-24 md:px-16 md:pb-32"
          >
            <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-3xl border border-[#DCCBB4] bg-[#FAF7F2] p-6 md:grid-cols-2 md:gap-14 md:p-12">
              <div className="relative h-[380px] overflow-hidden rounded-2xl bg-[#DCCBB4] md:h-[520px]">
                <Image
                  src={selectedRoom.image}
                  alt={selectedRoom.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute bottom-5 left-5">
                  <span className="bg-[#F4EFE5] px-4 py-2 text-xs tracking-[0.2em] text-[#292923]">
                    ROOM {selectedRoom.number}
                  </span>
                </div>
              </div>

              <div>
                <div className="mb-5 flex items-center gap-4">
                  <span className="text-sm text-[#667253]">
                    {selectedRoom.number}
                  </span>
                  <span className="h-px w-12 bg-[#667253]" />
                  <span className="text-xs tracking-[0.22em] text-[#777468]">
                    ORIGO ACCOMMODATION
                  </span>
                </div>

                <h2 className="mb-3 font-serif text-4xl leading-tight md:text-6xl">
                  {selectedRoom.name}
                </h2>

                <p className="mb-5 text-lg text-[#667253]">
                  {selectedRoom.subtitle}
                </p>

                <p className="mb-8 max-w-lg text-sm leading-8 text-[#6C6A60] md:text-base">
                  {selectedRoom.description}
                </p>

                <div className="grid grid-cols-2 gap-6 border-y border-[#DCCBB4] py-6">
                  <div>
                    <p className="mb-1.5 text-[10px] tracking-[0.2em] text-[#8C897D]">
                      SUITABLE FOR
                    </p>
                    <p className="text-sm leading-6">
                      {selectedRoom.suitableFor}
                    </p>
                  </div>

                  <div>
                    <p className="mb-1.5 text-[10px] tracking-[0.2em] text-[#8C897D]">
                      ROOM STYLE
                    </p>
                    <p className="text-sm leading-6">{selectedRoom.roomStyle}</p>
                  </div>
                </div>

                <div className="py-6">
                  <p className="mb-4 text-[10px] tracking-[0.2em] text-[#8C897D]">
                    ROOM HIGHLIGHTS
                  </p>
                  <ul className="space-y-3">
                    {selectedRoom.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-center gap-3 text-sm text-[#555449]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#667253]" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-4 border-b border-[#667253] pb-2 text-xs tracking-[0.18em] transition-all duration-300 hover:gap-6"
                  >
                    ENQUIRE ABOUT THIS ROOM
                    <span className="text-lg">↗</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => setSelectedRoomIndex(null)}
                    className="text-xs tracking-[0.18em] text-[#777468] underline underline-offset-4 hover:text-[#292923]"
                  >
                    CLOSE
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}