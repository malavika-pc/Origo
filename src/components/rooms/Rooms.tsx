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

//     const prefersReducedMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     ).matches;

//     const ctx = gsap.context(() => {
//       const panels = gsap.utils.toArray<HTMLElement>(".room-panel");
//       const portals = panels.map((panel) =>
//         panel.querySelector<HTMLElement>(".room-portal")
//       );
//       const images = panels.map((panel) =>
//         panel.querySelector<HTMLElement>(".room-img")
//       );
//       const contents = panels.map((panel) =>
//         panel.querySelector<HTMLElement>(".room-content")
//       );

//       if (prefersReducedMotion) {
//         panels.forEach((panel, index) => {
//           gsap.set(panel, { zIndex: index === 0 ? 1 : 0 });
//           gsap.set(portals[index], {
//             clipPath: "inset(0% 0% 0% 0% round 0px)",
//             autoAlpha: index === 0 ? 1 : 0,
//           });
//           gsap.set(contents[index], { autoAlpha: index === 0 ? 1 : 0, y: 0 });
//         });
//         return;
//       }

//       // Start each room framed like an architectural window/archway opening
//       panels.forEach((panel, index) => {
//         gsap.set(panel, { zIndex: index === 0 ? 1 : 0 });
//         gsap.set(portals[index], {
//           clipPath: "inset(18% 28% 18% 28% round 180px)",
//           autoAlpha: index === 0 ? 1 : 0.85,
//         });
//         gsap.set(images[index], { scale: 1.08 });
//         gsap.set(contents[index], { autoAlpha: 0, y: 28 });
//       });

//       const timeline = gsap.timeline({
//         scrollTrigger: {
//           id: "rooms-portal-pin",
//           trigger: section,
//           start: "top top",
//           end: () => `+=${window.innerHeight * (panels.length - 1) * 1.35}`,
//           pin: true,
//           pinSpacing: true,
//           scrub: 1,
//           anticipatePin: 1,
//           invalidateOnRefresh: true,
//         },
//       });

//       // Step into Room 01 on entry
//       timeline
//         .to(portals[0], {
//           clipPath: "inset(0% 0% 0% 0% round 0px)",
//           autoAlpha: 1,
//           duration: 1.1,
//           ease: "power3.inOut",
//         })
//         .to(
//           images[0],
//           {
//             scale: 1,
//             duration: 1.1,
//             ease: "power2.out",
//           },
//           "<"
//         )
//         .to(
//           contents[0],
//           {
//             autoAlpha: 1,
//             y: 0,
//             duration: 0.45,
//             ease: "power2.out",
//           },
//           "-=0.45"
//         );

//       // Portal zoom-through into subsequent rooms
//       panels.forEach((panel, index) => {
//         if (index === 0) return;

//         // Subtle depth push on the previous room as you step past it
//         timeline.to(contents[index - 1], {
//           autoAlpha: 0,
//           y: -24,
//           duration: 0.3,
//           ease: "power2.in",
//         });

//         timeline.to(
//           portals[index - 1],
//           {
//             scale: 1.12,
//             duration: 0.9,
//             ease: "power2.in",
//           },
//           "<"
//         );

//         timeline.set(panel, { zIndex: index + 1 });

//         timeline.fromTo(
//           portals[index],
//           {
//             clipPath: "inset(22% 30% 22% 30% round 220px)",
//             scale: 0.92,
//             autoAlpha: 0.9,
//           },
//           {
//             clipPath: "inset(0% 0% 0% 0% round 0px)",
//             scale: 1,
//             autoAlpha: 1,
//             duration: 1.25,
//             ease: "power3.inOut",
//           },
//           "-=0.65"
//         );

//         timeline.to(
//           images[index],
//           {
//             scale: 1,
//             duration: 1.25,
//             ease: "power2.out",
//           },
//           "<"
//         );

//         timeline.to(
//           contents[index],
//           {
//             autoAlpha: 1,
//             y: 0,
//             duration: 0.45,
//             ease: "power2.out",
//           },
//           "-=0.45"
//         );
//       });
//     }, sectionRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section
//     id="rooms"
//       ref={sectionRef}
//       className="relative h-screen overflow-hidden bg-[#1D1D19] text-[#F4EFE5]"
//     >
//       {rooms.map((room, index) => (
//         <div
//           key={room.number}
//           className="room-panel absolute inset-0 overflow-hidden"
//         >
//           {/* Architectural window/archway portal */}
//           <div className="room-portal relative h-full w-full overflow-hidden will-change-[clip-path,transform]">
//             <div className="room-img relative h-full w-full will-change-transform">
//               <Image
//                 src={room.image}
//                 alt={room.name}
//                 fill
//                 priority={index === 0}
//                 sizes="100vw"
//                 className="object-cover"
//               />
//             </div>

//             {/* Subtle frame border visible while opening */}
//             <div className="pointer-events-none absolute inset-0 border border-[#DCCBB4]/30" />
//             <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-black/20" />
//           </div>

//           {/* Room copy */}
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

//           {/* Room index */}
//           {/* <div className="pointer-events-none absolute right-8 top-24 z-10 font-serif text-5xl text-white/70 md:right-16 md:top-28 md:text-7xl">
//             {room.number}
//           </div> */}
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
      const images = panels.map((panel) =>
        panel.querySelector<HTMLElement>(".room-img")
      );
      const contents = panels.map((panel) =>
        panel.querySelector<HTMLElement>(".room-content")
      );

      if (prefersReducedMotion) {
        panels.forEach((panel, index) => {
          gsap.set(panel, {
            zIndex: index === 0 ? 1 : 0,
            yPercent: index === 0 ? 0 : 100,
          });
          gsap.set(contents[index], { autoAlpha: index === 0 ? 1 : 0, y: 0 });
        });
        return;
      }

      panels.forEach((panel, index) => {
        gsap.set(panel, {
          zIndex: index + 1,
          yPercent: index === 0 ? 0 : 100,
        });
        gsap.set(images[index], {
          scale: index === 0 ? 1 : 1.12,
          yPercent: 0,
        });
        gsap.set(contents[index], {
          autoAlpha: index === 0 ? 1 : 0,
          y: index === 0 ? 0 : 28,
        });
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          id: "rooms-curtain-pin",
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * (panels.length - 1) * 1.15}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.45,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      for (let i = 1; i < panels.length; i++) {
        const label = `room-${i}`;

        timeline.addLabel(label);

        // Fade & lift previous text cleanly
        timeline.to(
          contents[i - 1],
          {
            autoAlpha: 0,
            y: -24,
            duration: 0.45,
            ease: "power2.inOut",
          },
          label
        );

        // Parallax drift on outgoing room image
        timeline.to(
          images[i - 1],
          {
            yPercent: -12,
            scale: 1.06,
            duration: 1.15,
            ease: "none",
          },
          label
        );

        // Smooth curtain wipe for next room
        timeline.to(
          panels[i],
          {
            yPercent: 0,
            duration: 1.15,
            ease: "power2.inOut",
          },
          label
        );

        // Settle incoming image scale
        timeline.to(
          images[i],
          {
            scale: 1,
            duration: 1.15,
            ease: "power2.out",
          },
          label
        );

        // Reveal incoming room copy
        timeline.to(
          contents[i],
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            ease: "power2.out",
          },
          `${label}+=0.55`
        );
      }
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
          className="room-panel absolute inset-0 overflow-hidden will-change-transform"
        >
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

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/20" />

          {/* Room copy */}
          <div className="room-content absolute bottom-16 left-7 right-7 z-10 md:bottom-24 md:left-20">
            <p className="mb-4 text-xs tracking-[0.35em] text-[#DCCBB4]">
              ORIGO ROOMS / {room.number}
            </p>
            <h2 className="mb-4 font-serif text-5xl md:text-7xl lg:text-8xl">
              {room.name}
            </h2>
            <p className="max-w-md text-sm leading-7 text-white/85 md:text-base">
              {room.description}
            </p>
            <a
              href="/rooms"
              className="mt-7 inline-block border-b border-[#F4EFE5] pb-2 text-xs tracking-[0.2em] transition-all hover:pb-3"
            >
              EXPLORE THIS ROOM ↗
            </a>
          </div>
        </div>
      ))}
    </section>
  );
}