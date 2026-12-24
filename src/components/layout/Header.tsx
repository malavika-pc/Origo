
// export default function Header() {
//   return (
//     <header className="w-full bg-[#F4EFE5] px-6 md:px-12 py-5">
//       <nav className="flex items-center justify-between">
//         {/* Hotel name */}
//         <a href="#" className="text-2xl tracking-[0.2em] font-semibold">
//           ORIGO
//         </a>

//         {/* Navigation links */}
//         <div className="hidden md:flex items-center gap-8 text-sm">
//           <a href="#home" className="hover:text-[#667253] transition-colors">
//             Home
//           </a>
//           <a href="#about" className="hover:text-[#667253] transition-colors">
//             About
//           </a>
//           <a href="#rooms" className="hover:text-[#667253] transition-colors">
//             Rooms
//           </a>
//           <a href="#experiences" className="hover:text-[#667253] transition-colors">
//             Experiences
//           </a>
//           <a href="#gallery" className="hover:text-[#667253] transition-colors">
//             Gallery
//           </a>
//         </div>

//         {/* Booking link
//         <a
//           href="#booking"
//           className="border border-[#667253] px-5 py-3 text-xs uppercase tracking-widest hover:bg-[#667253] hover:text-white transition-colors"
//         >
//           Book Your Stay
//         </a> */}
//       </nav>
//     </header>
//   );
// }



"use client";

import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigationLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Rooms", href: "#rooms" },
    { label: "Experiences", href: "#experiences" },
    { label: "Gallery", href: "#gallery" },
  ];

  return (
    <header className="relative z-30 w-full bg-[#F4EFE5] px-6 py-5 md:px-12">
      <nav className="flex items-center justify-between">

        {/* Hotel Name */}
        <a href="#home" className="text-2xl font-semibold tracking-[0.2em]">
          ORIGO
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 text-sm md:flex">
          {navigationLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="transition-colors hover:text-[#667253]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          className="flex flex-col gap-1.5 md:hidden"
        >
          <span className="h-0.5 w-6 bg-[#292923]" />
          <span className="h-0.5 w-6 bg-[#292923]" />
          <span className="h-0.5 w-6 bg-[#292923]" />
        </button>

      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="absolute inset-x-0 top-full z-40 bg-[#F4EFE5] px-6 py-5 shadow-lg md:hidden">
          <div className="flex flex-col gap-5 text-sm">
            {navigationLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="transition-colors hover:text-[#667253]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
