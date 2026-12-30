
// "use client";

// import { useEffect, useState } from "react";
// import { usePathname } from "next/navigation";

// export default function Header() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);

//   const pathname = usePathname();
//   const isHomePage = pathname === "/";

// const navigationLinks = [
//   { label: "Home", href: "/#home" },
//   { label: "About", href: "/about" },
//   { label: "Rooms", href: "/rooms" },
//   { label: "Contact", href: "/contact" },
// ];

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 40);
//     };

//     handleScroll();

//     window.addEventListener("scroll", handleScroll, {
//       passive: true,
//     });

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   useEffect(() => {
//     setIsMenuOpen(false);
//   }, [pathname]);

//   const isSolid = !isHomePage || isScrolled || isMenuOpen;

//   return (
//     <header
//       className={`${
//         isHomePage ? "fixed" : "sticky"
//       } left-0 top-0 z-50 w-full px-6 py-5 transition-all duration-500 md:px-12 ${
//         isSolid
//           ? "bg-[#F4EFE5] text-[#292923] shadow-sm"
//           : "bg-transparent text-white"
//       }`}
//     >
//       <nav className="relative flex items-center justify-between">
//         {/* ORIGO Wordmark */}
//         <a
//           href="/#home"
//           className="relative z-50 font-serif text-2xl tracking-[0.2em] md:text-3xl"
//         >
//           ORIGO
//         </a>

//         {/* Desktop Navigation */}
//         <div className="hidden items-center gap-10 text-sm md:flex">
//           {navigationLinks.map((link) => (
//             <a
//               key={link.label}
//               href={link.href}
//               className="relative py-2 transition-opacity duration-300 hover:opacity-60"
//             >
//               {link.label}
//             </a>
//           ))}
//         </div>

//         {/* Mobile Menu Button */}
//         <button
//           type="button"
//           onClick={() => setIsMenuOpen(!isMenuOpen)}
//           aria-label={
//             isMenuOpen ? "Close navigation menu" : "Open navigation menu"
//           }
//           aria-expanded={isMenuOpen}
//           aria-controls="mobile-navigation"
//           className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-[6px] md:hidden"
//         >
//           <span
//             className={`h-px w-7 transition-all duration-300 ${
//               isMenuOpen ? "translate-y-[3.5px] rotate-45 bg-[#292923]" : isSolid ? "bg-[#292923]" : "bg-white"
//             }`}
//           />
//           <span
//             className={`h-px w-7 transition-all duration-300 ${
//               isMenuOpen
//                 ? "-translate-y-[3.5px] -rotate-45 bg-[#292923]"
//                 : isSolid
//                   ? "bg-[#292923]"
//                   : "bg-white"
//             }`}
//           />
//         </button>
//       </nav>

//       {/* Mobile Navigation Overlay */}
//       <div
//         id="mobile-navigation"
//         className={`fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#F4EFE5] transition-all duration-500 md:hidden ${
//           isMenuOpen
//             ? "visible translate-y-0 opacity-100"
//             : "invisible -translate-y-4 opacity-0"
//         }`}
//         aria-hidden={!isMenuOpen}
//       >
//         <div className="flex flex-col items-center gap-8">
//           {navigationLinks.map((link, index) => (
//             <a
//               key={link.label}
//               href={link.href}
//               tabIndex={isMenuOpen ? 0 : -1}
//               onClick={() => setIsMenuOpen(false)}
//               className="font-serif text-3xl text-[#292923] transition-colors duration-300 hover:text-[#667253]"
//               style={{
//                 transitionDelay: isMenuOpen ? `${index * 70}ms` : "0ms",
//               }}
//             >
//               {link.label}
//             </a>
//           ))}
//         </div>

//         <p className="absolute bottom-10 text-[10px] uppercase tracking-[0.3em] text-[#667253]">
//           ORIGO WAYANAD
//         </p>
//       </div>
//     </header>
//   );
// }




// "use client";

// import Image from "next/image";
// import { useEffect, useState } from "react";
// import { usePathname } from "next/navigation";

// interface NavItem {
//   label: string;
//   href: string;
// }

// const navigationLinks: NavItem[] = [
//   { label: "Home", href: "/#home" },
//   { label: "About", href: "/about" },
//   { label: "Rooms", href: "/rooms" },
//   { label: "Contact", href: "/contact" },
// ];

// const MENU_PREVIEW_IMAGE = "/images/gallery/gallery-01.jpg";

// export default function Header() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [activeIndex, setActiveIndex] = useState(0);

//   const pathname = usePathname();
//   const isHomePage = pathname === "/";

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 40);
//     };

//     handleScroll();

//     window.addEventListener("scroll", handleScroll, {
//       passive: true,
//     });

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   useEffect(() => {
//     setIsMenuOpen(false);
//   }, [pathname]);

//   useEffect(() => {
//     document.body.style.overflow = isMenuOpen ? "hidden" : "";
//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [isMenuOpen]);

//   const isSolid = !isHomePage || isScrolled;

//   return (
//     <>
//       <header
//         className={`${
//           isHomePage ? "fixed" : "sticky"
//         } left-0 top-0 z-50 w-full px-6 py-5 transition-colors duration-500 md:px-12 ${
//           isSolid
//             ? "bg-[#F4EFE5] text-[#292923] shadow-sm"
//             : "bg-transparent text-white"
//         }`}
//       >
//         <nav className="relative flex items-center justify-between">
//           <div className="flex items-center gap-5">
//             {/* Menu Button (Web + Mobile) */}
//             <button
//               type="button"
//               onClick={() => setIsMenuOpen(true)}
//               aria-label="Open navigation menu"
//               aria-expanded={isMenuOpen}
//               aria-controls="site-navigation"
//               className="flex h-10 w-10 flex-col items-start justify-center gap-[6px] transition-opacity hover:opacity-70"
//             >
//               <span
//                 className={`h-px w-7 transition-colors duration-300 ${
//                   isSolid ? "bg-[#292923]" : "bg-white"
//                 }`}
//               />
//               <span
//                 className={`h-px w-5 transition-colors duration-300 ${
//                   isSolid ? "bg-[#292923]" : "bg-white"
//                 }`}
//               />
//             </button>

//             {/* ORIGO Wordmark */}
//             <a
//               href="/#home"
//               className="font-serif text-2xl tracking-[0.2em] md:text-3xl"
//             >
//               ORIGO
//             </a>
//           </div>
//         </nav>
//       </header>

//       {/* Top-Down Curtain Menu Overlay (Web + Mobile) */}
//       <div
//         id="site-navigation"
//         className={`fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-[#11110F] text-[#F4EFE5] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
//           isMenuOpen
//             ? "pointer-events-auto translate-y-0"
//             : "pointer-events-none -translate-y-full"
//         }`}
//         aria-hidden={!isMenuOpen}
//       >
//         {/* Top Bar with Close (X) Button */}
//         <div className="flex items-center justify-between px-6 py-5 md:px-12">
//           <button
//             type="button"
//             onClick={() => setIsMenuOpen(false)}
//             aria-label="Close navigation menu"
//             className="relative flex h-10 w-10 items-center justify-center text-[#F4EFE5] transition-opacity hover:opacity-70"
//           >
//             <span className="absolute h-px w-7 rotate-45 bg-current" />
//             <span className="absolute h-px w-7 -rotate-45 bg-current" />
//           </button>

//           <span className="font-serif text-xl tracking-[0.2em] text-[#DCCBB4] md:text-2xl">
//             ORIGO
//           </span>
//         </div>

//         {/* Content: Numbered Links + Single Stable Preview Image */}
//         <div className="flex flex-1 flex-col justify-between gap-8 px-6 pb-8 pt-4 md:flex-row md:items-center md:px-12 md:pb-12">
//           <nav className="flex flex-col gap-5 md:w-1/2 md:gap-7">
//             {navigationLinks.map((link, index) => {
//               const isActive =
//                 pathname === link.href ||
//                 (link.href === "/#home" && pathname === "/");
//               const isHighlighted = activeIndex === index || isActive;

//               return (
//                 <a
//                   key={link.label}
//                   href={link.href}
//                   tabIndex={isMenuOpen ? 0 : -1}
//                   onMouseEnter={() => setActiveIndex(index)}
//                   onFocus={() => setActiveIndex(index)}
//                   onClick={() => setIsMenuOpen(false)}
//                   className="group flex items-baseline gap-4 border-b border-white/10 pb-3 transition-colors duration-300 md:pb-4"
//                 >
//                   <span className="font-mono text-xs text-[#DCCBB4]/70 md:text-sm">
//                     {index + 1}
//                   </span>
//                   <span
//                     className={`font-serif text-3xl uppercase tracking-[0.08em] transition-colors duration-300 md:text-5xl ${
//                       isHighlighted
//                         ? "text-[#DCCBB4]"
//                         : "text-[#F4EFE5] group-hover:text-[#DCCBB4]"
//                     }`}
//                   >
//                     {link.label}
//                   </span>
//                 </a>
//               );
//             })}
//           </nav>

//           {/* Single Preview Image */}
//           <div className="md:w-5/12">
//             <div className="relative h-48 w-full overflow-hidden rounded-xl border border-white/10 bg-black/40 md:h-[56vh]">
//               <Image
//                 src={MENU_PREVIEW_IMAGE}
//                 alt="Origo preview"
//                 fill
//                 priority
//                 sizes="(max-width: 768px) 100vw, 42vw"
//                 className="object-cover"
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }






"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

interface NavItem {
  label: string;
  href: string;
}

const navigationLinks: NavItem[] = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/about" },
  { label: "Rooms", href: "/rooms" },
  { label: "Contact", href: "/contact" },
];

const MENU_PREVIEW_IMAGE = "/images/gallery/gallery-01.jpg";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPastFirstSection, setIsPastFirstSection] = useState(false);
  const [isOverDarkSurface, setIsOverDarkSurface] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const pathname = usePathname();
  const isHomePage = pathname === "/";

  useEffect(() => {
    const updateHeaderState = () => {
      const firstSection = document.querySelector("main > section, section");
      const threshold = firstSection
        ? Math.max(firstSection.getBoundingClientRect().height - 120, 80)
        : 120;

      setIsPastFirstSection(window.scrollY > threshold);

      const sampleY = 44;
      const sampleX = window.innerWidth >= 768 ? 140 : 110;
      const elements = document.elementsFromPoint(sampleX, sampleY);
      const target = elements.find(
        (el) => !el.closest("header") && !el.closest("#site-navigation")
      );

      let detectedDark = isHomePage && window.scrollY < threshold;
      let current: HTMLElement | null = target as HTMLElement | null;

      while (current && current !== document.body) {
        const bg = window.getComputedStyle(current).backgroundColor;
        const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
        if (match) {
          const r = Number(match[1]);
          const g = Number(match[2]);
          const b = Number(match[3]);
          const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
          if (luminance < 110) {
            detectedDark = true;
            break;
          }
          if (luminance > 180) {
            detectedDark = false;
            break;
          }
        }
        current = current.parentElement;
      }

      setIsOverDarkSurface(detectedDark);
    };

    updateHeaderState();

    window.addEventListener("scroll", updateHeaderState, { passive: true });
    window.addEventListener("resize", updateHeaderState, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateHeaderState);
      window.removeEventListener("resize", updateHeaderState);
    };
  }, [pathname, isHomePage]);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // const textColorClass = isOverDarkSurface ? "text-[#F4EFE5]" : "text-[#292923]";
const textColorClass = "text-[#DCCBB4]";
  return (
    <>
      <header className="pointer-events-none fixed left-0 top-0 z-50 w-full px-6 py-5 md:px-12">
        <nav className="relative flex items-center justify-between">
          <div className="flex items-center gap-5">
            {/* Plain Menu Bar */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMenuOpen}
              aria-controls="site-navigation"
              className={`pointer-events-auto flex h-10 w-10 flex-col items-start justify-center gap-[6px] transition-opacity duration-300 hover:opacity-70 ${textColorClass}`}
            >
              <span className="h-px w-7 bg-current" />
              <span className="h-px w-5 bg-current" />
            </button>

            {/* Plain ORIGO Wordmark (no covering, first section only) */}
            <a
              href="/#home"
              className={`font-serif text-2xl tracking-[0.22em] transition-all duration-500 md:text-3xl ${
                isPastFirstSection
                  ? "pointer-events-none -translate-y-3 opacity-0"
                  : "pointer-events-auto translate-y-0 opacity-100"
              } ${textColorClass}`}
            >
              ORIGO
            </a>
          </div>
        </nav>
      </header>

      {/* Top-Down Curtain Menu Overlay (Web + Mobile) */}
      <div
        id="site-navigation"
        className={`fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-[#11110F] text-[#F4EFE5] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isMenuOpen
            ? "pointer-events-auto translate-y-0"
            : "pointer-events-none -translate-y-full"
        }`}
        aria-hidden={!isMenuOpen}
      >
        {/* Top Bar with Close (X) Button */}
        <div className="flex items-center justify-between px-6 py-5 md:px-12">
          <button
            type="button"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close navigation menu"
            className="relative flex h-10 w-10 items-center justify-center text-[#F4EFE5] transition-opacity hover:opacity-70"
          >
            <span className="absolute h-px w-7 rotate-45 bg-current" />
            <span className="absolute h-px w-7 -rotate-45 bg-current" />
          </button>

          <span className="font-serif text-xl tracking-[0.2em] text-[#DCCBB4] md:text-2xl">
            ORIGO
          </span>
        </div>

        {/* Content: Numbered Links + Single Stable Preview Image */}
        <div className="flex flex-1 flex-col justify-between gap-8 px-6 pb-8 pt-4 md:flex-row md:items-center md:px-12 md:pb-12">
          <nav className="flex flex-col gap-5 md:w-1/2 md:gap-7">
            {navigationLinks.map((link, index) => {
              const isActive =
                pathname === link.href ||
                (link.href === "/#home" && pathname === "/");
              const isHighlighted = activeIndex === index || isActive;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  tabIndex={isMenuOpen ? 0 : -1}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => setIsMenuOpen(false)}
                  className="group flex items-baseline gap-4 border-b border-white/10 pb-3 transition-colors duration-300 md:pb-4"
                >
                  <span className="font-mono text-xs text-[#DCCBB4]/70 md:text-sm">
                    {index + 1}
                  </span>
                  <span
                    className={`font-serif text-3xl uppercase tracking-[0.08em] transition-colors duration-300 md:text-5xl ${
                      isHighlighted
                        ? "text-[#DCCBB4]"
                        : "text-[#F4EFE5] group-hover:text-[#DCCBB4]"
                    }`}
                  >
                    {link.label}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Single Preview Image */}
          <div className="md:w-5/12">
            <div className="relative h-48 w-full overflow-hidden rounded-xl border border-white/10 bg-black/40 md:h-[56vh]">
              <Image
                src={MENU_PREVIEW_IMAGE}
                alt="Origo preview"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}