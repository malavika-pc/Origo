
"use client";
import Header from "@/components/layout/Header";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const roomDetails = [
  {
    number: "01",
    name: "Deluxe Room",
    subtitle: "A comfortable place to unwind.",
    description:
      "Settle into a welcoming space designed to make every moment of your stay relaxing. The Deluxe Room brings together simple comfort and a peaceful atmosphere.",
    image: "/images/rooms/deluxe-room.jpg",
    suitableFor: "Couples and individual travellers",
    roomStyle: "Warm and comfortable",
    highlights: [
      "Thoughtfully arranged interiors",
      "Comfortable sleeping space",
      "A relaxing atmosphere",
    ],
  },
  {
    number: "02",
    name: "Premium Room",
    subtitle: "A little more space. A little more comfort.",
    description:
      "Enjoy a stay with additional space and thoughtfully arranged interiors. The Premium Room offers a welcoming setting to relax after a day exploring Wayanad.",
    image: "/images/rooms/premium-room.jpg",
    suitableFor: "Guests looking for extra comfort",
    roomStyle: "Spacious and inviting",
    highlights: [
      "Additional space to relax",
      "Comfort-focused interiors",
      "A calm and welcoming setting",
    ],
  },
  {
    number: "03",
    name: "Luxury Suite",
    subtitle: "Space to make yourself at home.",
    description:
      "Discover a spacious setting designed for a more relaxed stay. With its generous layout and inviting atmosphere, the Luxury Suite offers room to slow down and enjoy your time at Origo.",
    image: "/images/rooms/luxury-suite.jpg",
    suitableFor: "Families and small groups",
    roomStyle: "Spacious and relaxing",
    highlights: [
      "Generous living space",
      "Comfortable room arrangement",
      "A welcoming atmosphere",
    ],
  },
];

export default function RoomsPage() {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const page = pageRef.current;
    if (!page) return;

    const ctx = gsap.context(() => {
      // Opening animation
      const introTimeline = gsap.timeline();

      introTimeline
        .from(".rooms-intro-label", {
          opacity: 0,
          y: 20,
          duration: 0.7,
        })
        .from(
          ".rooms-intro-title span",
          {
            opacity: 0,
            y: 65,
            duration: 1,
            stagger: 0.15,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .from(
          ".rooms-intro-description",
          {
            opacity: 0,
            y: 25,
            duration: 0.8,
          },
          "-=0.5"
        );

      // Individual room curtain reveals
      const roomSections =
        page.querySelectorAll<HTMLElement>(".room-feature");

      roomSections.forEach((section) => {
        const imageReveal = section.querySelector(
          ".room-image-reveal"
        );

        const roomImage = section.querySelector(".room-image");

        const roomText = section.querySelectorAll(
          ".room-copy-item"
        );

        if (!imageReveal || !roomImage) return;

        gsap.set(imageReveal, {
          clipPath: "inset(0 0 100% 0)",
        });

        gsap.set(roomImage, {
          scale: 1.15,
        });

        gsap.set(roomText, {
          opacity: 0,
          y: 30,
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        });

        timeline
          .to(imageReveal, {
            clipPath: "inset(0 0 0% 0)",
            duration: 1.3,
            ease: "power3.inOut",
          })
          .to(
            roomImage,
            {
              scale: 1,
              duration: 1.5,
              ease: "power2.out",
            },
            "<"
          )
          .to(
            roomText,
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.12,
              ease: "power2.out",
            },
            "-=0.7"
          );
      });

      // Final enquiry section
      gsap.from(".rooms-closing-content", {
        scrollTrigger: {
          trigger: ".rooms-closing",
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 45,
        duration: 1,
        ease: "power3.out",
      });
    }, page);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <Header />
    <main ref={pageRef} className="bg-[#F4EFE5] text-[#292923]">
      {/* Opening */}
      <section className="px-6 pb-20 pt-36 md:px-16 md:pb-28 md:pt-44">
        <div className="mx-auto max-w-7xl">
          <div className="rooms-intro-label mb-7 flex items-center gap-4">
            <span className="h-px w-12 bg-[#667253]" />
            <p className="text-xs tracking-[0.3em] text-[#667253]">
              THE ROOMS AT ORIGO
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-[1.4fr_0.6fr] md:items-end">
            <h1 className="rooms-intro-title max-w-4xl font-serif text-5xl leading-[1.08] md:text-7xl lg:text-8xl">
              <span className="block">Find your</span>
              <span className="block text-[#667253]">
                space to unwind.
              </span>
            </h1>

            <p className="rooms-intro-description max-w-sm pb-2 text-base leading-8 text-[#6C6A60]">
              Every stay deserves a space where you can slow down,
              feel comfortable and enjoy the little moments.
              Discover the rooms waiting for you at Origo.
            </p>
          </div>

          <div className="mt-16 flex items-center gap-4 border-t border-[#DCCBB4] pt-5">
            <span className="text-xs tracking-[0.2em] text-[#667253]">
              EXPLORE OUR ROOMS
            </span>
            <span className="h-px w-16 bg-[#667253]" />
            <span className="text-xs text-[#8C897D]">
              01 — 03
            </span>
          </div>
        </div>
      </section>

      {/* Individual room showcases */}
      <section className="px-6 pb-20 md:px-16 md:pb-28">
        <div className="mx-auto max-w-7xl space-y-28 md:space-y-40">
          {roomDetails.map((room, index) => (
            <article
              key={room.number}
              className="room-feature grid items-center gap-10 md:grid-cols-2 md:gap-16"
            >
              {/* Room image */}
              <div
                className={`room-image-reveal relative h-[420px] overflow-hidden bg-[#DCCBB4] md:h-[620px] ${
                  index % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="room-image object-cover"
                />

                <div className="absolute bottom-6 left-6 z-10">
                  <span className="bg-[#F4EFE5] px-4 py-2 text-xs tracking-[0.2em] text-[#292923]">
                    ROOM {room.number}
                  </span>
                </div>
              </div>

              {/* Room information */}
              <div
                className={`${
                  index % 2 === 1 ? "md:order-1" : ""
                }`}
              >
                <div className="room-copy-item mb-6 flex items-center gap-4">
                  <span className="text-sm text-[#667253]">
                    {room.number}
                  </span>
                  <span className="h-px w-12 bg-[#667253]" />
                  <span className="text-xs tracking-[0.22em] text-[#777468]">
                    ORIGO ACCOMMODATION
                  </span>
                </div>

                <h2 className="room-copy-item mb-4 font-serif text-4xl leading-tight md:text-6xl">
                  {room.name}
                </h2>

                <p className="room-copy-item mb-6 text-lg text-[#667253]">
                  {room.subtitle}
                </p>

                <p className="room-copy-item mb-9 max-w-lg text-sm leading-8 text-[#6C6A60] md:text-base">
                  {room.description}
                </p>

                {/* Room details */}
                <div className="room-copy-item grid grid-cols-2 gap-x-6 gap-y-7 border-y border-[#DCCBB4] py-7">
                  <div>
                    <p className="mb-2 text-[10px] tracking-[0.2em] text-[#8C897D]">
                      SUITABLE FOR
                    </p>
                    <p className="text-sm leading-6">
                      {room.suitableFor}
                    </p>
                  </div>

                  <div>
                    <p className="mb-2 text-[10px] tracking-[0.2em] text-[#8C897D]">
                      ROOM STYLE
                    </p>
                    <p className="text-sm leading-6">
                      {room.roomStyle}
                    </p>
                  </div>
                </div>

                {/* Highlights */}
                <div className="room-copy-item py-7">
                  <p className="mb-5 text-[10px] tracking-[0.2em] text-[#8C897D]">
                    ROOM HIGHLIGHTS
                  </p>

                  <ul className="space-y-4">
                    {room.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-center gap-3 text-sm text-[#555449]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#667253]" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="room-copy-item mt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-5 border-b border-[#667253] pb-2 text-xs tracking-[0.18em] transition-all duration-300 hover:gap-8"
                  >
                    ENQUIRE ABOUT THIS ROOM
                    <span className="text-lg">↗</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Closing enquiry section */}
      <section className="rooms-closing bg-[#292923] px-6 py-24 text-center text-[#F4EFE5] md:px-16 md:py-32">
        <div className="rooms-closing-content mx-auto max-w-3xl">
          <p className="mb-6 text-xs tracking-[0.3em] text-[#C4C5A8]">
            YOUR STAY STARTS HERE
          </p>

          <h2 className="mb-7 font-serif text-4xl leading-tight md:text-6xl">
            A comfortable stay
            <br />
            is waiting for you.
          </h2>

          <p className="mx-auto mb-10 max-w-lg text-sm leading-7 text-[#D0CFC4]">
            Have questions or planning a visit? Get in touch with
            us and let us help you plan your stay at Origo.
          </p>

          <Link
            href="/contact"
            className="inline-flex border border-[#DCCBB4] px-9 py-4 text-xs tracking-[0.2em] transition-colors duration-300 hover:bg-[#F4EFE5] hover:text-[#292923]"
          >
            MAKE AN ENQUIRY
          </Link>
        </div>
      </section>
    </main>
    </>
  );
}
