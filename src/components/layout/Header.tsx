
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const pathname = usePathname();
  const isHomePage = pathname === "/";

const navigationLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/about" },
  { label: "Rooms", href: "/rooms" },
  { label: "Contact", href: "/contact" },
];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const isSolid = !isHomePage || isScrolled || isMenuOpen;

  return (
    <header
      className={`${
        isHomePage ? "fixed" : "sticky"
      } left-0 top-0 z-50 w-full px-6 py-5 transition-all duration-500 md:px-12 ${
        isSolid
          ? "bg-[#F4EFE5] text-[#292923] shadow-sm"
          : "bg-transparent text-white"
      }`}
    >
      <nav className="relative flex items-center justify-between">
        {/* ORIGO Wordmark */}
        <a
          href="/#home"
          className="relative z-50 font-serif text-2xl tracking-[0.2em] md:text-3xl"
        >
          ORIGO
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-10 text-sm md:flex">
          {navigationLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative py-2 transition-opacity duration-300 hover:opacity-60"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-[6px] md:hidden"
        >
          <span
            className={`h-px w-7 transition-all duration-300 ${
              isMenuOpen ? "translate-y-[3.5px] rotate-45 bg-[#292923]" : isSolid ? "bg-[#292923]" : "bg-white"
            }`}
          />
          <span
            className={`h-px w-7 transition-all duration-300 ${
              isMenuOpen
                ? "-translate-y-[3.5px] -rotate-45 bg-[#292923]"
                : isSolid
                  ? "bg-[#292923]"
                  : "bg-white"
            }`}
          />
        </button>
      </nav>

      {/* Mobile Navigation Overlay */}
      <div
        id="mobile-navigation"
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#F4EFE5] transition-all duration-500 md:hidden ${
          isMenuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-4 opacity-0"
        }`}
        aria-hidden={!isMenuOpen}
      >
        <div className="flex flex-col items-center gap-8">
          {navigationLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={() => setIsMenuOpen(false)}
              className="font-serif text-3xl text-[#292923] transition-colors duration-300 hover:text-[#667253]"
              style={{
                transitionDelay: isMenuOpen ? `${index * 70}ms` : "0ms",
              }}
            >
              {link.label}
            </a>
          ))}
        </div>

        <p className="absolute bottom-10 text-[10px] uppercase tracking-[0.3em] text-[#667253]">
          ORIGO WAYANAD
        </p>
      </div>
    </header>
  );
}
