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


"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function BookingEnquiry() {
  const sectionRef = useRef<HTMLElement>(null);
  const inviteRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
  const formInnerRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);

useEffect(() => {
    const section = sectionRef.current;
    const invite = inviteRef.current;
    const seal = sealRef.current;
    const formInner = formInnerRef.current;
    if (!section || !invite || !seal || !formInner) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop: Pin + scrub so the 3D flip and seal reveal have breathing room
      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 16%",
            end: "+=750",
            scrub: 1.2,
            pin: true,
            anticipatePin: 1,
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
            { opacity: 1, scale: 1 },
            { opacity: 0, scale: 1.2, duration: 0.45, ease: "power2.in" }
          )
          .fromTo(
            formInner,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.65, ease: "power2.out" },
            "<0.15"
          );
      });

      // Mobile / smaller screens: Non-pinned scrub so layout stays compact
      mm.add("(max-width: 767px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            end: "bottom 45%",
            scrub: 1,
          },
        });

        tl.fromTo(
          invite,
          {
            rotateX: 18,
            rotateY: -12,
            scale: 0.9,
            y: 35,
            transformOrigin: "center center",
          },
          {
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
          }
        )
          .fromTo(
            seal,
            { opacity: 1, scale: 1 },
            { opacity: 0, scale: 1.15, duration: 0.4, ease: "power2.in" },
            "<0.3"
          )
          .fromTo(
            formInner,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" },
            "<0.15"
          );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);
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

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[0.9fr_1.2fr]">
        <div className="max-w-lg text-[#F4EFE5]">
          <p className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-[#DCCBB4]">
            Your Stay Begins Here
          </p>

          <h2 className="mb-7 text-4xl leading-tight md:text-6xl">
            A Little Closer to Your Next Escape.
          </h2>

          <p className="max-w-md text-sm leading-8 text-[#F4EFE5]/80 md:text-base">
            Whether you are planning a peaceful getaway or a memorable holiday,
            we would love to hear from you. Tell us about your plans and let us
            help you make your stay special.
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
            className="relative border border-[#DCCBB4]/50 bg-[#F4EFE5]/[0.96] p-6 shadow-[0_40px_110px_rgba(0,0,0,0.6)] backdrop-blur-md md:p-9"
          >
            <div
              ref={sealRef}
              className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#23231D]/[0.92] text-[#F4EFE5]"
            >
              <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#DCCBB4]/60 bg-[#667253]/25 shadow-inner">
                <span className="font-serif text-lg tracking-[0.22em] text-[#F4EFE5]">
                  ORIGO
                </span>
              </div>
              {/* <p className="mt-4 text-[11px] uppercase tracking-[0.32em] text-[#DCCBB4]">
                Scroll to Open Invitation
              </p> */}
            </div>

            <form
              ref={formInnerRef}
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="relative z-10"
            >
              <div className="mb-7 flex items-baseline justify-between border-b border-[#DCCBB4] pb-4">
                <div>
                  <p className="mb-1 text-xs uppercase tracking-[0.25em] text-[#667253]">
                    Enquiry
                  </p>
                  <h3 className="text-3xl text-[#292923]">Tell Us Your Plans</h3>
                </div>
                <span className="font-mono text-[11px] tracking-widest text-[#292923]/45">
                  WAYANAD
                </span>
              </div>

              <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="Your phone number"
                    className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="Your email"
                    className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
                    Guests
                  </label>
                  <input
                    type="number"
                    min="1"
                    placeholder="Number of guests"
                    className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
                    Check-in
                  </label>
                  <input
                    type="date"
                    className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none focus:border-[#667253]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
                    Check-out
                  </label>
                  <input
                    type="date"
                    className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none focus:border-[#667253]"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
                  Your Message (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Any special requests?"
                  className="w-full resize-none border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
                />
              </div>

              <button
                type="submit"
                className="group mx-auto mt-7 flex w-56 items-center justify-between bg-[#667253] px-6 py-4 text-xs uppercase tracking-[0.2em] text-[#F4EFE5] transition-colors hover:bg-[#292923]"
              >
                <span>{submitted ? "Enquiry Noted" : "Submit Enquiry"}</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                  {submitted ? "✓" : "→"}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}