// import Header from "@/components/layout/Header";
// import Footer from "@/components/layout/Footer";
// import Image from "next/image";
// export default function ContactPage() {
//   return (
//     <>
//       <Header />

//       <main className="bg-[#F4EFE5] text-[#292923]">
// {/* Contact Hero */}
// <section className="px-6 py-16 md:px-16 md:py-24">
//   <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-16">

//     {/* Left Content */}
//     <div className="py-6 md:py-12">

//       <p className="mb-6 text-sm uppercase tracking-[0.3em] text-[#667253]">
//         Get in Touch
//       </p>

//       <h1 className="mb-8 text-5xl leading-tight md:text-6xl lg:text-7xl">
//         Every Journey Begins with a Hello.
//       </h1>

//       <p className="mb-10 max-w-md text-base leading-8 text-[#292923]/70">
//         Whether you're planning a getaway or simply have a
//         question, we'd love to hear from you. Let's make
//         your experience at Origo memorable.
//       </p>

//       <div className="flex items-center gap-4">
//         <span className="h-px w-12 bg-[#667253]" />
//         <p className="text-xs uppercase tracking-[0.25em] text-[#667253]">
//           Wayanad, Kerala, India
//         </p>
//       </div>

//     </div>

//     {/* Right Image */}
//     <div className="relative h-[400px] md:h-[580px]">
//       <Image
//         src="/images/hero/about-view.jpg"
//         alt="Natural surroundings of Origo Wayanad"
//         fill
//         priority
//         sizes="(max-width: 768px) 100vw, 50vw"
//         className="object-cover"
//       />
//     </div>

//   </div>
// </section>
// {/* Contact Information */}
// <section className="bg-[#667253] px-6 py-20 text-[#F4EFE5] md:px-16">
//   <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-2">

//     <div>
//       <p className="mb-5 text-sm uppercase tracking-[0.3em] text-[#DCCBB4]">
//         Contact Information
//       </p>

//       <h2 className="mb-10 text-4xl leading-tight md:text-5xl">
//         Let's Start a Conversation.
//       </h2>

//       <div className="space-y-8">
//         <div>
//           <p className="mb-2 text-sm uppercase tracking-widest text-[#DCCBB4]">
//             Phone
//           </p>
//           <p className="text-lg">Contact number coming soon</p>
//         </div>

//         <div>
//           <p className="mb-2 text-sm uppercase tracking-widest text-[#DCCBB4]">
//             Email
//           </p>
//           <p className="text-lg">Email address coming soon</p>
//         </div>

//         <div>
//           <p className="mb-2 text-sm uppercase tracking-widest text-[#DCCBB4]">
//             Location
//           </p>
//           <p className="text-lg">Wayanad, Kerala, India</p>
//         </div>
//       </div>
//     </div>

//     <div className="flex flex-col justify-center border-t border-[#F4EFE5]/25 pt-10 md:border-l md:border-t-0 md:pl-14 md:pt-0">
//       <p className="mb-6 text-sm uppercase tracking-[0.3em] text-[#DCCBB4]">
//         We're Here to Help
//       </p>

//       <h3 className="mb-6 text-3xl leading-snug md:text-4xl">
//         Every memorable stay begins with a simple hello.
//       </h3>

//       <p className="leading-8 text-[#F4EFE5]/80">
//         Reach out to us for questions about your stay, room
//         availability, directions or anything else you'd like to know.
//         We'd be happy to assist you.
//       </p>
//     </div>

//   </div>
// </section>

// {/* Location */}
// <section className="px-6 py-24 md:px-16 md:py-32">
//   <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-[0.9fr_1.1fr]">

//     {/* Location Details */}
//     <div>
//       <p className="mb-5 text-xs tracking-[0.3em] text-[#667253]">
//         FIND YOUR WAY TO ORIGO
//       </p>

//       <h2 className="mb-7 font-serif text-4xl leading-tight md:text-6xl">
//         Somewhere in the heart of Wayanad.
//       </h2>

//       <p className="mb-7 leading-8 text-[#292923]/70">
//         Surrounded by the green landscapes of Kerala,
//         Wayanad offers a refreshing setting for a peaceful
//         getaway. From scenic hills to beautiful natural
//         attractions, there is plenty to discover.
//       </p>

//       <div className="border-y border-[#DCCBB4] py-6">
//         <p className="mb-2 text-[10px] tracking-[0.25em] text-[#667253]">
//           SAMPLE LOCATION
//         </p>

//         <p className="font-serif text-2xl">
//           Kalpetta, Wayanad
//         </p>

//         <p className="mt-2 text-sm text-[#292923]/60">
//           Kerala, India
//         </p>
//       </div>

//       <a
//         href="https://www.google.com/maps/search/?api=1&query=Kalpetta%2C+Wayanad%2C+Kerala"
//         target="_blank"
//         rel="noopener noreferrer"
//         className="mt-8 inline-flex items-center gap-4 border-b border-[#667253] pb-2 text-xs tracking-[0.15em] transition-all hover:gap-7"
//       >
//         EXPLORE THE LOCATION
//         <span className="text-lg">↗</span>
//       </a>

//       <p className="mt-5 text-xs text-[#8C897D]">
//         Demo location only — replace with the hotel's actual address.
//       </p>
//     </div>

//     {/* Location Image */}
//     <div className="relative h-[400px] overflow-hidden md:h-[570px]">
//       <Image
//         src="/images/experiences/nature.jpg"
//         alt="Green natural landscape in Wayanad"
//         fill
//         sizes="(max-width: 768px) 100vw, 60vw"
//         className="object-cover"
//       />

//       <div className="absolute bottom-7 left-7 bg-[#F4EFE5] px-6 py-4">
//         <p className="text-xs tracking-[0.2em] text-[#667253]">
//           KERALA, INDIA
//         </p>
//         <p className="mt-1 font-serif text-2xl">
//           Wayanad
//         </p>
//       </div>
//     </div>

//   </div>
// </section>

// {/* General Enquiry */}
// <section className="bg-[#DCCBB4]/40 px-6 py-24 md:px-16">
//   <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2">

//     <div className="flex flex-col justify-center">
//       <p className="mb-5 text-sm uppercase tracking-[0.3em] text-[#667253]">
//         Send Us a Message
//       </p>

//       <h2 className="mb-7 text-4xl leading-tight md:text-5xl">
//         Have a Question?
//         <br />
//         We're Listening.
//       </h2>

//       <p className="max-w-md leading-8 text-[#292923]/70">
//         Have something you'd like to ask before your visit?
//         Send us a message and our team will be happy to assist you.
//       </p>
//     </div>

//     <div className="bg-[#F4EFE5] p-8 md:p-10">
//       <form className="space-y-6">

//         <div>
//           <label className="mb-2 block text-sm">Your Name</label>
//           <input
//             type="text"
//             placeholder="Enter your name"
//             className="w-full border-b border-[#292923]/25 bg-transparent px-1 py-3 outline-none transition focus:border-[#667253]"
//           />
//         </div>

//         <div>
//           <label className="mb-2 block text-sm">Email Address</label>
//           <input
//             type="email"
//             placeholder="Enter your email"
//             className="w-full border-b border-[#292923]/25 bg-transparent px-1 py-3 outline-none transition focus:border-[#667253]"
//           />
//         </div>

//         <div>
//           <label className="mb-2 block text-sm">Subject</label>
//           <input
//             type="text"
//             placeholder="What is your enquiry about?"
//             className="w-full border-b border-[#292923]/25 bg-transparent px-1 py-3 outline-none transition focus:border-[#667253]"
//           />
//         </div>

//         <div>
//           <label className="mb-2 block text-sm">Message</label>
//           <textarea
//             rows={4}
//             placeholder="Write your message..."
//             className="w-full resize-none border-b border-[#292923]/25 bg-transparent px-1 py-3 outline-none transition focus:border-[#667253]"
//           />
//         </div>

//         <button
//           type="button"
//           className="bg-[#667253] px-8 py-3 text-sm tracking-wide text-[#F4EFE5] transition hover:bg-[#292923]"
//         >
//           Send Message
//         </button>

//       </form>
//     </div>

//   </div>
// </section>
//       </main>

//       <Footer />
//     </>
//   );
// }






// "use client";

// import Header from "@/components/layout/Header";
// import Footer from "@/components/layout/Footer";
// import Image from "next/image";
// import { useEffect, useRef, useState } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// const pinStops = [

//   {
//     id: "wayanad",
//     title: "Wayanad Hills",
//     badge: "HIGHLANDS",
//     sub: "Wayanad",
//     coords: "11.6854° N · 76.1320° E",
//     top: "34%",
//     left: "42%",
//   },

// ];

// export default function ContactPage() {
//   const pageRef = useRef<HTMLElement>(null);
//   const [activePinIdx, setActivePinIdx] = useState(0);

//   useEffect(() => {
//     gsap.registerPlugin(ScrollTrigger);

//     const page = pageRef.current;
//     if (!page) return;

//     const prefersReducedMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     ).matches;
//     if (prefersReducedMotion) return;

//     const ctx = gsap.context(() => {
//       // Hero text stagger
//       gsap.from(".contact-hero-copy > *", {
//         opacity: 0,
//         y: 28,
//         duration: 0.9,
//         stagger: 0.12,
//         ease: "power3.out",
//       });

//       // Hero image curtain reveal
//       gsap.fromTo(
//         ".contact-hero-frame",
//         { clipPath: "inset(0 0 100% 0)", scale: 1.07 },
//         {
//           clipPath: "inset(0 0 0% 0)",
//           scale: 1,
//           duration: 1.25,
//           ease: "power3.inOut",
//         }
//       );

//       // Section reveals
//       gsap.utils.toArray<HTMLElement>(".contact-reveal").forEach((el) => {
//         gsap.from(el, {
//           scrollTrigger: {
//             trigger: el,
//             start: "top 85%",
//             toggleActions: "play none none reverse",
//           },
//           opacity: 0,
//           y: 32,
//           duration: 0.85,
//           ease: "power3.out",
//         });
//       });

//       // Pin drop when entering Location section
//       gsap.fromTo(
//         ".origo-map-pin",
//         { y: -90, scale: 0.7, opacity: 0 },
//         {
//           y: 0,
//           scale: 1,
//           opacity: 1,
//           duration: 0.95,
//           ease: "bounce.out",
//           scrollTrigger: {
//             trigger: ".contact-location-frame",
//             start: "top 75%",
//             toggleActions: "play none none reverse",
//           },
//         }
//       );

//       // Location photo parallax
//       gsap.fromTo(
//         ".contact-location-photo",
//         { yPercent: -6 },
//         {
//           yPercent: 6,
//           ease: "none",
//           scrollTrigger: {
//             trigger: ".contact-location-frame",
//             start: "top bottom",
//             end: "bottom top",
//             scrub: true,
//           },
//         }
//       );
//     }, page);

//     return () => ctx.revert();
//   }, []);

//   const currentPin = pinStops[activePinIdx];

//   return (
//     <>
//       <Header />

//       <main ref={pageRef} className="overflow-x-clip bg-[#F4EFE5] text-[#292923]">
//         {/* Contact Hero */}
//         <section className="px-6 py-16 md:px-16 md:py-24">
//           <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-16">
//             {/* Left Content */}
//             <div className="contact-hero-copy py-6 md:py-12">
//               <p className="mb-6 text-sm uppercase tracking-[0.3em] text-[#667253]">
//                 Get in Touch
//               </p>

//               <h1 className="mb-8 font-serif text-5xl leading-tight md:text-6xl lg:text-7xl">
//                 Every Journey Begins with a Hello.
//               </h1>

//               <p className="mb-10 max-w-md text-base leading-8 text-[#292923]/70">
//                 Whether you&apos;re planning a getaway or simply have a
//                 question, we&apos;d love to hear from you. Let&apos;s make your
//                 experience at Origo memorable.
//               </p>

//               <div className="flex items-center gap-4">
//                 <span className="h-px w-12 bg-[#667253]" />
//                 <p className="text-xs uppercase tracking-[0.25em] text-[#667253]">
//                   Wayanad, Kerala, India
//                 </p>
//               </div>
//             </div>

//             {/* Right Image */}
//             <div className="contact-hero-frame group relative h-[400px] overflow-hidden rounded-sm shadow-sm md:h-[580px]">
//               <Image
//                 src="/images/hero/about-view.jpg"
//                 alt="Natural surroundings of Origo Wayanad"
//                 fill
//                 priority
//                 sizes="(max-width: 768px) 100vw, 50vw"
//                 className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
//               />
//               <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent transition-opacity duration-500 group-hover:opacity-70" />
//             </div>
//           </div>
//         </section>

//         {/* Contact Information */}
//         <section className="bg-[#667253] px-6 py-20 text-[#F4EFE5] md:px-16">
//           <div className="contact-reveal mx-auto grid max-w-7xl gap-16 md:grid-cols-2">
//             <div>
//               <p className="mb-5 text-sm uppercase tracking-[0.3em] text-[#DCCBB4]">
//                 Contact Information
//               </p>

//               <h2 className="mb-10 font-serif text-4xl leading-tight md:text-5xl">
//                 Let&apos;s Start a Conversation.
//               </h2>

//               <div className="space-y-8">
//                 <div className="border-b border-[#F4EFE5]/15 pb-4 transition-colors duration-300 hover:border-[#DCCBB4]">
//                   <p className="mb-2 text-sm uppercase tracking-widest text-[#DCCBB4]">
//                     Phone
//                   </p>
//                   <p className="text-lg">Contact number coming soon</p>
//                 </div>

//                 <div className="border-b border-[#F4EFE5]/15 pb-4 transition-colors duration-300 hover:border-[#DCCBB4]">
//                   <p className="mb-2 text-sm uppercase tracking-widest text-[#DCCBB4]">
//                     Email
//                   </p>
//                   <p className="text-lg">Email address coming soon</p>
//                 </div>

//                 <div className="transition-transform duration-300 hover:translate-x-1">
//                   <p className="mb-2 text-sm uppercase tracking-widest text-[#DCCBB4]">
//                     Location
//                   </p>
//                   <p className="text-lg">Wayanad, Kerala, India</p>
//                 </div>
//               </div>
//             </div>

//             <div className="flex flex-col justify-center border-t border-[#F4EFE5]/25 pt-10 md:border-l md:border-t-0 md:pl-14 md:pt-0">
//               <p className="mb-6 text-sm uppercase tracking-[0.3em] text-[#DCCBB4]">
//                 We&apos;re Here to Help
//               </p>

//               <h3 className="mb-6 font-serif text-3xl leading-snug md:text-4xl">
//                 Every memorable stay begins with a simple hello.
//               </h3>

//               <p className="leading-8 text-[#F4EFE5]/80">
//                 Reach out to us for questions about your stay, room
//                 availability, directions or anything else you&apos;d like to
//                 know. We&apos;d be happy to assist you.
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* Location (with Pin-Drop & Radar Ring Transition) */}
//         <section className="px-6 py-24 md:px-16 md:py-32">
//           <div className="contact-reveal mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-[0.9fr_1.1fr]">
//             {/* Location Details */}
//             <div>
//               <p className="mb-5 text-xs tracking-[0.3em] text-[#667253]">
//                 FIND YOUR WAY TO ORIGO
//               </p>

//               <h2 className="mb-7 font-serif text-4xl leading-tight md:text-6xl">
//                 Somewhere in the heart of Wayanad.
//               </h2>

//               <p className="mb-7 leading-8 text-[#292923]/70">
//                 Surrounded by the green landscapes of Kerala, Wayanad offers a
//                 refreshing setting for a peaceful getaway. From scenic hills to
//                 beautiful natural attractions, there is plenty to discover.
//               </p>

//               <div className="border-y border-[#DCCBB4] py-6 transition-colors duration-300 hover:border-[#667253]">
//                 <div className="flex items-center justify-between gap-2">
//                   <p className="text-[10px] tracking-[0.25em] text-[#667253]">
//                     SAMPLE LOCATION
//                   </p>
//                   <span className="text-[10px] tracking-[0.18em] text-[#667253]/80">
//                     {currentPin.coords}
//                   </span>
//                 </div>

//                 <p className="mt-2 font-serif text-2xl">{currentPin.title}</p>

//                 <div className="mt-3 flex flex-wrap gap-2">
//                   {pinStops.map((stop, idx) => (
//                     <button
//                       key={stop.id}
//                       type="button"
//                       onClick={() => setActivePinIdx(idx)}
//                       className={`rounded-full border px-3 py-1 text-[11px] transition-all duration-300 ${
//                         idx === activePinIdx
//                           ? "border-[#667253] bg-[#667253] text-[#F4EFE5]"
//                           : "border-[#292923]/20 text-[#292923]/70 hover:border-[#667253]"
//                       }`}
//                     >
//                       {stop.sub}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               <a
//                 href="https://www.google.com/maps/search/?api=1&query=Kalpetta%2C+Wayanad%2C+Kerala"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="group mt-8 inline-flex items-center gap-4 border-b border-[#667253] pb-2 text-xs tracking-[0.15em] transition-all duration-300 hover:gap-7"
//               >
//                 EXPLORE THE LOCATION
//                 <span className="text-lg transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
//                   ↗
//                 </span>
//               </a>

//               <p className="mt-5 text-xs text-[#8C897D]">
//                 Demo location only — replace with the hotel&apos;s actual address.
//               </p>
//             </div>

//             {/* Location Image + Animated Pin */}
//             <div className="contact-location-frame group relative h-[400px] overflow-hidden rounded-sm shadow-sm md:h-[570px]">
//               <Image
//                 src="/images/experiences/nature.jpg"
//                 alt="Green natural landscape in Wayanad"
//                 fill
//                 sizes="(max-width: 768px) 100vw, 60vw"
//                 className="contact-location-photo scale-110 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.14]"
//               />

//               {/* Subtle topographic grid overlay */}
//               <div
//                 aria-hidden="true"
//                 className="pointer-events-none absolute inset-0 opacity-25"
//                 style={{
//                   backgroundImage:
//                     "radial-gradient(circle at 1px 1px, rgba(244,239,229,0.55) 1px, transparent 0)",
//                   backgroundSize: "34px 34px",
//                 }}
//               />

//               {/* Pin-drop marker with expanding radar rings */}
//               <div
//                 className="origo-map-pin pointer-events-none absolute -translate-x-1/2 -translate-y-full transition-all duration-700 ease-out"
//                 style={{ left: currentPin.left, top: currentPin.top }}
//               >
//                 <div className="relative flex flex-col items-center">
//                   <div className="rounded-full border border-[#DCCBB4]/60 bg-[#181815]/90 px-3.5 py-1 text-[10px] uppercase tracking-[0.22em] text-[#F4EFE5] shadow-lg backdrop-blur-sm">
//                     {currentPin.title}
//                   </div>

//                   <div className="relative mt-2 flex h-10 w-10 items-center justify-center">
//                     <span className="origo-pin-ring absolute h-10 w-10 rounded-full border border-[#DCCBB4]" />
//                     <span className="origo-pin-ring-delayed absolute h-10 w-10 rounded-full border border-[#F4EFE5]/70" />
//                     <span className="relative z-10 flex h-4 w-4 items-center justify-center rounded-full bg-[#DCCBB4] shadow-md">
//                       <span className="h-1.5 w-1.5 rounded-full bg-[#181815]" />
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               <div className="absolute bottom-7 left-7 border border-[#292923]/10 bg-[#F4EFE5]/95 px-6 py-4 shadow-sm backdrop-blur-sm transition-all duration-300 ease-out group-hover:-translate-y-1.5 group-hover:shadow-md">
//                 <p className="text-xs tracking-[0.2em] text-[#667253]">
//                   {currentPin.badge}
//                 </p>
//                 <p className="mt-1 font-serif text-2xl">{currentPin.sub}</p>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* General Enquiry */}
//         <section className="bg-[#DCCBB4]/40 px-6 py-24 md:px-16">
//           <div className="contact-reveal mx-auto grid max-w-7xl gap-14 md:grid-cols-2">
//             <div className="flex flex-col justify-center">
//               <p className="mb-5 text-sm uppercase tracking-[0.3em] text-[#667253]">
//                 Send Us a Message
//               </p>

//               <h2 className="mb-7 font-serif text-4xl leading-tight md:text-5xl">
//                 Have a Question?
//                 <br />
//                 We&apos;re Listening.
//               </h2>

//               <p className="max-w-md leading-8 text-[#292923]/70">
//                 Have something you&apos;d like to ask before your visit? Send us a
//                 message and our team will be happy to assist you.
//               </p>
//             </div>

//             <div className="rounded-sm border border-[#292923]/10 bg-[#F4EFE5] p-8 shadow-sm transition-shadow duration-300 hover:shadow-md md:p-10">
//               <form className="space-y-6">
//                 <div className="group">
//                   <label className="mb-2 block text-sm transition-colors group-focus-within:text-[#667253]">
//                     Your Name
//                   </label>
//                   <input
//                     type="text"
//                     placeholder="Enter your name"
//                     className="w-full border-b border-[#292923]/25 bg-transparent px-1 py-3 outline-none transition-all duration-300 focus:border-[#667253]"
//                   />
//                 </div>

//                 <div className="group">
//                   <label className="mb-2 block text-sm transition-colors group-focus-within:text-[#667253]">
//                     Email Address
//                   </label>
//                   <input
//                     type="email"
//                     placeholder="Enter your email"
//                     className="w-full border-b border-[#292923]/25 bg-transparent px-1 py-3 outline-none transition-all duration-300 focus:border-[#667253]"
//                   />
//                 </div>

//                 <div className="group">
//                   <label className="mb-2 block text-sm transition-colors group-focus-within:text-[#667253]">
//                     Subject
//                   </label>
//                   <input
//                     type="text"
//                     placeholder="What is your enquiry about?"
//                     className="w-full border-b border-[#292923]/25 bg-transparent px-1 py-3 outline-none transition-all duration-300 focus:border-[#667253]"
//                   />
//                 </div>

//                 <div className="group">
//                   <label className="mb-2 block text-sm transition-colors group-focus-within:text-[#667253]">
//                     Message
//                   </label>
//                   <textarea
//                     rows={4}
//                     placeholder="Write your message..."
//                     className="w-full resize-none border-b border-[#292923]/25 bg-transparent px-1 py-3 outline-none transition-all duration-300 focus:border-[#667253]"
//                   />
//                 </div>

//                 <button
//                   type="button"
//                   className="group inline-flex items-center gap-3 bg-[#667253] px-8 py-3 text-sm tracking-wide text-[#F4EFE5] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#292923]"
//                 >
//                   <span>Send Message</span>
//                   <span className="transition-transform duration-300 group-hover:translate-x-1">
//                     →
//                   </span>
//                 </button>
//               </form>
//             </div>
//           </div>
//         </section>
//       </main>

//       <Footer />

//       <style jsx global>{`
//         .origo-pin-ring {
//           animation: origoPinPulse 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite;
//         }
//         .origo-pin-ring-delayed {
//           animation: origoPinPulse 2.4s cubic-bezier(0.16, 1, 0.3, 1) 1.2s
//             infinite;
//         }
//         @keyframes origoPinPulse {
//           0% {
//             transform: scale(0.55);
//             opacity: 0.9;
//           }
//           100% {
//             transform: scale(2.2);
//             opacity: 0;
//           }
//         }
//         @media (prefers-reduced-motion: reduce) {
//           .origo-pin-ring,
//           .origo-pin-ring-delayed {
//             animation: none !important;
//             opacity: 0 !important;
//           }
//         }
//       `}</style>
//     </>
//   );
// }








"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import { useState } from "react";

const infoTabs = [
  {
    id: "phone",
    label: "Phone",
    value: "Contact number coming soon",
    note: "Direct front-desk line for arrivals and quick queries.",
  },
  {
    id: "email",
    label: "Email",
    value: "Email address coming soon",
    note: "Write to us for room availability and booking details.",
  },
  {
    id: "location",
    label: "Location",
    value: "Wayanad, Kerala, India",
    note: "Calm hill-station base with straightforward access.",
  },
];

export default function ContactPage() {
  const [activeInfoIdx, setActiveInfoIdx] = useState(0);

  return (
    <>
      <Header />

      <main className="overflow-x-clip bg-[#F4EFE5] text-[#292923]">
        {/* Contact Hero */}
        <section className="px-6 py-16 md:px-16 md:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-16">
            {/* Left Content */}
            <div className="py-6 md:py-12">
              <p className="origo-enter mb-6 text-sm uppercase tracking-[0.3em] text-[#667253]">
                Get in Touch
              </p>

              <h1 className="origo-enter origo-delay-1 mb-8 text-5xl leading-tight md:text-6xl lg:text-7xl">
                Every Journey Begins with a Hello.
              </h1>

              <p className="origo-enter origo-delay-2 mb-10 max-w-md text-base leading-8 text-[#292923]/70">
                Whether you&apos;re planning a getaway or simply have a
                question, we&apos;d love to hear from you. Let&apos;s make your
                experience at Origo memorable.
              </p>

              <div className="origo-enter origo-delay-3 flex items-center gap-4">
                <span className="origo-line-grow h-px w-12 bg-[#667253]" />
                <p className="text-xs uppercase tracking-[0.25em] text-[#667253]">
                  Wayanad, Kerala, India
                </p>
              </div>
            </div>

            {/* Right Image with Continuous Light Sweep & Ken Burns */}
            <div className="relative h-[400px] overflow-hidden rounded-sm shadow-xl md:h-[580px]">
              <Image
                src="/images/hero/about-view.jpg"
                alt="Natural surroundings of Origo Wayanad"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="origo-ken-burns object-cover"
              />
              <div className="origo-light-sweep pointer-events-none absolute inset-0" />
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="bg-[#667253] px-6 py-20 text-[#F4EFE5] md:px-16">
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_auto_1fr] md:gap-10">
            <div>
              <p className="mb-5 text-sm uppercase tracking-[0.3em] text-[#DCCBB4]">
                Contact Information
              </p>

              <h2 className="mb-8 text-4xl leading-tight md:text-5xl">
                Let&apos;s Start a Conversation.
              </h2>

              <div className="mb-8 flex flex-wrap gap-6 border-b border-[#F4EFE5]/20 pb-3">
                {infoTabs.map((tab, idx) => {
                  const active = idx === activeInfoIdx;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveInfoIdx(idx)}
                      onMouseEnter={() => setActiveInfoIdx(idx)}
                      className={`relative pb-1 font-serif text-lg transition-colors duration-300 ${
                        active
                          ? "text-[#F4EFE5]"
                          : "text-[#F4EFE5]/55 hover:text-[#F4EFE5]/85"
                      }`}
                    >
                      {tab.label}
                      <span
                        className={`absolute inset-x-0 -bottom-[13px] h-[2px] origin-left bg-[#DCCBB4] transition-transform duration-300 ${
                          active ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="space-y-7">
                {infoTabs.map((tab, idx) => (
                  <div
                    key={tab.id}
                    onClick={() => setActiveInfoIdx(idx)}
                    className={`cursor-pointer border-l-2 pl-4 transition-all duration-300 ${
                      idx === activeInfoIdx
                        ? "translate-x-2 border-[#DCCBB4] opacity-100"
                        : "border-[#F4EFE5]/20 opacity-75 hover:border-[#DCCBB4]/60"
                    }`}
                  >
                    <p className="mb-1 text-xs uppercase tracking-widest text-[#DCCBB4]">
                      {tab.label}
                    </p>
                    <p className="text-lg">{tab.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Animated vertical beacon line */}
            <div className="hidden justify-center md:flex">
              <div className="relative h-full w-px overflow-hidden bg-[#F4EFE5]/20">
                <div className="origo-beacon-drop h-24 w-full bg-gradient-to-b from-transparent via-[#DCCBB4] to-transparent" />
              </div>
            </div>

            <div className="flex flex-col justify-center border-t border-[#F4EFE5]/25 pt-10 md:border-t-0 md:pl-6 md:pt-0">
              <p className="mb-6 text-sm uppercase tracking-[0.3em] text-[#DCCBB4]">
                We&apos;re Here to Help
              </p>

              <h3 className="mb-6 text-3xl leading-snug md:text-4xl">
                Every memorable stay begins with a simple hello.
              </h3>

              <p className="leading-8 text-[#F4EFE5]/80">
                Reach out to us for questions about your stay, room
                availability, directions or anything else you&apos;d like to
                know. We&apos;d be happy to assist you.
              </p>

              <p
                key={infoTabs[activeInfoIdx].id}
                className="origo-note-pop mt-6 text-xs uppercase tracking-[0.22em] text-[#DCCBB4]"
              >
                {infoTabs[activeInfoIdx].note}
              </p>
            </div>
          </div>
        </section>

        {/* Location with SVG Path Draw + Pin Drop + Radar Rings */}
        <section className="px-6 py-24 md:px-16 md:py-32">
          <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-[0.9fr_1.1fr]">
            {/* Location Details */}
            <div>
              <p className="mb-5 text-xs tracking-[0.3em] text-[#667253]">
                FIND YOUR WAY TO ORIGO
              </p>

              <h2 className="mb-7 font-serif text-4xl leading-tight md:text-6xl">
                Somewhere in the heart of Wayanad.
              </h2>

              <p className="mb-7 leading-8 text-[#292923]/70">
                Surrounded by the green landscapes of Kerala, Wayanad offers a
                refreshing setting for a peaceful getaway. From scenic hills to
                beautiful natural attractions, there is plenty to discover.
              </p>

              <div className="border-y border-[#DCCBB4] py-6">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[10px] tracking-[0.25em] text-[#667253]">
                    SAMPLE LOCATION
                  </p>
                  <span className="text-[10px] tracking-[0.2em] text-[#667253]">
                    11.6103° N · 76.0827° E
                  </span>
                </div>

                <p className="mt-2 font-serif text-2xl">Kalpetta, Wayanad</p>

                <p className="mt-2 text-sm text-[#292923]/60">Kerala, India</p>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Kalpetta%2C+Wayanad%2C+Kerala"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex items-center gap-4 border-b border-[#667253] pb-2 text-xs tracking-[0.15em] transition-all duration-300 hover:gap-7"
              >
                EXPLORE THE LOCATION
                <span className="text-lg transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  ↗
                </span>
              </a>

              <p className="mt-5 text-xs text-[#8C897D]">
                Demo location only — replace with the hotel&apos;s actual address.
              </p>
            </div>

            {/* Location Image + Animated Route & Pin */}
            <div className="group relative h-[400px] overflow-hidden rounded-sm shadow-xl md:h-[570px]">
              <Image
                src="/images/experiences/nature.jpg"
                alt="Green natural landscape in Wayanad"
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="origo-ken-burns object-cover"
              />

              <div className="pointer-events-none absolute inset-0 bg-black/20" />

              {/* Animated SVG route line drawing into Kalpetta */}
              <svg
                viewBox="0 0 600 570"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
              >
                <path
                  d="M 40 520 C 160 440, 190 310, 310 265 C 390 235, 430 250, 465 245"
                  stroke="#DCCBB4"
                  strokeWidth="2.5"
                  strokeDasharray="8 8"
                  className="origo-route-draw"
                />
              </svg>

              {/* Radar rings + bouncing pin */}
              <div className="pointer-events-none absolute left-[76%] top-[43%] -translate-x-1/2 -translate-y-1/2">
                <div className="relative flex h-32 w-32 items-center justify-center">
                  <span className="origo-radar-ring absolute h-16 w-16 rounded-full border-2 border-[#DCCBB4]" />
                  <span className="origo-radar-ring origo-radar-delay absolute h-16 w-16 rounded-full border border-[#F4EFE5]" />

                  <div className="origo-pin-bounce relative z-10 flex flex-col items-center">
                    <span className="rounded-full border border-[#DCCBB4] bg-[#181815]/95 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#F4EFE5] shadow-lg">
                      Kalpetta
                    </span>
                    <span className="mt-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#DCCBB4] shadow-lg">
                      <span className="h-2 w-2 rounded-full bg-[#181815]" />
                    </span>
                  </div>
                </div>
              </div>

              <div className="origo-float-badge absolute bottom-7 left-7 border border-[#292923]/15 bg-[#F4EFE5]/95 px-6 py-4 shadow-lg">
                <p className="text-xs tracking-[0.2em] text-[#667253]">
                  KERALA, INDIA
                </p>
                <p className="mt-1 font-serif text-2xl">Wayanad</p>
              </div>
            </div>
          </div>
        </section>

        {/* General Enquiry */}
        <section className="bg-[#DCCBB4]/40 px-6 py-24 md:px-16">
          <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2">
            <div className="flex flex-col justify-center">
              <p className="mb-5 text-sm uppercase tracking-[0.3em] text-[#667253]">
                Send Us a Message
              </p>

              <h2 className="mb-7 text-4xl leading-tight md:text-5xl">
                Have a Question?
                <br />
                We&apos;re Listening.
              </h2>

              <p className="max-w-md leading-8 text-[#292923]/70">
                Have something you&apos;d like to ask before your visit? Send us a
                message and our team will be happy to assist you.
              </p>
            </div>

            <div className="rounded-sm border border-[#292923]/10 bg-[#F4EFE5] p-8 shadow-sm md:p-10">
              <form className="space-y-6">
                {[
                  {
                    label: "Your Name",
                    type: "text",
                    placeholder: "Enter your name",
                    textarea: false,
                  },
                  {
                    label: "Email Address",
                    type: "email",
                    placeholder: "Enter your email",
                    textarea: false,
                  },
                  {
                    label: "Subject",
                    type: "text",
                    placeholder: "What is your enquiry about?",
                    textarea: false,
                  },
                  {
                    label: "Message",
                    type: "text",
                    placeholder: "Write your message...",
                    textarea: true,
                  },
                ].map((field) => (
                  <div key={field.label} className="group relative">
                    <label className="mb-2 block text-sm transition-colors group-focus-within:text-[#667253]">
                      {field.label}
                    </label>
                    {field.textarea ? (
                      <textarea
                        rows={4}
                        placeholder={field.placeholder}
                        className="w-full resize-none border-b border-[#292923]/25 bg-transparent px-1 py-3 outline-none"
                      />
                    ) : (
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                        className="w-full border-b border-[#292923]/25 bg-transparent px-1 py-3 outline-none"
                      />
                    )}
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-center scale-x-0 bg-[#667253] transition-transform duration-300 group-focus-within:scale-x-100" />
                  </div>
                ))}

                <button
                  type="button"
                  className="origo-btn-shine group relative inline-flex items-center gap-3 overflow-hidden bg-[#667253] px-8 py-3 text-sm tracking-wide text-[#F4EFE5] transition-colors duration-300 hover:bg-[#292923]"
                >
                  <span className="relative z-10">Send Message</span>
                  <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1.5">
                    →
                  </span>
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <style jsx global>{`
        .origo-enter {
          animation: origoEnter 0.85s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .origo-delay-1 {
          animation-delay: 0.12s;
        }
        .origo-delay-2 {
          animation-delay: 0.24s;
        }
        .origo-delay-3 {
          animation-delay: 0.36s;
        }
        @keyframes origoEnter {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .origo-ken-burns {
          animation: origoKenBurns 14s ease-in-out infinite alternate;
        }
        @keyframes origoKenBurns {
          0% {
            transform: scale(1) translate3d(0, 0, 0);
          }
          100% {
            transform: scale(1.12) translate3d(-1.5%, -1%, 0);
          }
        }

        .origo-light-sweep {
          background: linear-gradient(
            115deg,
            transparent 25%,
            rgba(244, 239, 229, 0.26) 48%,
            transparent 70%
          );
          background-size: 220% 100%;
          animation: origoSweep 5.5s ease-in-out infinite;
        }
        @keyframes origoSweep {
          0% {
            background-position: 180% 0;
          }
          100% {
            background-position: -80% 0;
          }
        }

        .origo-beacon-drop {
          animation: origoBeaconDrop 3.2s linear infinite;
        }
        @keyframes origoBeaconDrop {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(500%);
          }
        }

        .origo-note-pop {
          animation: origoNotePop 0.4s ease-out both;
        }
        @keyframes origoNotePop {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .origo-route-draw {
          stroke-dashoffset: 600;
          animation: origoRouteDraw 3.6s ease-in-out infinite alternate;
        }
        @keyframes origoRouteDraw {
          0% {
            stroke-dashoffset: 600;
            opacity: 0.35;
          }
          100% {
            stroke-dashoffset: 0;
            opacity: 0.95;
          }
        }

        .origo-radar-ring {
          animation: origoRadarRing 2.6s cubic-bezier(0.16, 1, 0.3, 1) infinite;
        }
        .origo-radar-delay {
          animation-delay: 1.3s;
        }
        @keyframes origoRadarRing {
          0% {
            transform: scale(0.5);
            opacity: 0.95;
          }
          100% {
            transform: scale(2.4);
            opacity: 0;
          }
        }

        .origo-pin-bounce {
          animation: origoPinBounce 2.2s ease-in-out infinite;
        }
        @keyframes origoPinBounce {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .origo-float-badge {
          animation: origoFloatBadge 4s ease-in-out infinite;
        }
        @keyframes origoFloatBadge {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-6px);
          }
        }

        .origo-btn-shine::after {
          content: "";
          position: absolute;
          top: 0;
          left: -120%;
          width: 80%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.25),
            transparent
          );
          animation: origoBtnShine 3.8s ease-in-out infinite;
        }
        @keyframes origoBtnShine {
          0%,
          65% {
            left: -120%;
          }
          100% {
            left: 140%;
          }
        }
      `}</style>
    </>
  );
}