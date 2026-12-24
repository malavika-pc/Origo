
// "use client";

// import { useState } from "react";

// export default function Home() {
//   const [isTransitioning, setIsTransitioning] = useState(false);
//   const [showWelcome, setShowWelcome] = useState(true);

//   const handleExplore = () => {
//     setIsTransitioning(true);

//     setTimeout(() => {
//       setShowWelcome(false);
//     }, 1200);
//   };

//   return (
//     <main className="relative min-h-screen overflow-hidden bg-[#F4EFE5] text-[#292923]">
//       {/* Homepage behind the welcome screen */}
//       <section className="min-h-screen flex flex-col items-center justify-center">
//         <h1 className="text-5xl">Welcome to ORIGO</h1>
//         <p className="mt-4">
//           Your memorable stay begins here.
//         </p>
//       </section>

//       {/* Welcome screen */}
//       {showWelcome && (
//         <section className="fixed inset-0 z-10 flex items-center justify-center overflow-hidden">

//           {/* Left panel */}
//           <div
//             className={`absolute inset-y-0 left-0 w-1/2 bg-[#667253] transition-transform duration-[1200ms] ease-in-out ${
//               isTransitioning ? "-translate-x-full" : "translate-x-0"
//             }`}
//           />

//           {/* Right panel */}
//           <div
//             className={`absolute inset-y-0 right-0 w-1/2 bg-[#667253] transition-transform duration-[1200ms] ease-in-out ${
//               isTransitioning ? "translate-x-full" : "translate-x-0"
//             }`}
//           />

//           {/* Welcome content */}
//           <div
//             className={`relative z-10 text-center text-[#F4EFE5] px-6 transition-opacity duration-500 ${
//               isTransitioning ? "opacity-0" : "opacity-100"
//             }`}
//           >
//             <p className="uppercase tracking-[0.4em] text-sm mb-6">
//               ORIGO WAYANAD
//             </p>

//             <h1 className="text-5xl md:text-7xl mb-6">
//               A Stay to Remember
//             </h1>

//             <p className="text-lg mb-10">
//               Discover a place where comfort meets nature.
//             </p>

//             <button
//               onClick={handleExplore}
//               disabled={isTransitioning}
//               className="border border-[#F4EFE5] px-10 py-4 uppercase tracking-widest text-sm hover:bg-[#F4EFE5] hover:text-[#292923] transition-colors duration-300"
//             >
//               Explore Origo
//             </button>
//           </div>
//         </section>
//       )}
//     </main>
//   );
// }




"use client";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Experiences from "@/components/home/Experiences";
import Gallery from "@/components/home/Gallery";
import BookingEnquiry from "@/components/home/BookingEnquiry";

import Rooms from "@/components/rooms/Rooms";

import { useState } from "react";

export default function Home() {
  const [isOpening, setIsOpening] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);

  const handleExplore = () => {
    if (isOpening) return;

    setIsOpening(true);

    setTimeout(() => {
      setShowWelcome(false);
    }, 2600);
  };

  return (
    <main className="relative min-h-screen  bg-[#F4EFE5] text-[#292923]">

      {/* Homepage behind the doors */}
{/* Homepage sections */}
{!showWelcome && <Header />}

<Hero />
<About />
<Rooms />
<Experiences />
<Gallery />
<BookingEnquiry />
<Footer />

      {/* Welcome screen and doors */}
      {showWelcome && (
        <section
          className="fixed inset-0 z-20 overflow-hidden"
          style={{
            perspective: "1800px",
            perspectiveOrigin: "center center",
          }}
        >

          {/* Left wooden door */}
          <div
            className="absolute inset-y-0 left-0 w-1/2 z-20"
            style={{
              transformOrigin: "left center",
              transform: isOpening
                ? "rotateY(-105deg)"
                : "rotateY(0deg)",
              transition: "transform 2600ms cubic-bezier(0.65, 0, 0.35, 1)",
              backfaceVisibility: "hidden",
              transformStyle: "preserve-3d",
              background:
                "linear-gradient(90deg, #21130D 0%, #493020 25%, #382216 75%, #24150F 100%)",
            }}
          >
            {/* Door frame */}
            <div className="absolute inset-5 md:inset-8 border border-[#B18B55]/60">
              <div className="absolute inset-3 md:inset-5 border border-[#B18B55]/35" />

              {/* Upper decorative panel */}
              <div className="absolute left-5 right-5 top-[12%] h-[30%] border border-[#B18B55]/50">
                <div className="absolute inset-3 border border-[#B18B55]/25" />
              </div>

              {/* Lower decorative panel */}
              <div className="absolute left-5 right-5 bottom-[12%] h-[30%] border border-[#B18B55]/50">
                <div className="absolute inset-3 border border-[#B18B55]/25" />
              </div>
            </div>

            {/* Left door handle */}
            <div className="absolute right-5 md:right-10 top-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="w-4 h-4 rounded-full bg-[#D2B477] shadow-md" />
              <div className="w-1.5 h-14 bg-gradient-to-r from-[#92703E] via-[#E0C58C] to-[#92703E] rounded-full" />
              <div className="w-4 h-4 rounded-full bg-[#D2B477] shadow-md" />
            </div>
          </div>

          {/* Right wooden door */}
          <div
            className="absolute inset-y-0 right-0 w-1/2 z-20"
            style={{
              transformOrigin: "right center",
              transform: isOpening
                ? "rotateY(105deg)"
                : "rotateY(0deg)",
              transition: "transform 2600ms cubic-bezier(0.65, 0, 0.35, 1)",
              backfaceVisibility: "hidden",
              transformStyle: "preserve-3d",
              background:
                "linear-gradient(270deg, #21130D 0%, #493020 25%, #382216 75%, #24150F 100%)",
            }}
          >
            {/* Door frame */}
            <div className="absolute inset-5 md:inset-8 border border-[#B18B55]/60">
              <div className="absolute inset-3 md:inset-5 border border-[#B18B55]/35" />

              {/* Upper decorative panel */}
              <div className="absolute left-5 right-5 top-[12%] h-[30%] border border-[#B18B55]/50">
                <div className="absolute inset-3 border border-[#B18B55]/25" />
              </div>

              {/* Lower decorative panel */}
              <div className="absolute left-5 right-5 bottom-[12%] h-[30%] border border-[#B18B55]/50">
                <div className="absolute inset-3 border border-[#B18B55]/25" />
              </div>
            </div>

            {/* Right door handle */}
            <div className="absolute left-5 md:left-10 top-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="w-4 h-4 rounded-full bg-[#D2B477] shadow-md" />
              <div className="w-1.5 h-14 bg-gradient-to-r from-[#92703E] via-[#E0C58C] to-[#92703E] rounded-full" />
              <div className="w-4 h-4 rounded-full bg-[#D2B477] shadow-md" />
            </div>
          </div>

          {/* Welcome content */}
          <div
            className={`absolute inset-0 z-30 flex items-center justify-center px-6 text-center text-[#F4EFE5] transition-opacity duration-700 ${
              isOpening ? "opacity-0" : "opacity-100"
            }`}
          >
            <div>
              <p className="uppercase tracking-[0.4em] text-sm mb-6">
                ORIGO WAYANAD
              </p>

              <h1 className="text-5xl md:text-7xl mb-6">
                A Stay to Remember
              </h1>

              <p className="text-lg mb-10">
                Discover a place where comfort meets nature.
              </p>

              <button
                onClick={handleExplore}
                disabled={isOpening}
                className="border border-[#F4EFE5] px-10 py-4 uppercase tracking-widest text-sm hover:bg-[#F4EFE5] hover:text-[#292923] transition-colors duration-300 disabled:cursor-default"
              >
                Explore Origo
              </button>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
