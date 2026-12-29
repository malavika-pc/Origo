
// "use client";

// import Header from "@/components/layout/Header";
// import Footer from "@/components/layout/Footer";
// import Image from "next/image";
// import Link from "next/link";
// import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// const destinations = [
//   {
//     number: "01",
//     name: "Pookode Lake",
//     category: "Nature & Relaxation",
//     description:
//       "A peaceful freshwater lake surrounded by lush greenery and forest landscapes.",
//     image: "/images/experiences/nature.jpg",
//   },
//   {
//     number: "02",
//     name: "Wayanad Hills",
//     category: "Scenic Landscapes",
//     description:
//       "Discover the beautiful green hills and refreshing natural surroundings of Wayanad.",
//     image: "/images/hero/about-view.jpg",
//   },
//   {
//     number: "03",
//     name: "Nature Escapes",
//     category: "Explore & Discover",
//     description:
//       "Enjoy the region's scenic landscapes, greenery and peaceful outdoor experiences.",
//     image: "/images/hero/hero-main.jpg",
//   },
// ];

// export default function AboutPage() {
//   const pageRef = useRef<HTMLElement>(null);

//   useEffect(() => {
//     gsap.registerPlugin(ScrollTrigger);

//     const page = pageRef.current;
//     if (!page) return;

//     const ctx = gsap.context(() => {
//       // Opening text animation
//       gsap.from(".about-hero-content > *", {
//         opacity: 0,
//         y: 45,
//         duration: 1,
//         stagger: 0.2,
//         ease: "power3.out",
//         delay: 0.2,
//       });

//       // Section headings reveal
//       gsap.utils.toArray<HTMLElement>(".about-heading").forEach((heading) => {
//         gsap.from(heading, {
//           scrollTrigger: {
//             trigger: heading,
//             start: "top 85%",
//             toggleActions: "play none none reverse",
//           },
//           opacity: 0,
//           y: 45,
//           duration: 0.9,
//           ease: "power3.out",
//         });
//       });

//       // Image curtain reveals
//       gsap.utils.toArray<HTMLElement>(".about-image-reveal").forEach((image) => {
//         gsap.from(image, {
//           clipPath: "inset(0 0 100% 0)",
//           duration: 1.3,
//           ease: "power3.inOut",
//           scrollTrigger: {
//             trigger: image,
//             start: "top 80%",
//             toggleActions: "play none none reverse",
//           },
//         });
//       });

//       // Image parallax
//       gsap.utils.toArray<HTMLElement>(".about-parallax-image").forEach((image) => {
//         gsap.fromTo(
//           image,
//           { yPercent: -7 },
//           {
//             yPercent: 7,
//             ease: "none",
//             scrollTrigger: {
//               trigger: image.parentElement,
//               start: "top bottom",
//               end: "bottom top",
//               scrub: true,
//             },
//           }
//         );
//       });

//       // Experience details reveal
//       gsap.utils.toArray<HTMLElement>(".experience-item").forEach((item, index) => {
//         gsap.from(item, {
//           scrollTrigger: {
//             trigger: item,
//             start: "top 85%",
//             toggleActions: "play none none reverse",
//           },
//           opacity: 0,
//           y: 40,
//           duration: 0.8,
//           delay: index * 0.12,
//           ease: "power3.out",
//         });
//       });

//       // Horizontal destination gallery
//       const gallery = page.querySelector<HTMLElement>(".destination-track");
//       const gallerySection = page.querySelector<HTMLElement>(".destination-section");

//       if (gallery && gallerySection && window.innerWidth > 768) {
//         const getDistance = () =>
//           Math.max(0, gallery.scrollWidth - gallerySection.clientWidth);

//         gsap.to(gallery, {
//           x: () => -getDistance(),
//           ease: "none",
//           scrollTrigger: {
//             trigger: gallerySection,
//             start: "top top",
//             end: () => `+=${getDistance()}`,
//             pin: true,
//             scrub: 1,
//             invalidateOnRefresh: true,
//           },
//         });
//       }

//       // Closing section
//       gsap.from(".about-closing-content", {
//         scrollTrigger: {
//           trigger: ".about-closing",
//           start: "top 75%",
//           toggleActions: "play none none reverse",
//         },
//         opacity: 0,
//         y: 50,
//         duration: 1,
//         ease: "power3.out",
//       });
//     }, page);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <>
//       <Header />

//       <main ref={pageRef} className="overflow-x-clip bg-[#F4EFE5] text-[#292923]">

//         {/* 01 - Opening */}
//         <section className="relative flex min-h-[65vh] items-center justify-center px-6 text-center">
//           <Image
//             src="/images/hero/hero-main.jpg"
//             alt="Origo surrounded by nature"
//             fill
//             priority
//             sizes="100vw"
//             className="object-cover"
//           />

//           <div className="absolute inset-0 bg-black/45" />

//           <div className="about-hero-content relative z-10 max-w-3xl text-white">
//             <p className="mb-5 text-xs uppercase tracking-[0.4em]">
//               Discover Origo
//             </p>

//             <h1 className="mb-6 font-serif text-5xl md:text-7xl">
//               A Place to Belong.
//             </h1>

//             <p className="mx-auto max-w-xl text-base leading-8 text-white/85 md:text-lg">
//               More than just a stay, a peaceful escape where nature,
//               comfort and thoughtful hospitality come together.
//             </p>
//           </div>
//         </section>

//         {/* 02 - Our Story */}
//         <section className="px-6 py-24 md:px-16 md:py-32">
//           <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2 md:gap-20">

//             <div>
//               <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#667253]">
//                 The Story of Origo
//               </p>

//               <h2 className="about-heading mb-8 font-serif text-4xl leading-tight md:text-5xl">
//                 Where Every Stay Becomes a Meaningful Experience
//               </h2>

//               <p className="mb-6 leading-8 text-[#292923]/75">
//                 Nestled amidst the beautiful landscapes of Wayanad,
//                 Origo offers a peaceful retreat for those looking to
//                 slow down and reconnect with nature.
//               </p>

//               <p className="leading-8 text-[#292923]/75">
//                 Inspired by the beauty of its surroundings and the
//                 warmth of thoughtful hospitality, every corner of
//                 Origo is designed to make your stay comfortable,
//                 relaxing and memorable.
//               </p>
//             </div>

//             <div className="about-image-reveal relative h-[420px] overflow-hidden md:h-[570px]">
//               <Image
//                 src="/images/hero/about-view.jpg"
//                 alt="Natural surroundings of Wayanad"
//                 fill
//                 sizes="(max-width: 768px) 100vw, 50vw"
//                 className="about-parallax-image scale-110 object-cover"
//               />
//             </div>

//           </div>
//         </section>

//         {/* 03 - The Origo Experience */}
//         <section className="bg-[#E9E2D5] px-6 py-24 md:px-16 md:py-32">
//           <div className="mx-auto max-w-7xl">

//             <div className="mb-16 max-w-2xl">
//               <p className="mb-5 text-xs tracking-[0.3em] text-[#667253]">
//                 THE ORIGO EXPERIENCE
//               </p>

//               <h2 className="about-heading font-serif text-4xl leading-tight md:text-6xl">
//                 The little things make a stay special.
//               </h2>

//               <p className="mt-6 max-w-xl leading-8 text-[#292923]/70">
//                 A welcoming atmosphere, comfortable spaces and the
//                 freedom to enjoy your time at your own pace.
//               </p>
//             </div>

//             <div className="grid gap-12 md:grid-cols-3">

//               <div className="experience-item border-t border-[#BDB6A8] pt-7">
//                 <span className="mb-8 block text-sm text-[#667253]">01</span>
//                 <h3 className="mb-4 font-serif text-3xl">Comfort</h3>
//                 <p className="text-sm leading-7 text-[#292923]/70">
//                   Spaces designed to help you relax, recharge and
//                   feel at ease throughout your stay.
//                 </p>
//               </div>

//               <div className="experience-item border-t border-[#BDB6A8] pt-7">
//                 <span className="mb-8 block text-sm text-[#667253]">02</span>
//                 <h3 className="mb-4 font-serif text-3xl">Hospitality</h3>
//                 <p className="text-sm leading-7 text-[#292923]/70">
//                   A warm and welcoming approach that makes every
//                   guest feel at home.
//                 </p>
//               </div>

//               <div className="experience-item border-t border-[#BDB6A8] pt-7">
//                 <span className="mb-8 block text-sm text-[#667253]">03</span>
//                 <h3 className="mb-4 font-serif text-3xl">Serenity</h3>
//                 <p className="text-sm leading-7 text-[#292923]/70">
//                   A peaceful setting where you can take a break
//                   from everyday routines.
//                 </p>
//               </div>

//             </div>
//           </div>
//         </section>



//         {/* 04 - Discover Wayanad */}
//         <section className="destination-section overflow-hidden bg-[#292923] py-24 text-[#F4EFE5] md:py-28">

//           <div className="mb-14 px-6 md:px-16">
//             <p className="mb-5 text-xs tracking-[0.3em] text-[#C4C5A8]">
//               EXPLORE THE SURROUNDINGS
//             </p>

//             <h2 className="about-heading font-serif text-4xl md:text-6xl">
//               Discover Wayanad.
//             </h2>

//             <p className="mt-5 max-w-lg text-sm leading-7 text-white/60">
//               Take a moment to explore the natural beauty and
//               scenic surroundings of this beautiful region.
//             </p>
//           </div>

//           <div className="destination-track flex w-max gap-6 px-6 md:gap-8 md:px-16">
//             {destinations.map((place) => (
//               <article
//                 key={place.number}
//                 className="w-[78vw] max-w-[460px] flex-shrink-0 md:w-[38vw]"
//               >
//                 <div className="about-image-reveal relative h-[340px] overflow-hidden md:h-[470px]">
//                   <Image
//                     src={place.image}
//                     alt={place.name}
//                     fill
//                     sizes="(max-width: 768px) 80vw, 40vw"
//                     className="object-cover transition-transform duration-700 hover:scale-105"
//                   />
//                 </div>

//                 <div className="mt-6 flex items-center justify-between">
//                   <span className="text-xs text-[#C4C5A8]">
//                     {place.number} / 03
//                   </span>
//                   <span className="text-[10px] tracking-[0.18em] text-white/50">
//                     {place.category}
//                   </span>
//                 </div>

//                 <h3 className="mb-3 mt-4 font-serif text-3xl md:text-4xl">
//                   {place.name}
//                 </h3>

//                 <p className="max-w-md text-sm leading-7 text-white/60">
//                   {place.description}
//                 </p>
//               </article>
//             ))}
//           </div>

//           <p className="mt-12 px-6 text-xs text-white/40 md:px-16">
//             Sample destination content. Actual nearby attractions and distances
//             should be confirmed once the hotel location is finalised.
//           </p>
//         </section>

//         {/* 06 - Closing */}
//         <section className="about-closing px-6 py-28 text-center md:px-16 md:py-36">
//           <div className="about-closing-content mx-auto max-w-3xl">
//             <p className="mb-6 text-xs tracking-[0.3em] text-[#667253]">
//               YOUR TIME AT ORIGO
//             </p>

//             <h2 className="mb-7 font-serif text-4xl leading-tight md:text-6xl">
//               Come for a stay.
//               <br />
//               Leave with memories.
//             </h2>

//             <p className="mx-auto mb-10 max-w-lg text-sm leading-8 text-[#292923]/65">
//               Discover comfortable spaces and a welcoming atmosphere.
//               We look forward to being part of your Wayanad experience.
//             </p>

//             <div className="flex flex-wrap justify-center gap-4">
//               <Link
//                 href="/rooms"
//                 className="bg-[#667253] px-8 py-4 text-xs tracking-[0.15em] text-white transition-colors hover:bg-[#292923]"
//               >
//                 EXPLORE OUR ROOMS
//               </Link>

//               <Link
//                 href="/contact"
//                 className="border border-[#667253] px-8 py-4 text-xs tracking-[0.15em] transition-colors hover:bg-[#667253] hover:text-white"
//               >
//                 CONTACT US
//               </Link>
//             </div>
//           </div>
//         </section>

//       </main>

//       <Footer />
//     </>
//   );
// }







"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type DetailTrailCard = {
  id: number;
  x: number;
  y: number;
  rotate: number;
  label: string;
  detail: string;
};

const stayBasics = [
  { label: "Easy Check-In", detail: "Simple, hassle-free arrival" },
  { label: "Clean & Quiet", detail: "Comfortable rooms for restful sleep" },
  { label: "Convenient Access", detail: "Well-connected base in Wayanad" },
  { label: "Local Tips", detail: "Honest help finding your way around" },
];

const pillars = [
  {
    number: "01",
    title: "Comfort",
    description:
      "Clean, quiet rooms and the essentials you need to rest well after a day of travelling.",
    note: "Restful sleep & tidy spaces",
  },
  {
    number: "02",
    title: "Clarity",
    description:
      "Straightforward hospitality with clear communication, honest pricing, and no unnecessary fuss.",
    note: "Simple booking & check-in",
  },
  {
    number: "03",
    title: "Warmth",
    description:
      "A polite, welcoming team ready to help whenever you need directions or a local recommendation.",
    note: "Friendly, unhurried support",
  },
];

const nearbyPlaces = [
  {
    number: "01",
    name: "Pookode Lake",
    category: "Nature & Relaxation",
    description:
      "A peaceful freshwater lake surrounded by greenery—an easy stop for a quiet morning or afternoon walk.",
    image: "/images/experiences/nature.jpg",
  },
  {
    number: "02",
    name: "Wayanad Hills",
    category: "Scenic Drive",
    description:
      "Take in the rolling green hills and cool air that make this region a calm break from city routines.",
    image: "/images/hero/about-view.jpg",
  },
  {
    number: "03",
    name: "Local Surroundings",
    category: "Explore at Your Pace",
    description:
      "Use Origo as a relaxed base while you visit nearby towns, viewpoints, and everyday local spots.",
    image: "/images/hero/hero-main.jpg",
  },
];

export default function AboutPage() {
  const pageRef = useRef<HTMLElement>(null);
const heroRef = useRef<HTMLElement>(null);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const trailIdRef = useRef(0);
  const itemIndexRef = useRef(0);
  const hideTimeoutRef = useRef<number | undefined>(undefined);

  const [activePlace, setActivePlace] = useState(0);
  const [detailCard, setDetailCard] = useState<DetailTrailCard | null>(null);

const spawnDetailCard = (clientX: number, clientY: number) => {
  const hero = heroRef.current;
  if (!hero) return;

  const rect = hero.getBoundingClientRect();
  const rawX = clientX - rect.left;
  const rawY = clientY - rect.top;

  if (rawX < 0 || rawY < 0 || rawX > rect.width || rawY > rect.height) {
    return;
  }

  const prev = lastPosRef.current;
  if (prev && Math.hypot(rawX - prev.x, rawY - prev.y) < 125) return;
  lastPosRef.current = { x: rawX, y: rawY };

  // Keep inside the entire hero image frame without edge clipping
  const padX = Math.min(145, rect.width / 2);
  const padY = Math.min(95, rect.height / 2);
  const x = Math.min(Math.max(rawX, padX), Math.max(padX, rect.width - padX));
  const y = Math.min(Math.max(rawY, padY), Math.max(padY, rect.height - padY));

  const id = ++trailIdRef.current;
  const item = stayBasics[itemIndexRef.current % stayBasics.length];
  itemIndexRef.current += 1;

  const rotate = Number((Math.random() * 10 - 5).toFixed(1));

  setDetailCard({
    id,
    x,
    y,
    rotate,
    label: item.label,
    detail: item.detail,
  });

  if (hideTimeoutRef.current) {
    window.clearTimeout(hideTimeoutRef.current);
  }

  hideTimeoutRef.current = window.setTimeout(() => {
    setDetailCard((curr) => (curr?.id === id ? null : curr));
  }, 1150);
};

  useEffect(() => {
    return () => {
      if (hideTimeoutRef.current) {
        window.clearTimeout(hideTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const page = pageRef.current;
    if (!page) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-hero-img",
        { scale: 1.08 },
        { scale: 1, duration: 1.6, ease: "power2.out" }
      );

      gsap.from(".about-hero-content > *", {
        opacity: 0,
        y: 36,
        duration: 0.9,
        stagger: 0.16,
        ease: "power3.out",
        delay: 0.15,
      });

      gsap.utils.toArray<HTMLElement>(".about-heading").forEach((heading) => {
        gsap.from(heading, {
          scrollTrigger: {
            trigger: heading,
            start: "top 86%",
            toggleActions: "play none none reverse",
          },
          opacity: 0,
          y: 36,
          duration: 0.85,
          ease: "power3.out",
        });
      });

      gsap.utils.toArray<HTMLElement>(".about-image-reveal").forEach((image) => {
        gsap.from(image, {
          clipPath: "inset(0 0 100% 0)",
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: image,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        });
      });

      gsap.utils
        .toArray<HTMLElement>(".about-parallax-image")
        .forEach((image) => {
          gsap.fromTo(
            image,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: image.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });

      gsap.utils
        .toArray<HTMLElement>(".experience-item")
        .forEach((item, index) => {
          gsap.from(item, {
            scrollTrigger: {
              trigger: item,
              start: "top 86%",
              toggleActions: "play none none reverse",
            },
            opacity: 0,
            y: 32,
            duration: 0.75,
            delay: index * 0.1,
            ease: "power3.out",
          });
        });

      gsap.utils.toArray<HTMLElement>(".place-chapter").forEach((el, idx) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActivePlace(idx),
          onEnterBack: () => setActivePlace(idx),
        });
      });

      gsap.from(".about-closing-content", {
        scrollTrigger: {
          trigger: ".about-closing",
          start: "top 78%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: "power3.out",
      });
    }, page);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <Header />

      <main ref={pageRef} className="overflow-x-clip bg-[#F4EFE5] text-[#292923]">
        {/* 01 - Opening Hero with Single Non-Stacking Cursor Detail Pop */}
<section
  ref={heroRef}
  onMouseMove={(e) => spawnDetailCard(e.clientX, e.clientY)}
  onMouseLeave={() => {
    lastPosRef.current = null;
    setDetailCard(null);
  }}
  className="relative flex min-h-[84vh] items-center justify-center overflow-hidden px-6 text-center"
>
  <div className="about-hero-img absolute inset-0">
    <Image
      src="/images/hero/hero-main.jpg"
      alt="Origo surroundings in Wayanad"
      fill
      priority
      sizes="100vw"
      className="object-cover"
    />
  </div>

  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/45 to-black/65" />

  {/* Full-hero cursor detail pop (single card, no stacking) */}
  {detailCard && (
    <div
      key={detailCard.id}
      className="origo-detail-pop pointer-events-none absolute z-30 max-w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-[#DCCBB4]/55 bg-[#181815]/95 px-4 py-2.5 text-left text-[#F4EFE5] shadow-2xl backdrop-blur-sm"
      style={{
        left: `${detailCard.x}px`,
        top: `${detailCard.y}px`,
        ["--detail-rotate" as string]: `${detailCard.rotate}deg`,
      }}
    >
      <p className="font-serif text-sm text-[#DCCBB4] sm:text-base">
        {detailCard.label}
      </p>
      <p className="text-[11px] leading-4 text-white/85">
        {detailCard.detail}
      </p>
    </div>
  )}

  <div className="about-hero-content relative z-20 flex w-full max-w-5xl flex-col items-center text-white">
    <p className="mb-4 text-xs uppercase tracking-[0.4em] text-[#DCCBB4]">
      About Origo
    </p>

    <h1 className="select-none font-serif text-6xl font-bold uppercase tracking-[0.14em] text-white/95 sm:text-8xl md:text-[128px] md:leading-none">
      ORIGO
    </h1>

    <p className="mt-5 max-w-xl text-base leading-8 text-white/85 md:text-lg">
      A calm base in Wayanad—move across the image to reveal check-in,
      comfort, access, and local basics.
    </p>
  </div>

  <div className="pointer-events-none absolute bottom-7 left-6 z-20 hidden text-[10px] uppercase tracking-[0.3em] text-white/70 md:left-16 md:block">
    Wayanad · Kerala
  </div>

  <div className="pointer-events-none absolute bottom-7 left-1/2 z-20 -translate-x-1/2 text-[10px] uppercase tracking-[0.32em] text-white/75">
    Scroll to read ↓
  </div>
</section>
        {/* 02 - Our Story */}
        <section className="px-6 py-24 md:px-16 md:py-32">
          <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2 md:gap-20">
            <div>
              <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#667253]">
                The Story of Origo
              </p>

              <h2 className="about-heading mb-8 font-serif text-4xl leading-tight md:text-5xl">
                Simple Stays, Done Well.
              </h2>

              <p className="mb-6 leading-8 text-[#292923]/75">
                Set amidst the greenery of Wayanad, Origo is built around a
                simple idea: when you travel, you want a clean room, a peaceful
                night&apos;s sleep, and people who make you feel welcome.
              </p>

              <p className="leading-8 text-[#292923]/75">
                Whether you are here for a weekend break, a family trip, or a
                short stopover, we focus on keeping everything comfortable,
                tidy, and easy from check-in to check-out.
              </p>
            </div>

            <div className="about-image-reveal relative h-[420px] overflow-hidden rounded-sm md:h-[560px]">
              <Image
                src="/images/hero/about-view.jpg"
                alt="Natural surroundings of Wayanad"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="about-parallax-image scale-110 object-cover"
              />
            </div>
          </div>
        </section>

        {/* 03 - What Matters to Us */}
        <section className="bg-[#E9E2D5] px-6 py-24 md:px-16 md:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="mb-16 max-w-2xl">
              <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#667253]">
                What We Focus On
              </p>

              <h2 className="about-heading font-serif text-4xl leading-tight md:text-6xl">
                The basics that make a stay feel right.
              </h2>
            </div>

            <div className="grid gap-12 md:grid-cols-3">
              {pillars.map((pillar) => (
                <div
                  key={pillar.number}
                  className="experience-item group relative overflow-hidden border-t border-[#BDB6A8] pt-8"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-2 right-0 select-none font-serif text-7xl text-[#667253]/10 transition-colors duration-500 group-hover:text-[#667253]/20"
                  >
                    {pillar.number}
                  </span>

                  <span className="mb-6 block text-xs uppercase tracking-[0.25em] text-[#667253]">
                    {pillar.number}
                  </span>

                  <h3 className="mb-4 font-serif text-3xl text-[#292923]">
                    {pillar.title}
                  </h3>

                  <p className="text-sm leading-7 text-[#292923]/70">
                    {pillar.description}
                  </p>

                  <p className="mt-6 border-t border-[#BDB6A8]/50 pt-4 text-[10px] uppercase tracking-[0.25em] text-[#667253]">
                    {pillar.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04 - Neighborhood Notes (Sticky Chapter Layout) */}
        <section className="bg-[#292923] px-6 py-24 text-[#F4EFE5] md:px-16 md:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="mb-16 max-w-2xl">
              <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#C4C5A8]">
                Neighborhood Notes
              </p>

              <h2 className="about-heading font-serif text-4xl md:text-6xl">
                Around Wayanad.
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-7 text-white/65">
                A few places worth keeping on your list while you&apos;re in the
                area.
              </p>
            </div>

            <div className="grid items-start gap-12 md:grid-cols-12 md:gap-16">
              <div className="md:sticky md:top-28 md:col-span-6">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[180px] rounded-b-sm bg-[#1F1F1A]">
                  {nearbyPlaces.map((place, idx) => (
                    <Image
                      key={place.number}
                      src={place.image}
                      alt={place.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 45vw"
                      className={`object-cover transition-all duration-700 ${
                        idx === activePlace
                          ? "scale-100 opacity-100"
                          : "scale-105 opacity-0"
                      }`}
                    />
                  ))}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  <p className="absolute bottom-5 left-6 text-[10px] uppercase tracking-[0.28em] text-[#DCCBB4]">
                    {nearbyPlaces[activePlace].number} ·{" "}
                    {nearbyPlaces[activePlace].name}
                  </p>
                </div>
              </div>

              <div className="flex flex-col divide-y divide-white/15 md:col-span-6">
                {nearbyPlaces.map((place, idx) => {
                  const isActive = idx === activePlace;
                  return (
                    <button
                      key={place.number}
                      type="button"
                      onClick={() => setActivePlace(idx)}
                      onMouseEnter={() => setActivePlace(idx)}
                      className={`place-chapter py-10 text-left transition-opacity duration-300 md:py-16 ${
                        isActive ? "opacity-100" : "opacity-50 hover:opacity-80"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs tracking-[0.25em] text-[#C4C5A8]">
                          {place.number} / 03
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-white/55">
                          {place.category}
                        </span>
                      </div>

                      <h3 className="mb-4 mt-5 font-serif text-3xl text-white md:text-5xl">
                        {place.name}
                      </h3>

                      <p className="max-w-md text-sm leading-7 text-white/70 md:text-base">
                        {place.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="mt-14 text-xs text-white/40">
              Sample destination content. Actual nearby attractions and
              distances should be confirmed once the hotel location is
              finalised.
            </p>
          </div>
        </section>

        {/* 05 - Closing */}
        <section className="about-closing px-6 py-28 text-center md:px-16 md:py-36">
          <div className="about-closing-content mx-auto max-w-3xl">
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#667253]">
              Your Stay at Origo
            </p>

            <h2 className="mb-7 font-serif text-4xl leading-tight md:text-6xl">
              A calm base for your trip.
            </h2>

            <p className="mx-auto mb-10 max-w-lg text-sm leading-8 text-[#292923]/65">
              Take a look at our rooms or reach out with any questions about
              availability and check-in details.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/rooms"
                className="bg-[#667253] px-8 py-4 text-xs uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#292923]"
              >
                Explore Our Rooms
              </Link>

              <Link
                href="/contact"
                className="border border-[#667253] px-8 py-4 text-xs uppercase tracking-[0.15em] transition-colors hover:bg-[#667253] hover:text-white"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <style jsx global>{`
        .origo-detail-pop {
          animation: origoDetailPop 1000ms cubic-bezier(0.22, 1, 0.36, 1)
            forwards;
        }

        @keyframes origoDetailPop {
          0% {
            opacity: 0;
            transform: translate(-50%, -35%) scale(0.8)
              rotate(calc(var(--detail-rotate) * 1.4));
          }
          20% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1)
              rotate(var(--detail-rotate));
          }
          75% {
            opacity: 1;
            transform: translate(-50%, -55%) scale(1.02)
              rotate(var(--detail-rotate));
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -68%) scale(0.94)
              rotate(calc(var(--detail-rotate) * 0.6));
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .origo-detail-pop {
            animation: none !important;
            opacity: 0 !important;
          }
        }
      `}</style>
    </>
  );
}