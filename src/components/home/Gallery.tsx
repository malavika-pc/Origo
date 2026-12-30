// "use client";

// import Image from "next/image";
// import { useLayoutEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// interface GalleryItem {
//   title: string;
//   image: string;
// }

// const galleryImages: GalleryItem[] = [
//   { title: "Property View", image: "/images/gallery/gallery-01.jpg" },
//   { title: "Room Interiors", image: "/images/gallery/gallery-02.jpg" },
//   { title: "Dining Area", image: "/images/gallery/gallery-03.jpg" },
//   { title: "Hotel Exterior", image: "/images/gallery/gallery-04.jpg" },
//   { title: "Nature & Scenery", image: "/images/gallery/gallery-05.jpg" },
//   { title: "Guest Spaces", image: "/images/gallery/gallery-06.jpg" },
// ];

// const HEADER_OFFSET = 98;
// const ANGLE_STEP = 360 / galleryImages.length;

// export default function Gallery() {
//   const sectionRef = useRef<HTMLElement>(null);
//   const stageRef = useRef<HTMLDivElement>(null);
//   const ringRef = useRef<HTMLDivElement>(null);

//   useLayoutEffect(() => {
//     const section = sectionRef.current;
//     const stage = stageRef.current;
//     const ring = ringRef.current;

//     if (!section || !stage || !ring) return;

//     const ctx = gsap.context(() => {
//       const updateRadius = () => {
//         const isMobile = window.innerWidth <= 768;
//         const radius = isMobile
//           ? window.innerWidth * 0.62
//           : Math.min(window.innerWidth * 0.44, 620);

//         ring.style.setProperty("--carousel-radius", `${radius}px`);
//         return radius;
//       };

//       updateRadius();

//       gsap.set(ring, {
//         rotationY: 0,
//         scale: 1,
//         transformStyle: "preserve-3d",
//         force3D: true,
//       });

//       const tl = gsap.timeline({
//         scrollTrigger: {
//           id: "gallery-carousel",
//           trigger: section,
//           pin: stage,
//           pinSpacing: true,
//           start: `top top+=${HEADER_OFFSET}`,
//           end: () => `+=${window.innerHeight * (galleryImages.length - 1) * 0.9}`,
//           scrub: 1.1,
//           anticipatePin: 1,
//           invalidateOnRefresh: true,
//           onRefresh: updateRadius,
//         },
//       });

//       for (let i = 1; i < galleryImages.length; i++) {
//         tl.to({}, { duration: 0.35 }).to(ring, {
//           rotationY: -i * ANGLE_STEP,
//           duration: 0.85,
//           ease: "power2.inOut",
//         });
//       }

//       tl.to({}, { duration: 0.35 });
//     }, sectionRef);

//     const onLoad = () => ScrollTrigger.refresh();
//     window.addEventListener("load", onLoad);

//     return () => {
//       window.removeEventListener("load", onLoad);
//       ctx.revert();
//     };
//   }, []);

//   return (
//     <section
//       ref={sectionRef}
//       id="gallery"
//       className="relative w-full bg-[#11110F]"
//     >
//       <div
//         ref={stageRef}
//         className="relative flex w-full items-center justify-center overflow-hidden bg-[#11110F]"
//         style={{
//           height: `calc(100vh - ${HEADER_OFFSET}px)`,
//           perspective: "1400px",
//           perspectiveOrigin: "50% 50%",
//         }}
//       >
//         <div
//           ref={ringRef}
//           className="relative h-full w-full"
//           style={{
//             transformStyle: "preserve-3d",
//             transformOrigin: "center center",
//           }}
//         >
//           {galleryImages.map((item, index) => (
//             <div
//               key={item.title}
//               className="absolute inset-0 flex items-center justify-center"
//               style={{
//                 transform: `rotateY(${index * ANGLE_STEP}deg) translateZ(var(--carousel-radius, 520px))`,
//                 transformStyle: "preserve-3d",
//               }}
//             >
//               <div className="relative h-[74vh] w-[42vw] max-w-[680px] overflow-hidden rounded-3xl border border-white/10 bg-black/40 shadow-2xl max-md:h-[58vh] max-md:w-[68vw]">
//                 <Image
//                   src={item.image}
//                   alt={item.title}
//                   fill
//                   priority={index < 2}
//                   sizes="(max-width: 768px) 68vw, 42vw"
//                   className="object-cover"
//                 />

//                 <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-6 pb-6 pt-20">
//                   <p className="text-sm tracking-wider text-white">
//                     {item.title}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="pointer-events-none absolute inset-x-0 top-6 z-20 text-center">
//           <p className="mb-1 text-xs uppercase tracking-[0.3em] text-[#DCCBB4]">
//             A Visual Journey
//           </p>
//           <h2 className="font-serif text-3xl text-white md:text-4xl">
//             Explore Origo
//           </h2>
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

// interface GalleryItem {
//   title: string;
//   image: string;
// }

// const galleryImages: GalleryItem[] = [
//   { title: "Property View", image: "/images/gallery/gallery-01.jpg" },
//   { title: "Room Interiors", image: "/images/gallery/gallery-02.jpg" },
//   { title: "Dining Area", image: "/images/gallery/gallery-03.jpg" },
//   { title: "Hotel Exterior", image: "/images/gallery/gallery-04.jpg" },
//   { title: "Nature & Scenery", image: "/images/gallery/gallery-05.jpg" },
//   { title: "Guest Spaces", image: "/images/gallery/gallery-06.jpg" },
// ];

// const HEADER_OFFSET = 98;
// const ANGLE_STEP = 360 / galleryImages.length;

// export default function Gallery() {
//   const sectionRef = useRef<HTMLElement>(null);
//   const stageRef = useRef<HTMLDivElement>(null);
//   const ringRef = useRef<HTMLDivElement>(null);

//   useLayoutEffect(() => {
//     const section = sectionRef.current;
//     const stage = stageRef.current;
//     const ring = ringRef.current;

//     if (!section || !stage || !ring) return;

//     const ctx = gsap.context(() => {
//       const updateRadius = () => {
//         const isMobile = window.innerWidth <= 768;
//         const radius = isMobile
//           ? window.innerWidth * 0.62
//           : Math.min(window.innerWidth * 0.44, 620);

//         ring.style.setProperty("--carousel-radius", `${radius}px`);
//         return radius;
//       };

//       updateRadius();

//       gsap.set(ring, {
//         rotationY: 0,
//         scale: 1,
//         transformStyle: "preserve-3d",
//         force3D: true,
//       });

//       const tl = gsap.timeline({
//         scrollTrigger: {
//           id: "gallery-carousel",
//           trigger: section,
//           pin: stage,
//           pinSpacing: true,
//           start: `top top+=${HEADER_OFFSET}`,
//           end: () => `+=${window.innerHeight * (galleryImages.length - 1) * 0.9}`,
//           scrub: 1.1,
//           anticipatePin: 1,
//           invalidateOnRefresh: true,
//           onRefresh: updateRadius,
//         },
//       });

//       for (let i = 1; i < galleryImages.length; i++) {
//         tl.to({}, { duration: 0.35 }).to(ring, {
//           rotationY: -i * ANGLE_STEP,
//           duration: 0.85,
//           ease: "power2.inOut",
//         });
//       }

//       tl.to({}, { duration: 0.35 });
//     }, sectionRef);

//     const onLoad = () => ScrollTrigger.refresh();
//     window.addEventListener("load", onLoad);

//     return () => {
//       window.removeEventListener("load", onLoad);
//       ctx.revert();
//     };
//   }, []);

//   return (
//     <section
//       ref={sectionRef}
//       id="gallery"
//       className="relative w-full bg-[#11110F]"
//     >
//       <div
//         ref={stageRef}
//         className="relative flex w-full items-center justify-center overflow-hidden bg-[#11110F]"
//         style={{
//           height: `calc(100vh - ${HEADER_OFFSET}px)`,
//           perspective: "1400px",
//           perspectiveOrigin: "50% 50%",
//         }}
//       >
//         <div
//           ref={ringRef}
//           className="relative h-full w-full"
//           style={{
//             transformStyle: "preserve-3d",
//             transformOrigin: "center center",
//           }}
//         >
//           {galleryImages.map((item, index) => (
//             <div
//               key={item.title}
//               className="absolute inset-0 flex items-center justify-center"
//               style={{
//                 transform: `rotateY(${index * ANGLE_STEP}deg) translateZ(var(--carousel-radius, 520px))`,
//                 transformStyle: "preserve-3d",
//               }}
//             >
//               <div className="relative h-[74vh] w-[42vw] max-w-[680px] overflow-hidden rounded-3xl border border-white/10 bg-black/40 shadow-2xl max-md:h-[58vh] max-md:w-[68vw]">
//                 <Image
//                   src={item.image}
//                   alt={item.title}
//                   fill
//                   priority={index < 2}
//                   sizes="(max-width: 768px) 68vw, 42vw"
//                   className="object-cover"
//                 />

//                 <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-6 pb-6 pt-20">
//                   <p className="text-sm tracking-wider text-white">
//                     {item.title}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="pointer-events-none absolute inset-x-0 top-6 z-20 text-center">
//           <p className="mb-1 text-xs uppercase tracking-[0.3em] text-[#DCCBB4]">
//             A Visual Journey
//           </p>
//           <h2 className="font-serif text-3xl text-white md:text-4xl">
//             Explore Origo
//           </h2>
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

interface GalleryItem {
  title: string;
  image: string;
}

const galleryImages: GalleryItem[] = [
  { title: "Property View", image: "/images/gallery/gallery-01.jpg" },
  { title: "Room Interiors", image: "/images/gallery/gallery-02.jpg" },
  { title: "Dining Area", image: "/images/gallery/gallery-03.jpg" },
  { title: "Hotel Exterior", image: "/images/gallery/gallery-04.jpg" },
  { title: "Nature & Scenery", image: "/images/gallery/gallery-05.jpg" },
  { title: "Guest Spaces", image: "/images/gallery/gallery-06.jpg" },
];

const HEADER_OFFSET = 98;
const ANGLE_STEP = 360 / galleryImages.length;

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const ring = ringRef.current;

    if (!section || !stage || !ring) return;

    const ctx = gsap.context(() => {
      const updateRadius = () => {
        const isMobile = window.innerWidth <= 768;
        const radius = isMobile
          ? window.innerWidth * 0.62
          : Math.min(window.innerWidth * 0.44, 620);

        ring.style.setProperty("--carousel-radius", `${radius}px`);
        return radius;
      };

      updateRadius();

      gsap.set(ring, {
        rotationY: 0,
        scale: 1,
        transformStyle: "preserve-3d",
        force3D: true,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          id: "gallery-carousel",
          trigger: section,
          pin: stage,
          pinSpacing: true,
          start: `top top+=${HEADER_OFFSET}`,
          end: () => `+=${window.innerHeight * (galleryImages.length - 1) * 0.9}`,
          scrub: 1.1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: updateRadius,
        },
      });

      for (let i = 1; i < galleryImages.length; i++) {
        tl.to({}, { duration: 0.35 }).to(ring, {
          rotationY: -i * ANGLE_STEP,
          duration: 0.85,
          ease: "power2.inOut",
        });
      }

      tl.to({}, { duration: 0.35 });
    }, sectionRef);

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative w-full bg-[#11110F]"
    >
      <div
        ref={stageRef}
        className="relative flex w-full items-center justify-center overflow-hidden bg-[#11110F]"
        style={{
          height: `calc(100vh - ${HEADER_OFFSET}px)`,
          perspective: "1400px",
          perspectiveOrigin: "50% 50%",
        }}
      >
        <div
          ref={ringRef}
          className="relative h-full w-full"
          style={{
            transformStyle: "preserve-3d",
            transformOrigin: "center center",
          }}
        >
          {galleryImages.map((item, index) => (
            <div
              key={item.title}
              className="absolute inset-0 flex items-center justify-center"
              style={{
                transform: `rotateY(${index * ANGLE_STEP}deg) translateZ(var(--carousel-radius, 520px))`,
                transformStyle: "preserve-3d",
              }}
            >
              <div className="relative h-[74vh] w-[42vw] max-w-[680px] overflow-hidden rounded-3xl border border-white/10 bg-black/40 shadow-2xl max-md:h-[58vh] max-md:w-[68vw]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  priority={index < 2}
                  sizes="(max-width: 768px) 68vw, 42vw"
                  className="object-cover"
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-6 pb-6 pt-20">
                  <p className="text-sm tracking-wider text-white">
                    {item.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Highlighted Heading */}
     <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex flex-col items-center bg-gradient-to-b from-[#11110F] via-[#11110F]/75 to-transparent pb-14 pt-6 text-center">
  <div className="mb-2 flex items-center gap-3">
    <span className="h-px w-8 bg-[#DCCBB4]/70" />
    <p className="text-[11px] font-semibold uppercase tracking-[0.38em] text-[#DCCBB4] drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] md:text-xs">
      A Visual Journey
    </p>
    <span className="h-px w-8 bg-[#DCCBB4]/70" />
  </div>
  <h2 className="font-serif text-4xl font-medium tracking-wide text-[#F4EFE5] drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)] md:text-5xl">
    Explore Origo
  </h2>
</div>
      </div>
    </section>
  );
}