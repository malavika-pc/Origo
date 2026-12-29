//new transition tried

// "use client";
// XMLDocument.apply

// import Image from "next/image";
// import { useEffect, useRef, useState } from "react";

// type RoomCategory = "deluxe" | "premium" | "family";
// type FilterOption = "all" | RoomCategory;

// type Room = {
//   id: number;
//   name: string;
//   category: RoomCategory;
//   description: string;
//   occupancy: string;
//   price: string;
//   image: string;
// };

// const rooms: Room[] = [
//   {
//     id: 1,
//     name: "Deluxe Room",
//     category: "deluxe",
//     description: "A comfortable and welcoming space for a relaxing stay.",
//     occupancy: "Up to 2 guests",
//     price: "₹2,000",
//     image: "/images/rooms/deluxe-room.jpg",
//   },
//   {
//     id: 2,
//     name: "Premium Room",
//     category: "premium",
//     description: "Enjoy extra space and thoughtfully arranged interiors.",
//     occupancy: "Up to 2 guests",
//     price: "₹2,800",
//     image: "/images/rooms/premium-room.jpg",
//   },
//   {
//     id: 3,
//     name: "Family Room",
//     category: "family",
//     description: "A spacious option designed for families and small groups.",
//     occupancy: "Up to 4 guests",
//     price: "₹3,500",
//     image: "/images/rooms/luxury-suite.jpg",
//   },
// ];

// const filters: { label: string; value: FilterOption }[] = [
//   { label: "All Rooms", value: "all" },
//   { label: "Deluxe", value: "deluxe" },
//   { label: "Premium", value: "premium" },
//   { label: "Family", value: "family" },
// ];

// export default function Rooms() {
//   const [filter, setFilter] = useState<FilterOption>("all");
//   const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
//   const [feedback, setFeedback] = useState("");
//   // const [scrollProgress, setScrollProgress] = useState(0);

//   const sectionRef = useRef<HTMLElement>(null);
//   const filterBarRef = useRef<HTMLDivElement>(null);
//   const filterButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);

//   const [pillStyle, setPillStyle] = useState({
//     left: 0,
//     width: 0,
//   });

//   const filteredRooms =
//     filter === "all"
//       ? rooms
//       : rooms.filter((room) => room.category === filter);

//   // Position the sliding filter indicator.
//   useEffect(() => {
//     const activeIndex = filters.findIndex(
//       (option) => option.value === filter
//     );

//     const activeButton = filterButtonRefs.current[activeIndex];
//     const filterBar = filterBarRef.current;

//     if (!activeButton || !filterBar) return;

//     setPillStyle({
//       left: activeButton.offsetLeft,
//       width: activeButton.offsetWidth,
//     });
//   }, [filter]);

//   // Keep the drawer locked to the viewport and support Escape.
//   useEffect(() => {
//     if (!selectedRoom) return;

//     const previousOverflow = document.body.style.overflow;
//     document.body.style.overflow = "hidden";

//     const handleEscape = (event: KeyboardEvent) => {
//       if (event.key === "Escape") {
//         closeDrawer();
//       }
//     };

//     window.addEventListener("keydown", handleEscape);

//     return () => {
//       document.body.style.overflow = previousOverflow;
//       window.removeEventListener("keydown", handleEscape);
//     };
//   }, [selectedRoom]);

//   const openDrawer = (room: Room) => {
//     setSelectedRoom(room);
//     setFeedback("");
//   };

//   const closeDrawer = () => {
//     setSelectedRoom(null);
//     setFeedback("");
//   };

//   const handleBooking = (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault();

//     setFeedback(
//       "Thank you for your interest! Your demo enquiry has been received."
//     );
//   };

//   // Track scroll progress through the entire Rooms section.
// useEffect(() => {
//   let frameId = 0;

//   const updateProgress = () => {
//     cancelAnimationFrame(frameId);

//     frameId = requestAnimationFrame(() => {
//       const section = sectionRef.current;
//       if (!section) return;

//       const rect = section.getBoundingClientRect();
//       const totalDistance = rect.height + window.innerHeight;

//       const progress = Math.min(
//         Math.max(
//           (window.innerHeight - rect.top) / totalDistance,
//           0
//         ),
//         1
//       );

//       const cards =
//         section.querySelectorAll<HTMLElement>("[data-room-reveal]");

//       cards.forEach((card, index) => {
//         const start = 0.08 + index * 0.10;
//         const duration = 0.32;

//         const rawProgress = Math.min(
//           Math.max((progress - start) / duration, 0),
//           1
//         );

//         // Smooth easing
//         const easedProgress =
//           rawProgress * rawProgress * (3 - 2 * rawProgress);

//         const opacity = easedProgress;
//         const translateY = (1 - easedProgress) * 35;

//         card.style.opacity = String(opacity);
//         card.style.transform = `translate3d(0, ${translateY}px, 0)`;
//       });
//     });
//   };

//   updateProgress();

//   window.addEventListener("scroll", updateProgress, { passive: true });
//   window.addEventListener("resize", updateProgress);

//   return () => {
//     cancelAnimationFrame(frameId);
//     window.removeEventListener("scroll", updateProgress);
//     window.removeEventListener("resize", updateProgress);
//   };
// }, [filter]);
//   return (
//     <>
//       <section
//         ref={sectionRef}
//         id="rooms"
//         className="relative overflow-hidden bg-[#DCCBB4]/35 px-6 py-24 md:px-16 md:py-32"
//       >
//         <div className="mx-auto max-w-7xl">

//           {/* Section Heading */}
//           <div className="mb-12 text-center">
//             <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.35em] text-[#667253]">
//               YOUR SPACE AT ORIGO
//             </p>

//             <h2 className="font-serif text-4xl leading-tight text-[#292923] sm:text-5xl md:text-6xl">
//               Find Your
//               <span className="block italic text-[#667253]">
//                 Comfortable Stay
//               </span>
//             </h2>

//             <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#292923]/65 md:text-base">
//               Explore our room options and find a welcoming space
//               that suits your stay.
//             </p>
//           </div>

//           {/* Animated Filters */}
//           <div className="mb-12 flex justify-center">
//             <div
//               ref={filterBarRef}
//               className="relative flex max-w-full items-center overflow-x-auto rounded-full border border-[#667253]/15 bg-[#F4EFE5] p-1.5 shadow-sm"
//             >
//               {/* Sliding Indicator */}
//               <span
//                 className="absolute bottom-1.5 top-1.5 rounded-full bg-[#292923] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
//                 style={{
//                   left: pillStyle.left,
//                   width: pillStyle.width,
//                 }}
//               />

//               {filters.map((option, index) => (
//                 <button
//                   key={option.value}
//                   ref={(element) => {
//                     filterButtonRefs.current[index] = element;
//                   }}
//                   type="button"
//                   onClick={() => setFilter(option.value)}
//                   className={`relative z-10 shrink-0 rounded-full px-5 py-3 text-[10px] font-medium uppercase tracking-wider transition-colors duration-300 sm:px-7 ${
//                     filter === option.value
//                       ? "text-white"
//                       : "text-[#292923]/65 hover:text-[#292923]"
//                   }`}
//                 >
//                   {option.label}
//                 </button>
//               ))}
//             </div>
//           </div>

//          {/* Room Cards */}
// <div className="grid items-stretch gap-7 md:grid-cols-2 lg:grid-cols-3">
//   {filteredRooms.map((room) => {
//     return (
//       <article
//         key={room.id}
//         data-room-reveal
//         className="group flex flex-col overflow-hidden border border-[#667253]/10 bg-[#F4EFE5] transition-shadow duration-500 hover:shadow-[0_22px_45px_rgba(41,41,35,0.10)]"
//         style={{
//           opacity: 0,
//           transform: "translate3d(0, 35px, 0)",
//           willChange: "transform, opacity",
//         }}
//       >
//                   {/* Image */}
//                   <div className="relative h-64 overflow-hidden sm:h-72">
//                     <Image
//                       src={room.image}
//                       alt={room.name}
//                       fill
//                       sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
//                       className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
//                     />

//                     <div className="absolute inset-0 bg-gradient-to-t from-[#292923]/35 via-transparent to-transparent opacity-70" />

//                     <span className="absolute left-5 top-5 bg-[#F4EFE5]/95 px-4 py-2 text-[9px] font-medium uppercase tracking-[0.18em] text-[#667253]">
//                       {room.category}
//                     </span>

//                     <span className="absolute bottom-5 right-5 text-xs text-white">
//                       {room.occupancy}
//                     </span>
//                   </div>

//                   {/* Room Information */}
//                   <div className="flex flex-1 flex-col p-6 md:p-7">
//                     <div className="mb-3 flex items-start justify-between gap-3">
//                       <h3 className="font-serif text-2xl text-[#292923]">
//                         {room.name}
//                       </h3>

//                       <p className="shrink-0 text-sm font-medium text-[#667253]">
//                         {room.price}
//                         <span className="block text-right text-[9px] font-normal text-[#292923]/50">
//                           / night
//                         </span>
//                       </p>
//                     </div>

//                     <p className="mb-7 text-sm leading-7 text-[#292923]/65">
//                       {room.description}
//                     </p>

//                     <div className="mt-auto flex items-center justify-between border-t border-[#667253]/15 pt-5">
//                       <button
//                         type="button"
//                         onClick={() => openDrawer(room)}
//                         className="group/link inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.18em] text-[#667253] transition-colors hover:text-[#292923]"
//                       >
//                         Explore Room

//                         <span className="text-lg transition-transform duration-300 group-hover/link:translate-x-2">
//                           →
//                         </span>
//                       </button>

//                       <span className="text-[10px] text-[#292923]/45">
//                         ORIGO WAYANAD
//                       </span>
//                     </div>
//                   </div>
//                 </article>
//               );
//             })}
//           </div>

//           {/* Sample Data Notice */}
//           <p className="mt-10 text-center text-[10px] tracking-wide text-[#292923]/50">
//             *Room categories, occupancy and prices are sample demo data.
//           </p>
//         </div>
//       </section>

//       {/* Drawer Backdrop */}
//       <div
//         onClick={closeDrawer}
//         aria-hidden="true"
//         className={`fixed inset-0 z-[80] bg-[#292923]/50 backdrop-blur-sm transition-opacity duration-500 ${
//           selectedRoom
//             ? "visible opacity-100"
//             : "invisible opacity-0"
//         }`}
//       />

//       {/* Room Booking Drawer */}
//       <aside
//         role="dialog"
//         aria-modal="true"
//         aria-label="Room enquiry"
//         aria-hidden={!selectedRoom}
//         className={`fixed right-0 top-0 z-[90] flex h-full w-full max-w-lg flex-col overflow-y-auto bg-[#F4EFE5] shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
//           selectedRoom ? "translate-x-0" : "translate-x-full"
//         }`}
//       >
//         {selectedRoom && (
//           <>
//             {/* Drawer Header */}
//             <div className="flex items-center justify-between border-b border-[#667253]/15 px-6 py-5 md:px-9">
//               <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#667253]">
//                 YOUR ORIGO STAY
//               </p>

//               <button
//                 type="button"
//                 onClick={closeDrawer}
//                 aria-label="Close room enquiry"
//                 className="flex h-10 w-10 items-center justify-center rounded-full border border-[#667253]/20 text-xl text-[#292923] transition-colors hover:bg-[#292923] hover:text-white"
//               >
//                 ×
//               </button>
//             </div>

//             {/* Drawer Image */}
//             <div className="relative h-64 shrink-0 md:h-72">
//               <Image
//                 src={selectedRoom.image}
//                 alt={selectedRoom.name}
//                 fill
//                 sizes="(max-width: 512px) 100vw, 512px"
//                 className="object-cover"
//               />
//             </div>

//             {/* Drawer Content */}
//             <div className="flex-1 px-6 py-8 md:px-9">
//               <p className="mb-3 text-[9px] uppercase tracking-[0.3em] text-[#667253]">
//                 {selectedRoom.category} accommodation
//               </p>

//               <h2 className="font-serif text-4xl text-[#292923]">
//                 {selectedRoom.name}
//               </h2>

//               <p className="mt-4 text-sm leading-7 text-[#292923]/65">
//                 {selectedRoom.description}
//               </p>

//               <div className="my-7 flex items-center justify-between border-y border-[#667253]/15 py-5">
//                 <div>
//                   <p className="text-[9px] uppercase tracking-widest text-[#292923]/50">
//                     Occupancy
//                   </p>

//                   <p className="mt-2 text-sm text-[#292923]">
//                     {selectedRoom.occupancy}
//                   </p>
//                 </div>

//                 <div className="text-right">
//                   <p className="text-[9px] uppercase tracking-widest text-[#292923]/50">
//                     Sample rate
//                   </p>

//                   <p className="mt-2 text-lg font-medium text-[#667253]">
//                     {selectedRoom.price}
//                     <span className="text-xs font-normal text-[#292923]/50">
//                       {" "}/ night
//                     </span>
//                   </p>
//                 </div>
//               </div>

//               {/* Enquiry Form */}
//               <h3 className="mb-5 font-serif text-2xl text-[#292923]">
//                 Make an enquiry
//               </h3>

//               <form onSubmit={handleBooking} className="space-y-5">
//                 <div>
//                   <label
//                     htmlFor="guest-name"
//                     className="mb-2 block text-[10px] uppercase tracking-widest text-[#292923]/65"
//                   >
//                     Your name
//                   </label>

//                   <input
//                     id="guest-name"
//                     name="name"
//                     type="text"
//                     placeholder="Enter your name"
//                     required
//                     className="w-full border border-[#667253]/20 bg-white/60 px-4 py-3 text-sm outline-none transition-colors focus:border-[#667253]"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="guest-email"
//                     className="mb-2 block text-[10px] uppercase tracking-widest text-[#292923]/65"
//                   >
//                     Email address
//                   </label>

//                   <input
//                     id="guest-email"
//                     name="email"
//                     type="email"
//                     placeholder="Enter your email"
//                     required
//                     className="w-full border border-[#667253]/20 bg-white/60 px-4 py-3 text-sm outline-none transition-colors focus:border-[#667253]"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="guest-phone"
//                     className="mb-2 block text-[10px] uppercase tracking-widest text-[#292923]/65"
//                   >
//                     Phone number
//                   </label>

//                   <input
//                     id="guest-phone"
//                     name="phone"
//                     type="tel"
//                     placeholder="Enter your phone number"
//                     required
//                     className="w-full border border-[#667253]/20 bg-white/60 px-4 py-3 text-sm outline-none transition-colors focus:border-[#667253]"
//                   />
//                 </div>

//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label
//                       htmlFor="check-in"
//                       className="mb-2 block text-[10px] uppercase tracking-widest text-[#292923]/65"
//                     >
//                       Check-in
//                     </label>

//                     <input
//                       id="check-in"
//                       name="checkIn"
//                       type="date"
//                       required
//                       className="w-full min-w-0 border border-[#667253]/20 bg-white/60 px-3 py-3 text-xs outline-none focus:border-[#667253]"
//                     />
//                   </div>

//                   <div>
//                     <label
//                       htmlFor="check-out"
//                       className="mb-2 block text-[10px] uppercase tracking-widest text-[#292923]/65"
//                     >
//                       Check-out
//                     </label>

//                     <input
//                       id="check-out"
//                       name="checkOut"
//                       type="date"
//                       required
//                       className="w-full min-w-0 border border-[#667253]/20 bg-white/60 px-3 py-3 text-xs outline-none focus:border-[#667253]"
//                     />
//                   </div>
//                 </div>

//                 <button
//                   type="submit"
//                   className="w-full bg-[#667253] px-6 py-4 text-[10px] font-medium uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-[#292923]"
//                 >
//                   Send Enquiry
//                 </button>

//                 {feedback && (
//                   <p
//                     role="status"
//                     className="border border-[#667253]/20 bg-[#667253]/10 p-4 text-sm leading-6 text-[#667253]"
//                   >
//                     {feedback}
//                   </p>
//                 )}
//               </form>

//               <p className="mt-6 text-center text-[10px] leading-5 text-[#292923]/45">
//                 This is a demo enquiry form. It does not send
//                 information to a hotel email or booking system yet.
//               </p>
//             </div>
//           </>
//         )}
//       </aside>
//     </>
//   );
// }








// "use client";

// import Image from "next/image";
// import { useLayoutEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// const rooms = [
//   {
//     number: "01",
//     name: "Deluxe Room",
//     description:
//       "A comfortable space designed for a relaxing and refreshing stay.",
//     image: "/images/rooms/deluxe-room.jpg",
//   },
//   {
//     number: "02",
//     name: "Premium Room",
//     description:
//       "Enjoy a little more space and comfort during your stay.",
//     image: "/images/rooms/premium-room.jpg",
//   },
//   {
//     number: "03",
//     name: "Luxury Suite",
//     description:
//       "A thoughtfully designed space for a memorable stay.",
//     image: "/images/rooms/luxury-suite.jpg",
//   },
// ];

// export default function Rooms() {
//   const sectionRef = useRef<HTMLElement>(null);

//   useLayoutEffect(() => {
//     gsap.registerPlugin(ScrollTrigger);

//     const ctx = gsap.context(() => {
//       const panels = gsap.utils.toArray<HTMLElement>(".room-panel");

//       const visuals = panels.map((panel) =>
//         panel.querySelector(".room-visual")
//       );

//       const contents = panels.map((panel) =>
//         panel.querySelector(".room-content")
//       );

// panels.forEach((panel, index) => {
//   gsap.set(panel, {
//     zIndex: index === 0 ? 1 : 0,
//   });

//   if (index === 0) {
//     gsap.set(visuals[index], {
//       clipPath: "circle(0% at 50% 50%)",
//     });
//   } else {
//     gsap.set(visuals[index], {
//       clipPath: "circle(0% at 50% 50%)",
//     });

//     gsap.set(contents[index], {
//       autoAlpha: 0,
//       y: 25,
//     });
//   }
// });

//       const timeline = gsap.timeline({
//         scrollTrigger: {
//           trigger: sectionRef.current,
//           start: "top top",
//           end: `+=${(panels.length - 1) * 130}%`,
//           pin: true,
//           scrub: 1,
//           anticipatePin: 1,
//           invalidateOnRefresh: true,
//         },
//       });
// // Reveal the first room when the section enters.
// timeline.to(visuals[0], {
//   clipPath: "circle(150% at 50% 50%)",
//   duration: 1.2,
//   ease: "power2.inOut",
// });
//       panels.forEach((panel, index) => {
//         if (index === 0) return;

//         // Hide previous room information.
//         timeline.to(contents[index - 1], {
//           autoAlpha: 0,
//           y: -20,
//           duration: 0.25,
//         });

//         // Place the next room above the previous one.
//         timeline.set(panel, {
//           zIndex: index + 1,
//         });

//         // Expand the circular image reveal.
//         timeline.to(
//           visuals[index],
//           {
//             clipPath: "circle(150% at 50% 50%)",
//             duration: 1.2,
//             ease: "power2.inOut",
//           },
//           "<"
//         );

//         // Show the room information after the reveal.
//         timeline.to(
//           contents[index],
//           {
//             autoAlpha: 1,
//             y: 0,
//             duration: 0.35,
//             ease: "power2.out",
//           },
//           "-=0.1"
//         );
//       });
//     }, sectionRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section
//       ref={sectionRef}
//       className="relative h-screen overflow-hidden bg-[#292923] text-[#F4EFE5]"
//     >
//       {rooms.map((room, index) => (
//         <div
//           key={room.number}
//           className="room-panel absolute inset-0 overflow-hidden"
//         >
//           {/* Image reveal layer */}
//           <div className="room-visual absolute inset-0">
//             <Image
//               src={room.image}
//               alt={room.name}
//               fill
//               priority={index === 0}
//               sizes="100vw"
//               className="object-cover"
//             />

//             <div className="absolute inset-0 bg-black/40" />
//           </div>

//           {/* Room information */}
//           <div className="room-content absolute bottom-16 left-7 right-7 z-10 md:bottom-24 md:left-20">
//             <p className="mb-5 text-xs tracking-[0.35em] text-[#DCCBB4]">
//               ORIGO ROOMS / {room.number}
//             </p>

//             <h2 className="mb-5 font-serif text-5xl md:text-7xl lg:text-8xl">
//               {room.name}
//             </h2>

//             <p className="max-w-md text-sm leading-7 text-white/85 md:text-base">
//               {room.description}
//             </p>

//             <a
//               href="/rooms"
//               className="mt-8 inline-block border-b border-[#F4EFE5] pb-2 text-xs tracking-[0.2em] transition-all hover:pb-3"
//             >
//               EXPLORE THIS ROOM ↗
//             </a>
//           </div>

//           {/* Room number */}
//           <div className="absolute right-8 top-24 z-10 font-serif text-5xl text-white/70 md:right-16 md:top-28 md:text-7xl">
//             {room.number}
//           </div>
//         </div>
//       ))}
//     </section>
//   );
// }








// "use client";

// import Image from "next/image";
// import { useLayoutEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// const rooms = [
//   {
//     number: "01",
//     name: "Deluxe Room",
//     description:
//       "A comfortable space designed for a relaxing and refreshing stay.",
//     image: "/images/rooms/deluxe-room.jpg",
//   },
//   {
//     number: "02",
//     name: "Premium Room",
//     description: "Enjoy a little more space and comfort during your stay.",
//     image: "/images/rooms/premium-room.jpg",
//   },
//   {
//     number: "03",
//     name: "Luxury Suite",
//     description: "A thoughtfully designed space for a memorable stay.",
//     image: "/images/rooms/luxury-suite.jpg",
//   },
// ];

// export default function Rooms() {
//   const sectionRef = useRef<HTMLElement>(null);

//   useLayoutEffect(() => {
//     const section = sectionRef.current;
//     if (!section) return;

//     const ctx = gsap.context(() => {
//       const panels = gsap.utils.toArray<HTMLElement>(".room-panel");
//       const visuals = panels.map((panel) => panel.querySelector(".room-visual"));
//       const contents = panels.map((panel) =>
//         panel.querySelector(".room-content")
//       );

//       panels.forEach((panel, index) => {
//         gsap.set(panel, { zIndex: index === 0 ? 1 : 0 });
//         gsap.set(visuals[index], { clipPath: "circle(0% at 50% 50%)" });

//         if (index > 0) {
//           gsap.set(contents[index], { autoAlpha: 0, y: 25 });
//         }
//       });

//       const timeline = gsap.timeline({
//         scrollTrigger: {
//           id: "rooms-pin",
//           trigger: section,
//           start: "top top",
//           end: () => `+=${window.innerHeight * (panels.length - 1) * 1.2}`,
//           pin: true,
//           pinSpacing: true,
//           scrub: 1,
//           anticipatePin: 1,
//           invalidateOnRefresh: true,
//         },
//       });

//       timeline.to(visuals[0], {
//         clipPath: "circle(150% at 50% 50%)",
//         duration: 1.2,
//         ease: "power2.inOut",
//       });

//       panels.forEach((panel, index) => {
//         if (index === 0) return;

//         timeline.to(contents[index - 1], {
//           autoAlpha: 0,
//           y: -20,
//           duration: 0.25,
//         });

//         timeline.set(panel, { zIndex: index + 1 });

//         timeline.to(
//           visuals[index],
//           {
//             clipPath: "circle(150% at 50% 50%)",
//             duration: 1.2,
//             ease: "power2.inOut",
//           },
//           "<"
//         );

//         timeline.to(
//           contents[index],
//           {
//             autoAlpha: 1,
//             y: 0,
//             duration: 0.35,
//             ease: "power2.out",
//           },
//           "-=0.1"
//         );
//       });
//     }, sectionRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section
//       ref={sectionRef}
//       className="relative h-screen overflow-hidden bg-[#292923] text-[#F4EFE5]"
//     >
//       {rooms.map((room, index) => (
//         <div
//           key={room.number}
//           className="room-panel absolute inset-0 overflow-hidden"
//         >
//           <div className="room-visual absolute inset-0">
//             <Image
//               src={room.image}
//               alt={room.name}
//               fill
//               priority={index === 0}
//               sizes="100vw"
//               className="object-cover"
//             />
//             <div className="absolute inset-0 bg-black/40" />
//           </div>

//           <div className="room-content absolute bottom-16 left-7 right-7 z-10 md:bottom-24 md:left-20">
//             <p className="mb-5 text-xs tracking-[0.35em] text-[#DCCBB4]">
//               ORIGO ROOMS / {room.number}
//             </p>
//             <h2 className="mb-5 font-serif text-5xl md:text-7xl lg:text-8xl">
//               {room.name}
//             </h2>
//             <p className="max-w-md text-sm leading-7 text-white/85 md:text-base">
//               {room.description}
//             </p>
//             <a
//               href="/rooms"
//               className="mt-8 inline-block border-b border-[#F4EFE5] pb-2 text-xs tracking-[0.2em] transition-all hover:pb-3"
//             >
//               EXPLORE THIS ROOM ↗
//             </a>
//           </div>

//           <div className="absolute right-8 top-24 z-10 font-serif text-5xl text-white/70 md:right-16 md:top-28 md:text-7xl">
//             {room.number}
//           </div>
//         </div>
//       ))}
//     </section>
//   );
// }



"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const rooms = [
  {
    number: "01",
    name: "Deluxe Room",
    description:
      "A comfortable space designed for a relaxing and refreshing stay.",
    image: "/images/rooms/deluxe-room.jpg",
  },
  {
    number: "02",
    name: "Premium Room",
    description: "Enjoy a little more space and comfort during your stay.",
    image: "/images/rooms/premium-room.jpg",
  },
  {
    number: "03",
    name: "Luxury Suite",
    description: "A thoughtfully designed space for a memorable stay.",
    image: "/images/rooms/luxury-suite.jpg",
  },
];

export default function Rooms() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>(".room-panel");
      const portals = panels.map((panel) =>
        panel.querySelector<HTMLElement>(".room-portal")
      );
      const images = panels.map((panel) =>
        panel.querySelector<HTMLElement>(".room-img")
      );
      const contents = panels.map((panel) =>
        panel.querySelector<HTMLElement>(".room-content")
      );

      if (prefersReducedMotion) {
        panels.forEach((panel, index) => {
          gsap.set(panel, { zIndex: index === 0 ? 1 : 0 });
          gsap.set(portals[index], {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            autoAlpha: index === 0 ? 1 : 0,
          });
          gsap.set(contents[index], { autoAlpha: index === 0 ? 1 : 0, y: 0 });
        });
        return;
      }

      // Start each room framed like an architectural window/archway opening
      panels.forEach((panel, index) => {
        gsap.set(panel, { zIndex: index === 0 ? 1 : 0 });
        gsap.set(portals[index], {
          clipPath: "inset(18% 28% 18% 28% round 180px)",
          autoAlpha: index === 0 ? 1 : 0.85,
        });
        gsap.set(images[index], { scale: 1.08 });
        gsap.set(contents[index], { autoAlpha: 0, y: 28 });
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          id: "rooms-portal-pin",
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * (panels.length - 1) * 1.35}`,
          pin: true,
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Step into Room 01 on entry
      timeline
        .to(portals[0], {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          autoAlpha: 1,
          duration: 1.1,
          ease: "power3.inOut",
        })
        .to(
          images[0],
          {
            scale: 1,
            duration: 1.1,
            ease: "power2.out",
          },
          "<"
        )
        .to(
          contents[0],
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
            ease: "power2.out",
          },
          "-=0.45"
        );

      // Portal zoom-through into subsequent rooms
      panels.forEach((panel, index) => {
        if (index === 0) return;

        // Subtle depth push on the previous room as you step past it
        timeline.to(contents[index - 1], {
          autoAlpha: 0,
          y: -24,
          duration: 0.3,
          ease: "power2.in",
        });

        timeline.to(
          portals[index - 1],
          {
            scale: 1.12,
            duration: 0.9,
            ease: "power2.in",
          },
          "<"
        );

        timeline.set(panel, { zIndex: index + 1 });

        timeline.fromTo(
          portals[index],
          {
            clipPath: "inset(22% 30% 22% 30% round 220px)",
            scale: 0.92,
            autoAlpha: 0.9,
          },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            scale: 1,
            autoAlpha: 1,
            duration: 1.25,
            ease: "power3.inOut",
          },
          "-=0.65"
        );

        timeline.to(
          images[index],
          {
            scale: 1,
            duration: 1.25,
            ease: "power2.out",
          },
          "<"
        );

        timeline.to(
          contents[index],
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
            ease: "power2.out",
          },
          "-=0.45"
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
    id="rooms"
      ref={sectionRef}
      className="relative h-screen overflow-hidden bg-[#1D1D19] text-[#F4EFE5]"
    >
      {rooms.map((room, index) => (
        <div
          key={room.number}
          className="room-panel absolute inset-0 overflow-hidden"
        >
          {/* Architectural window/archway portal */}
          <div className="room-portal relative h-full w-full overflow-hidden will-change-[clip-path,transform]">
            <div className="room-img relative h-full w-full will-change-transform">
              <Image
                src={room.image}
                alt={room.name}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover"
              />
            </div>

            {/* Subtle frame border visible while opening */}
            <div className="pointer-events-none absolute inset-0 border border-[#DCCBB4]/30" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-black/20" />
          </div>

          {/* Room copy */}
          <div className="room-content absolute bottom-16 left-7 right-7 z-10 md:bottom-24 md:left-20">
            <p className="mb-5 text-xs tracking-[0.35em] text-[#DCCBB4]">
              ORIGO ROOMS / {room.number}
            </p>
            <h2 className="mb-5 font-serif text-5xl md:text-7xl lg:text-8xl">
              {room.name}
            </h2>
            <p className="max-w-md text-sm leading-7 text-white/85 md:text-base">
              {room.description}
            </p>
            <a
              href="/rooms"
              className="mt-8 inline-block border-b border-[#F4EFE5] pb-2 text-xs tracking-[0.2em] transition-all hover:pb-3"
            >
              EXPLORE THIS ROOM ↗
            </a>
          </div>

          {/* Room index */}
          {/* <div className="pointer-events-none absolute right-8 top-24 z-10 font-serif text-5xl text-white/70 md:right-16 md:top-28 md:text-7xl">
            {room.number}
          </div> */}
        </div>
      ))}
    </section>
  );
}