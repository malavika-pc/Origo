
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

//         {/* Gallery grid */}
//         <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
//           {galleryImages.map((item, index) => (
//             <div
//               key={item.title}
//               className={`relative overflow-hidden ${
//                 index === 0 || index === 5
//                   ? "h-[280px] md:h-[360px]"
//                   : "h-[200px] md:h-[280px]"
//               }`}
//             >
//               <Image
//                 src={item.image}
//                 alt={item.title}
//                 fill
//                 className="object-cover transition-transform duration-500 hover:scale-105"
//               />
//             </div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// }



"use client";

import { useState } from "react";
import Image from "next/image";

const galleryImages = [
  {
    title: "Property View",
    image: "/images/gallery/gallery-01.jpg",
  },
  {
    title: "Room Interiors",
    image: "/images/gallery/gallery-02.jpg",
  },
  {
    title: "Dining Area",
    image: "/images/gallery/gallery-03.jpg",
  },
  {
    title: "Hotel Exterior",
    image: "/images/gallery/gallery-04.jpg",
  },
  {
    title: "Nature & Scenery",
    image: "/images/gallery/gallery-05.jpg",
  },
  {
    title: "Guest Spaces",
    image: "/images/gallery/gallery-06.jpg",
  },
];

export default function Gallery() {
  const [activeImage, setActiveImage] = useState(0);

  return (
    <section
      id="gallery"
      className="bg-[#DCCBB4]/40 px-6 py-24 md:px-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-14 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#667253]">
            A Visual Journey
          </p>

          <h2 className="text-4xl md:text-5xl">
            Explore Origo
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#292923]/75">
            Take a glimpse into the spaces, surroundings and
            experiences that make your stay memorable.
          </p>
        </div>

        {/* Interactive Gallery */}
        <div className="grid gap-5 md:grid-cols-[2fr_1fr]">

          {/* Featured Image */}
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              key={activeImage}
              src={galleryImages[activeImage].image}
              alt={galleryImages[activeImage].title}
              fill
              sizes="(max-width: 768px) 100vw, 70vw"
              priority
              className="object-cover animate-[galleryFade_500ms_ease-in-out]"
            />

            {/* Image title */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 pt-16">
              <p className="text-sm uppercase tracking-widest text-white">
                {galleryImages[activeImage].title}
              </p>
            </div>
          </div>

          {/* Thumbnail Images */}
          <div className="grid grid-cols-3 gap-3 md:grid-cols-2 md:grid-rows-3">
            {galleryImages.map((item, index) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setActiveImage(index)}
                aria-label={`View ${item.title}`}
                aria-pressed={activeImage === index}
                className={`relative min-h-24 overflow-hidden border-2 transition-all duration-300 ${
                  activeImage === index
                    ? "border-[#667253] opacity-100"
                    : "border-transparent opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
sizes="(max-width: 768px) 25vw, 15vw"                  className="object-cover transition-transform duration-500 hover:scale-110"
                />
              </button>
            ))}
          </div>

        </div>
      </div>

      <style jsx>{`
        @keyframes galleryFade {
          from {
            opacity: 0.4;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
}
