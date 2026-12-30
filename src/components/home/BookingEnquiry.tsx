// import Image from "next/image";

// export default function BookingEnquiry() {
//   return (
//     <section
//       id="booking"
//       className="relative overflow-hidden px-6 py-20 md:px-16"
//     >
//       {/* Background Image */}
//       <Image
//         src="/images/hero/enquiry-background.jpg"
//         alt="Origo Wayanad surroundings"
//         fill
//         sizes="100vw"
//         className="object-cover"
//       />

//       {/* Olive-toned Overlay */}
//       <div className="absolute inset-0 bg-[#292923]/65" />

//       {/* Main Content */}
//       <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[1fr_1.1fr]">

//         {/* Left Content */}
//         <div className="max-w-lg text-[#F4EFE5]">

//           <p className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-[#DCCBB4]">
//             Your Stay Begins Here
//           </p>

//           <h2 className="mb-7 text-4xl leading-tight md:text-6xl">
//             A Little Closer to Your Next Escape.
//           </h2>

//           <p className="max-w-md text-sm leading-8 text-[#F4EFE5]/80 md:text-base">
//             Whether you are planning a peaceful getaway or
//             a memorable holiday, we would love to hear from you.
//             Tell us about your plans and let us help you
//             make your stay special.
//           </p>

//           <div className="mt-10 flex items-center gap-4">
//             <p className="text-sm italic text-[#DCCBB4]">
//               Let's plan something memorable.
//             </p>
//           </div>

//         </div>

//         {/* Right Enquiry Panel */}
//         <div className="relative">

         

//           <form className="relative bg-[#F4EFE5]/95 p-6 shadow-2xl backdrop-blur-sm md:p-9">

//             <div className="mb-7">
//               <p className="mb-2 text-xs uppercase tracking-[0.25em] text-[#667253]">
//                 Enquiry
//               </p>

//               <h3 className="text-3xl text-[#292923]">
//                 Tell Us Your Plans
//               </h3>

//               <p className="mt-2 text-sm text-[#292923]/60">
//                 We'd be delighted to assist you.
//               </p>
//             </div>

//             {/* Form Fields */}
//             <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">

//               <div>
//                 <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
//                   Full Name
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Your name"
//                   className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
//                 />
//               </div>

//               <div>
//                 <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
//                   Phone Number
//                 </label>
//                 <input
//                   type="tel"
//                   placeholder="Your phone number"
//                   className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
//                 />
//               </div>

//               <div>
//                 <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
//                   Email Address
//                 </label>
//                 <input
//                   type="email"
//                   placeholder="Your email"
//                   className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
//                 />
//               </div>

//               <div>
//                 <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
//                   Guests
//                 </label>
//                 <input
//                   type="number"
//                   min="1"
//                   placeholder="Number of guests"
//                   className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
//                 />
//               </div>

//               <div>
//                 <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
//                   Check-in
//                 </label>
//                 <input
//                   type="date"
//                   className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none focus:border-[#667253]"
//                 />
//               </div>

//               <div>
//                 <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
//                   Check-out
//                 </label>
//                 <input
//                   type="date"
//                   className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none focus:border-[#667253]"
//                 />
//               </div>

//             </div>

//             {/* Message */}
//             <div className="mt-5">
//               <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
//                 Your Message (Optional)
//               </label>

//               <textarea
//                 rows={2}
//                 placeholder="Any special requests?"
//                 className="w-full resize-none border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
//               />
//             </div>

//             {/* Submit */}
//             <button
//               type="button"
//               className="mx-auto mt-7 flex w-50 items-center justify-between bg-[#667253] px-6 py-4 text-xs uppercase tracking-[0.2em] text-[#F4EFE5] transition-colors hover:bg-[#292923]"
//             >
//               Submit Enquiry
//               <span>→</span>
//             </button>

//           </form>



//         </div>
//       </div>
//     </section>
//   );
// }


// "use client";

// import Image from "next/image";
// import { useEffect, useRef, useState } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// export default function BookingEnquiry() {
//   const sectionRef = useRef<HTMLElement>(null);
//   const inviteRef = useRef<HTMLDivElement>(null);
//   const sealRef = useRef<HTMLDivElement>(null);
//   const formInnerRef = useRef<HTMLFormElement>(null);
//   const [submitted, setSubmitted] = useState(false);

// useEffect(() => {
//     const section = sectionRef.current;
//     const invite = inviteRef.current;
//     const seal = sealRef.current;
//     const formInner = formInnerRef.current;
//     if (!section || !invite || !seal || !formInner) return;

//     const ctx = gsap.context(() => {
//       const mm = gsap.matchMedia();

//       // Desktop: Pin + scrub so the 3D flip and seal reveal have breathing room
//       mm.add("(min-width: 768px)", () => {
//         const tl = gsap.timeline({
//           scrollTrigger: {
//             trigger: section,
//             start: "top 16%",
//             end: "+=750",
//             scrub: 1.2,
//             pin: true,
//             anticipatePin: 1,
//           },
//         });

//         tl.fromTo(
//           invite,
//           {
//             rotateX: 26,
//             rotateY: -20,
//             rotateZ: -2,
//             scale: 0.82,
//             y: 45,
//             transformOrigin: "center center",
//           },
//           {
//             rotateX: 0,
//             rotateY: 0,
//             rotateZ: 0,
//             scale: 1,
//             y: 0,
//             duration: 1.1,
//             ease: "power2.out",
//           }
//         )
//           .to({}, { duration: 0.25 })
//           .fromTo(
//             seal,
//             { opacity: 1, scale: 1 },
//             { opacity: 0, scale: 1.2, duration: 0.45, ease: "power2.in" }
//           )
//           .fromTo(
//             formInner,
//             { opacity: 0, y: 20 },
//             { opacity: 1, y: 0, duration: 0.65, ease: "power2.out" },
//             "<0.15"
//           );
//       });

//       // Mobile / smaller screens: Non-pinned scrub so layout stays compact
//       mm.add("(max-width: 767px)", () => {
//         const tl = gsap.timeline({
//           scrollTrigger: {
//             trigger: section,
//             start: "top 82%",
//             end: "bottom 45%",
//             scrub: 1,
//           },
//         });

//         tl.fromTo(
//           invite,
//           {
//             rotateX: 18,
//             rotateY: -12,
//             scale: 0.9,
//             y: 35,
//             transformOrigin: "center center",
//           },
//           {
//             rotateX: 0,
//             rotateY: 0,
//             scale: 1,
//             y: 0,
//             duration: 1,
//             ease: "power2.out",
//           }
//         )
//           .fromTo(
//             seal,
//             { opacity: 1, scale: 1 },
//             { opacity: 0, scale: 1.15, duration: 0.4, ease: "power2.in" },
//             "<0.3"
//           )
//           .fromTo(
//             formInner,
//             { opacity: 0, y: 16 },
//             { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" },
//             "<0.15"
//           );
//       });
//     }, sectionRef);

//     return () => ctx.revert();
//   }, []);
//   return (
//     <section
//       ref={sectionRef}
//       id="booking"
//       className="relative overflow-x-clip px-6 py-28 md:px-16"
//     >
//       <Image
//         src="/images/hero/enquiry-background.jpg"
//         alt="Origo Wayanad surroundings"
//         fill
//         sizes="100vw"
//         className="object-cover"
//       />

//       <div className="pointer-events-none absolute inset-0 bg-[#292923]/70" />

//       <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[0.9fr_1.2fr]">
//         <div className="max-w-lg text-[#F4EFE5]">
//           <p className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-[#DCCBB4]">
//             Your Stay Begins Here
//           </p>

//           <h2 className="mb-7 text-4xl leading-tight md:text-6xl">
//             A Little Closer to Your Next Escape.
//           </h2>

//           <p className="max-w-md text-sm leading-8 text-[#F4EFE5]/80 md:text-base">
//             Whether you are planning a peaceful getaway or a memorable holiday,
//             we would love to hear from you. Tell us about your plans and let us
//             help you make your stay special.
//           </p>

//           <div className="mt-10 flex items-center gap-4">
//             <p className="text-sm italic text-[#DCCBB4]">
//               Let&apos;s plan something memorable.
//             </p>
//           </div>
//         </div>

//         <div className="relative" style={{ perspective: "1500px" }}>
//           <div
//             ref={inviteRef}
//             style={{ transformStyle: "preserve-3d" }}
//             className="relative border border-[#DCCBB4]/50 bg-[#F4EFE5]/[0.96] p-6 shadow-[0_40px_110px_rgba(0,0,0,0.6)] backdrop-blur-md md:p-9"
//           >
//             <div
//               ref={sealRef}
//               className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#23231D]/[0.92] text-[#F4EFE5]"
//             >
//               <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#DCCBB4]/60 bg-[#667253]/25 shadow-inner">
//                 <span className="font-serif text-lg tracking-[0.22em] text-[#F4EFE5]">
//                   ORIGO
//                 </span>
//               </div>
//               {/* <p className="mt-4 text-[11px] uppercase tracking-[0.32em] text-[#DCCBB4]">
//                 Scroll to Open Invitation
//               </p> */}
//             </div>

//             <form
//               ref={formInnerRef}
//               onSubmit={(e) => {
//                 e.preventDefault();
//                 setSubmitted(true);
//               }}
//               className="relative z-10"
//             >
//               <div className="mb-7 flex items-baseline justify-between border-b border-[#DCCBB4] pb-4">
//                 <div>
//                   <p className="mb-1 text-xs uppercase tracking-[0.25em] text-[#667253]">
//                     Enquiry
//                   </p>
//                   <h3 className="text-3xl text-[#292923]">Tell Us Your Plans</h3>
//                 </div>
//                 <span className="font-mono text-[11px] tracking-widest text-[#292923]/45">
//                   WAYANAD
//                 </span>
//               </div>

//               <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
//                 <div>
//                   <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
//                     Full Name
//                   </label>
//                   <input
//                     type="text"
//                     placeholder="Your name"
//                     className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
//                   />
//                 </div>

//                 <div>
//                   <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
//                     Phone Number
//                   </label>
//                   <input
//                     type="tel"
//                     placeholder="Your phone number"
//                     className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
//                   />
//                 </div>

//                 <div>
//                   <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
//                     Email Address
//                   </label>
//                   <input
//                     type="email"
//                     placeholder="Your email"
//                     className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
//                   />
//                 </div>

//                 <div>
//                   <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
//                     Guests
//                   </label>
//                   <input
//                     type="number"
//                     min="1"
//                     placeholder="Number of guests"
//                     className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
//                   />
//                 </div>

//                 <div>
//                   <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
//                     Check-in
//                   </label>
//                   <input
//                     type="date"
//                     className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none focus:border-[#667253]"
//                   />
//                 </div>

//                 <div>
//                   <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
//                     Check-out
//                   </label>
//                   <input
//                     type="date"
//                     className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none focus:border-[#667253]"
//                   />
//                 </div>
//               </div>

//               <div className="mt-5">
//                 <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
//                   Your Message (Optional)
//                 </label>
//                 <textarea
//                   rows={2}
//                   placeholder="Any special requests?"
//                   className="w-full resize-none border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
//                 />
//               </div>

//               <button
//                 type="submit"
//                 className="group mx-auto mt-7 flex w-56 items-center justify-between bg-[#667253] px-6 py-4 text-xs uppercase tracking-[0.2em] text-[#F4EFE5] transition-colors hover:bg-[#292923]"
//               >
//                 <span>{submitted ? "Enquiry Noted" : "Submit Enquiry"}</span>
//                 <span className="transition-transform duration-300 group-hover:translate-x-1.5">
//                   {submitted ? "✓" : "→"}
//                 </span>
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }





"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Step = 1 | 2 | 3 | 4;

interface RoomOption {
  id: string;
  name: string;
  tag: string;
  summary: string;
  capacity: string;
}

const ROOM_OPTIONS: RoomOption[] = [
  {
    id: "deluxe",
    name: "Deluxe Room",
    tag: "01 · WARM & COMFORTABLE",
    summary: "Ideal for couples and solo travellers seeking a calm stay.",
    capacity: "Up to 2 Adults",
  },
  {
    id: "premium",
    name: "Premium Room",
    tag: "02 · SPACIOUS & INVITING",
    summary: "Extra room to unwind after exploring Wayanad's trails.",
    capacity: "Up to 3 Guests",
  },
  {
    id: "suite",
    name: "Luxury Suite",
    tag: "03 · FAMILIES & GROUPS",
    summary: "Generous layout designed for longer, unhurried holidays.",
    capacity: "Up to 4+ Guests",
  },
];

const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseIsoDate(value: string): Date | null {
  if (!value) return null;
  const [y, m, d] = value.split("-").map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d);
}

function formatShortDate(iso: string): string {
  const dt = parseIsoDate(iso);
  if (!dt) return "Select date";
  return dt.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function buildMonthCells(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: Array<{ iso: string; day: number } | null> = [];

  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    const dt = new Date(year, month, d);
    cells.push({ iso: toIsoDate(dt), day: d });
  }
  return cells;
}

export default function BookingEnquiry() {
  const sectionRef = useRef<HTMLElement>(null);
  const inviteRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
  const cardBodyRef = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState<Step>(1);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(1);
  const [childrenCount, setChildrenCount] = useState(0);
  const [selectedRoomId, setSelectedRoomId] = useState<string>("deluxe");
  const [availabilityChecked, setAvailabilityChecked] = useState(false);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [todayIso, setTodayIso] = useState("");
  const [baseMonth, setBaseMonth] = useState<{ year: number; month: number }>({
    year: 2026,
    month: 11,
  });

  useEffect(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    setTodayIso(toIsoDate(today));
    setBaseMonth({ year: today.getFullYear(), month: today.getMonth() });
  }, []);

  const secondMonth = useMemo(() => {
    const next = new Date(baseMonth.year, baseMonth.month + 1, 1);
    return { year: next.getFullYear(), month: next.getMonth() };
  }, [baseMonth]);

  const nights = useMemo(() => {
    const start = parseIsoDate(checkIn);
    const end = parseIsoDate(checkOut);
    if (!start || !end || end <= start) return 0;
    return Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  }, [checkIn, checkOut]);

  const selectedRoom =
    ROOM_OPTIONS.find((r) => r.id === selectedRoomId) ?? ROOM_OPTIONS[0];

  const handleResetGuests = () => {
    setAdults(1);
    setChildrenCount(0);
  };

  const handleResetAll = () => {
    setStep(1);
    setCheckIn("");
    setCheckOut("");
    setAdults(1);
    setChildrenCount(0);
    setSelectedRoomId("deluxe");
    setAvailabilityChecked(false);
    setFullName("");
    setPhone("");
    setEmail("");
    setMessage("");
    setErrorMsg("");

    const now = new Date();
    setBaseMonth({ year: now.getFullYear(), month: now.getMonth() });
  };

  const handleDayClick = (iso: string) => {
    if (todayIso && iso < todayIso) return;
    setErrorMsg("");
    setAvailabilityChecked(false);

    if (!checkIn || (checkIn && checkOut)) {
      setCheckIn(iso);
      setCheckOut("");
      return;
    }

    if (iso <= checkIn) {
      setCheckIn(iso);
      setCheckOut("");
    } else {
      setCheckOut(iso);
    }
  };

  const shiftMonth = (delta: number) => {
    setBaseMonth((prev) => {
      const next = new Date(prev.year, prev.month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  };

  const handleCheckAvailability = () => {
    if (!checkIn || !checkOut || nights <= 0) {
      setErrorMsg("Please select both a check-in and check-out date.");
      return;
    }
    setErrorMsg("");
    setAvailabilityChecked(true);
    setStep(2);
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) {
      setErrorMsg("Please enter your name and phone number.");
      return;
    }
    setErrorMsg("");
    setStep(4);
  };

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const invite = inviteRef.current;
    const seal = sealRef.current;
    const cardBody = cardBodyRef.current;
    if (!section || !invite || !seal || !cardBody) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop: 3D pinned invitation flip + wax seal reveal
      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 16%",
            end: "+=780",
            scrub: 1.2,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          invite,
          {
            rotateX: 26,
            rotateY: -20,
            rotateZ: -2,
            scale: 0.82,
            y: 45,
            transformOrigin: "center center",
          },
          {
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            scale: 1,
            y: 0,
            duration: 1.1,
            ease: "power2.out",
          }
        )
          .to({}, { duration: 0.25 })
          .fromTo(
            seal,
            { autoAlpha: 1, scale: 1 },
            { autoAlpha: 0, scale: 1.2, duration: 0.45, ease: "power2.in" }
          )
          .fromTo(
            cardBody,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.65, ease: "power2.out" },
            "<0.15"
          );
      });

      // Mobile: Transition enabled, but no 3D tilt/scrub lock over the form
      mm.add("(max-width: 767px)", () => {
        gsap.set(invite, {
          rotateX: 0,
          rotateY: 0,
          rotateZ: 0,
          y: 28,
          scale: 0.97,
          opacity: 0.85,
          clearProps: "transform",
        });
        gsap.set(seal, { autoAlpha: 1, scale: 1 });
        gsap.set(cardBody, { opacity: 0.25, y: 12 });

        const mobileTl = gsap.timeline({
          paused: true,
        });

        mobileTl
          .to(invite, {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.55,
            ease: "power2.out",
          })
          .to(
            seal,
            {
              autoAlpha: 0,
              scale: 1.15,
              duration: 0.45,
              ease: "power2.inOut",
            },
            "-=0.15"
          )
          .to(
            cardBody,
            {
              opacity: 1,
              y: 0,
              duration: 0.45,
              ease: "power2.out",
            },
            "<"
          );

        ScrollTrigger.create({
          trigger: section,
          start: "top 55%",
          onEnter: () => mobileTl.play(),
          onEnterBack: () => mobileTl.play(),
          onLeaveBack: () => mobileTl.reverse(),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const renderMonthGrid = (year: number, month: number) => {
    const label = new Date(year, month, 1).toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
    const cells = buildMonthCells(year, month);

    return (
      <div className="min-w-0">
        <p className="mb-3 text-center font-serif text-sm text-[#292923]">
          {label}
        </p>
        <div className="mb-1.5 grid grid-cols-7 text-center text-[10px] tracking-[0.16em] text-[#667253]">
          {WEEKDAYS.map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-y-1 text-center text-xs">
          {cells.map((cell, idx) => {
            if (!cell) return <span key={`empty-${idx}`} className="h-8" />;

            const isPast = Boolean(todayIso && cell.iso < todayIso);
            const isStart = cell.iso === checkIn;
            const isEnd = cell.iso === checkOut;
            const isInRange =
              Boolean(checkIn && checkOut) &&
              cell.iso > checkIn &&
              cell.iso < checkOut;

            return (
              <button
                key={cell.iso}
                type="button"
                disabled={isPast}
                onClick={() => handleDayClick(cell.iso)}
                className={`h-8 rounded-sm transition-colors ${
                  isPast
                    ? "cursor-not-allowed text-[#292923]/25"
                    : isStart || isEnd
                      ? "bg-[#667253] font-medium text-[#F4EFE5]"
                      : isInRange
                        ? "bg-[#DCCBB4]/75 text-[#292923]"
                        : "text-[#292923]/85 hover:bg-[#DCCBB4]/40"
                }`}
              >
                {cell.day}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const steps: Array<{ num: Step; label: string }> = [
    { num: 1, label: "1. Check Availability" },
    { num: 2, label: "2. Select Room" },
    { num: 3, label: "3. Your Details" },
    { num: 4, label: "4. Confirmation" },
  ];

  return (
    <section
      ref={sectionRef}
      id="booking"
      className="relative overflow-x-clip px-6 py-28 md:px-16"
    >
      <Image
        src="/images/hero/enquiry-background.jpg"
        alt="Origo Wayanad surroundings"
        fill
        sizes="100vw"
        className="object-cover"
      />

      <div className="pointer-events-none absolute inset-0 bg-[#292923]/70" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[0.82fr_1.38fr]">
        <div className="max-w-lg text-[#F4EFE5]">
          <p className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-[#DCCBB4]">
            Your Stay Begins Here
          </p>

          <h2 className="mb-7 text-4xl leading-tight md:text-6xl">
            A Little Closer to Your Next Escape.
          </h2>

          <p className="max-w-md text-sm leading-8 text-[#F4EFE5]/80 md:text-base">
            Whether you are planning a peaceful getaway or a memorable holiday,
            we would love to hear from you. Pick your dates, choose a room, and
            send your enquiry.
          </p>

          <div className="mt-10 flex items-center gap-4">
            <p className="text-sm italic text-[#DCCBB4]">
              Let&apos;s plan something memorable.
            </p>
          </div>
        </div>

        <div className="relative" style={{ perspective: "1500px" }}>
          <div
            ref={inviteRef}
            style={{ transformStyle: "preserve-3d" }}
            className="relative border border-[#DCCBB4]/50 bg-[#F4EFE5]/[0.97] p-4 shadow-[0_40px_110px_rgba(0,0,0,0.6)] backdrop-blur-md sm:p-6 md:p-8"
          >
            {/* Wax Seal Overlay */}
            <div
              ref={sealRef}
              className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#23231D]/95 text-[#F4EFE5]"
            >
              <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#DCCBB4]/60 bg-[#667253]/25 shadow-inner">
                <span className="font-serif text-lg tracking-[0.22em] text-[#F4EFE5]">
                  ORIGO
                </span>
              </div>
            </div>

            <div ref={cardBodyRef} className="relative z-10">
              {/* Header */}
              <div className="mb-5 flex items-baseline justify-between border-b border-[#DCCBB4] pb-3.5">
                <div>
                  <p className="mb-0.5 text-[11px] uppercase tracking-[0.25em] text-[#667253]">
                    Reservations &amp; Enquiry
                  </p>
                  <h3 className="font-serif text-2xl text-[#292923] md:text-3xl">
                    Plan Your Stay
                  </h3>
                </div>
                <span className="font-mono text-[11px] tracking-widest text-[#292923]/45">
                  WAYANAD
                </span>
              </div>

              {/* 4-Step Chevron Bar */}
              <div className="mb-5 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                {steps.map((item) => {
                  const active = step === item.num;
                  const completed = step > item.num;
                  return (
                    <button
                      key={item.num}
                      type="button"
                      disabled={item.num === 4 && step < 4}
                      onClick={() => {
                        if (
                          item.num <= step ||
                          (item.num === 2 && availabilityChecked)
                        ) {
                          setErrorMsg("");
                          setStep(item.num);
                        }
                      }}
                      className={`px-2.5 py-2 text-left text-[10px] uppercase tracking-[0.14em] transition-colors ${
                        active
                          ? "bg-[#667253] font-medium text-[#F4EFE5]"
                          : completed
                            ? "bg-[#292923] text-[#DCCBB4]"
                            : "border border-[#DCCBB4] bg-[#FAF7F2] text-[#292923]/65"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Summary Strip */}
              <div className="mb-5 border border-[#DCCBB4] bg-[#FAF7F2] p-3.5">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#667253]">
                      Check-in
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#292923]">
                      {formatShortDate(checkIn)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#667253]">
                      Check-out
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#292923]">
                      {formatShortDate(checkOut)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#667253]">
                      Nights
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#292923]">
                      {nights}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#667253]">
                      Adults
                    </p>
                    <div className="mt-1 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setAdults((a) => Math.max(1, a - 1))}
                        aria-label="Decrease adults"
                        className="h-6 w-6 border border-[#DCCBB4] text-xs leading-none text-[#292923] hover:bg-[#667253] hover:text-[#F4EFE5]"
                      >
                        −
                      </button>
                      <input
                        type="number"
                        min={1}
                        value={adults}
                        onChange={(e) => {
                          const val = parseInt(e.target.value, 10);
                          setAdults(Number.isNaN(val) || val < 1 ? 1 : val);
                        }}
                        className="w-9 bg-transparent text-center text-xs font-medium text-[#292923] outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                      />
                      <button
                        type="button"
                        onClick={() => setAdults((a) => a + 1)}
                        aria-label="Increase adults"
                        className="h-6 w-6 border border-[#DCCBB4] text-xs leading-none text-[#292923] hover:bg-[#667253] hover:text-[#F4EFE5]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#667253]">
                      Children
                    </p>
                    <div className="mt-1 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setChildrenCount((c) => Math.max(0, c - 1))
                        }
                        aria-label="Decrease children"
                        className="h-6 w-6 border border-[#DCCBB4] text-xs leading-none text-[#292923] hover:bg-[#667253] hover:text-[#F4EFE5]"
                      >
                        −
                      </button>
                      <input
                        type="number"
                        min={0}
                        value={childrenCount}
                        onChange={(e) => {
                          const val = parseInt(e.target.value, 10);
                          setChildrenCount(
                            Number.isNaN(val) || val < 0 ? 0 : val
                          );
                        }}
                        className="w-9 bg-transparent text-center text-xs font-medium text-[#292923] outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                      />
                      <button
                        type="button"
                        onClick={() => setChildrenCount((c) => c + 1)}
                        aria-label="Increase children"
                        className="h-6 w-6 border border-[#DCCBB4] text-xs leading-none text-[#292923] hover:bg-[#667253] hover:text-[#F4EFE5]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
                <div className="mt-2.5 flex justify-end border-t border-[#DCCBB4]/60 pt-2">
                  <button
                    type="button"
                    onClick={handleResetGuests}
                    className="text-[10px] uppercase tracking-[0.18em] text-[#667253] underline underline-offset-2 hover:text-[#292923]"
                  >
                    Reset Guests
                  </button>
                </div>
              </div>

              {errorMsg && (
                <p className="mb-4 border-l-2 border-[#292923] bg-[#DCCBB4]/35 px-3 py-2 text-xs text-[#292923]">
                  {errorMsg}
                </p>
              )}

              {/* STEP 1: Calendar + Check Availability */}
              {step === 1 && (
                <div className="min-h-0 sm:min-h-[340px]">
                  <div className="border border-[#DCCBB4] bg-[#FAF7F2] p-4">
                    <div className="mb-3 flex items-center justify-between border-b border-[#DCCBB4]/70 pb-2.5">
                      <button
                        type="button"
                        onClick={() => shiftMonth(-1)}
                        aria-label="Previous month"
                        className="border border-[#DCCBB4] px-2.5 py-1 text-xs text-[#292923] hover:bg-[#667253] hover:text-[#F4EFE5]"
                      >
                        ‹
                      </button>
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] uppercase tracking-[0.18em] text-[#292923]/70">
                          Click start &amp; end dates
                        </span>
                        {(checkIn || checkOut) && (
                          <button
                            type="button"
                            onClick={() => {
                              setCheckIn("");
                              setCheckOut("");
                              setAvailabilityChecked(false);
                            }}
                            className="text-[10px] uppercase tracking-widest text-[#667253] underline underline-offset-2"
                          >
                            Reset Dates
                          </button>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => shiftMonth(1)}
                        aria-label="Next month"
                        className="border border-[#DCCBB4] px-2.5 py-1 text-xs text-[#292923] hover:bg-[#667253] hover:text-[#F4EFE5]"
                      >
                        ›
                      </button>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      {renderMonthGrid(baseMonth.year, baseMonth.month)}
                      <div className="hidden sm:block">
                        {renderMonthGrid(secondMonth.year, secondMonth.month)}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex justify-end">
                    <button
                      type="button"
                      onClick={handleCheckAvailability}
                      className="bg-[#667253] px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-[#F4EFE5] transition-colors hover:bg-[#292923]"
                    >
                      Check Availability →
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Select Room */}
              {step === 2 && (
                <div className="min-h-0 sm:min-h-[340px]">
                  <div className="mb-3 flex items-center justify-between border border-[#667253]/30 bg-[#667253]/10 px-3.5 py-2 text-xs text-[#292923]">
                    <span>
                      ✓ Dates selected ({nights}{" "}
                      {nights === 1 ? "night" : "nights"}) are open for enquiry.
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-[#667253]">
                      Final confirmation via team
                    </span>
                  </div>

                  <div className="space-y-3">
                    {ROOM_OPTIONS.map((room) => {
                      const isSelected = room.id === selectedRoomId;
                      return (
                        <button
                          key={room.id}
                          type="button"
                          onClick={() => setSelectedRoomId(room.id)}
                          className={`flex w-full items-start justify-between border p-4 text-left transition-colors ${
                            isSelected
                              ? "border-[#667253] bg-[#667253]/10"
                              : "border-[#DCCBB4] bg-[#FAF7F2] hover:border-[#667253]/60"
                          }`}
                        >
                          <div>
                            <p className="text-[10px] tracking-[0.2em] text-[#667253]">
                              {room.tag}
                            </p>
                            <p className="mt-1 font-serif text-xl text-[#292923]">
                              {room.name}
                            </p>
                            <p className="mt-1 text-xs text-[#6C6A60]">
                              {room.summary} · {room.capacity}
                            </p>
                            <p className="mt-2 text-[10px] font-medium uppercase tracking-wider text-[#667253]">
                              ● Available for Enquiry
                            </p>
                          </div>
                          <span
                            className={`mt-1 px-2.5 py-1 text-[10px] uppercase tracking-widest ${
                              isSelected
                                ? "bg-[#667253] text-[#F4EFE5]"
                                : "border border-[#DCCBB4] text-[#292923]/70"
                            }`}
                          >
                            {isSelected ? "Selected" : "Select"}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-xs uppercase tracking-[0.18em] text-[#292923]/70 underline underline-offset-4 hover:text-[#292923]"
                    >
                      ← Back to Calendar
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="bg-[#667253] px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-[#F4EFE5] transition-colors hover:bg-[#292923]"
                    >
                      Continue to Details →
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Guest Details */}
              {step === 3 && (
                <form
                  onSubmit={handleDetailsSubmit}
                  className="min-h-0 sm:min-h-[340px]"
                >
                  <div className="mb-4 flex items-center justify-between border border-[#DCCBB4] bg-[#FAF7F2] px-4 py-2.5 text-xs text-[#292923]">
                    <span>
                      Room: <strong>{selectedRoom.name}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="text-[11px] uppercase tracking-wider text-[#667253] underline"
                    >
                      Change
                    </button>
                  </div>

                  <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs uppercase tracking-wider text-[#292923]/75">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your name"
                        className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-2.5 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs uppercase tracking-wider text-[#292923]/75">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Your phone number"
                        className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-2.5 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-xs uppercase tracking-wider text-[#292923]/75">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Your email"
                        className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-2.5 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="mb-1.5 block text-xs uppercase tracking-wider text-[#292923]/75">
                      Special Requests (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Any preferences or arrival notes?"
                      className="w-full resize-none border-b border-[#DCCBB4] bg-transparent px-1 py-2.5 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
                    />
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="text-xs uppercase tracking-[0.18em] text-[#292923]/70 underline underline-offset-4 hover:text-[#292923]"
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      className="group flex items-center gap-4 bg-[#667253] px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-[#F4EFE5] transition-colors hover:bg-[#292923]"
                    >
                      <span>Confirm Enquiry</span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 4: Confirmation */}
              {step === 4 && (
                <div className="min-h-0 border border-[#DCCBB4] bg-[#FAF7F2] p-6 text-[#292923] sm:min-h-[340px]">
                  <p className="text-xs uppercase tracking-[0.25em] text-[#667253]">
                    Enquiry Noted ✓
                  </p>
                  <h4 className="mt-1 font-serif text-2xl">
                    We&apos;ve received your stay request
                  </h4>
                  <p className="mt-2 text-xs leading-6 text-[#6C6A60]">
                    Our Wayanad team will reach out shortly to confirm room
                    availability.
                  </p>

                  <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-[#DCCBB4] pt-4 text-xs">
                    <div>
                      <dt className="text-[#6C6A60]">Guest</dt>
                      <dd className="font-medium">{fullName || "—"}</dd>
                    </div>
                    <div>
                      <dt className="text-[#6C6A60]">Phone</dt>
                      <dd className="font-medium">{phone || "—"}</dd>
                    </div>
                    <div>
                      <dt className="text-[#6C6A60]">Room</dt>
                      <dd className="font-medium">{selectedRoom.name}</dd>
                    </div>
                    <div>
                      <dt className="text-[#6C6A60]">Stay</dt>
                      <dd className="font-medium">
                        {formatShortDate(checkIn)} → {formatShortDate(checkOut)}{" "}
                        ({nights}N)
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#6C6A60]">Guests</dt>
                      <dd className="font-medium">
                        {adults} Adults, {childrenCount} Children
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="mt-6 border border-[#292923] px-5 py-2.5 text-xs uppercase tracking-[0.18em] transition-colors hover:bg-[#292923] hover:text-[#F4EFE5]"
                  >
                    Start Another Enquiry
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}