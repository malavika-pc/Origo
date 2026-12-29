// "use client";

// import { useState } from "react";
// import Image from "next/image";

// const galleryImages = [
//   {
//     title: "Property View",
//     image: "/images/gallery/gallery-01.jpg",
//   },
//   {
//     title: "Room Interiors",
//     image: "/images/gallery/gallery-02.jpg",
//   },
//   {
//     title: "Dining Area",
//     image: "/images/gallery/gallery-03.jpg",
//   },
//   {
//     title: "Hotel Exterior",
//     image: "/images/gallery/gallery-04.jpg",
//   },
//   {
//     title: "Nature & Scenery",
//     image: "/images/gallery/gallery-05.jpg",
//   },
//   {
//     title: "Guest Spaces",
//     image: "/images/gallery/gallery-06.jpg",
//   },
// ];

// export default function Gallery() {
//   const [activeImage, setActiveImage] = useState(0);

//   return (
//     <section
//       id="gallery"
//       className="bg-[#DCCBB4]/40 px-6 py-24 md:px-16"
//     >
//       <div className="mx-auto max-w-7xl">

//         {/* Section heading */}
//         <div className="mb-14 text-center">
//           <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#667253]">
//             A Visual Journey
//           </p>

//           <h2 className="text-4xl md:text-5xl">
//             Explore Origo
//           </h2>

//           <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#292923]/75">
//             Take a glimpse into the spaces, surroundings and
//             experiences that make your stay memorable.
//           </p>
//         </div>

//         {/* Interactive Gallery */}
//         <div className="grid gap-5 md:grid-cols-[2fr_1fr]">

//           {/* Featured Image */}
//           <div className="relative aspect-[4/3] overflow-hidden">
//             <Image
//               key={activeImage}
//               src={galleryImages[activeImage].image}
//               alt={galleryImages[activeImage].title}
//               fill
//               sizes="(max-width: 768px) 100vw, 70vw"
//               priority
//               className="object-cover animate-[galleryFade_500ms_ease-in-out]"
//             />

//             {/* Image title */}
//             <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 pt-16">
//               <p className="text-sm uppercase tracking-widest text-white">
//                 {galleryImages[activeImage].title}
//               </p>
//             </div>
//           </div>

//           {/* Thumbnail Images */}
//           <div className="grid grid-cols-3 gap-3 md:grid-cols-2 md:grid-rows-3">
//             {galleryImages.map((item, index) => (
//               <button
//                 key={item.title}
//                 type="button"
//                 onClick={() => setActiveImage(index)}
//                 aria-label={`View ${item.title}`}
//                 aria-pressed={activeImage === index}
//                 className={`relative min-h-24 overflow-hidden border-2 transition-all duration-300 ${
//                   activeImage === index
//                     ? "border-[#667253] opacity-100"
//                     : "border-transparent opacity-75 hover:opacity-100"
//                 }`}
//               >
//                 <Image
//                   src={item.image}
//                   alt={item.title}
//                   fill
// sizes="(max-width: 768px) 25vw, 15vw"                  className="object-cover transition-transform duration-500 hover:scale-110"
//                 />
//               </button>
//             ))}
//           </div>

//         </div>
//       </div>

//       <style jsx>{`
//         @keyframes galleryFade {
//           from {
//             opacity: 0.4;
//           }
//           to {
//             opacity: 1;
//           }
//         }
//       `}</style>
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
//         scale: 1.08,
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
//         tl.to({}, { duration: 0.35 })
//           .to(
//             ring,
//             {
//               scale: 0.68,
//               duration: 0.35,
//               ease: "power2.in",
//             },
//             "<"
//           )
//           .to(ring, {
//             rotationY: -i * ANGLE_STEP,
//             duration: 0.85,
//             ease: "power2.inOut",
//           })
//           .to(ring, {
//             scale: 1.08,
//             duration: 0.45,
//             ease: "power2.out",
//           });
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

//         <div className="pointer-events-none absolute inset-x-0 top-8 z-20 text-center">
//           <p className="mb-2 text-xs uppercase tracking-[0.3em] text-[#DCCBB4]">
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

        <div className="pointer-events-none absolute inset-x-0 top-6 z-20 text-center">
          <p className="mb-1 text-xs uppercase tracking-[0.3em] text-[#DCCBB4]">
            A Visual Journey
          </p>
          <h2 className="font-serif text-3xl text-white md:text-4xl">
            Explore Origo
          </h2>
        </div>
      </div>
    </section>
  );
}