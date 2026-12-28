
"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const stayDetails = [
  {
    label: "CHECK-IN",
    value: "02:00 PM",
    position: "card-one",
    rotation: "-4deg",
  },
  {
    label: "CHECK-OUT",
    value: "11:00 AM",
    position: "card-two",
    rotation: "3deg",
  },
  {
    label: "RECEPTION",
    value: "24 HOURS",
    position: "card-three",
    rotation: "-3deg",
  },
  {
    label: "PARKING",
    value: "AVAILABLE",
    position: "card-four",
    rotation: "4deg",
  },
  {
    label: "WI-FI",
    value: "AVAILABLE",
    position: "card-five",
    rotation: "-2deg",
  },
];

export default function StayAtGlance() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".stay-card");

      const directions = [
        { x: -180, y: -100 },
        { x: 0, y: -150 },
        { x: 160, y: -100 },
        { x: 180, y: 100 },
        { x: 0, y: 150 },
      ];

      gsap.set(".stay-heading", {
        opacity: 0,
        scale: 0.75,
      });

      cards.forEach((card, index) => {
        gsap.set(card, {
          opacity: 0,
          x: directions[index].x,
          y: directions[index].y,
          rotation: 0,
        });
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });

      timeline.to(".stay-heading", {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "power3.out",
      });

      cards.forEach((card, index) => {
        timeline.to(
          card,
          {
            opacity: 1,
            x: 0,
            y: 0,
            rotation: stayDetails[index].rotation,
            duration: 1,
            ease: "back.out(1.5)",
          },
          index === 0 ? "-=0.3" : "-=0.65"
        );
      });

      // Gentle floating movement after the entrance animation.
      cards.forEach((card, index) => {
        gsap.to(card, {
          y: index % 2 === 0 ? -9 : 9,
          duration: 2 + index * 0.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1.5 + index * 0.15,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[850px] items-center justify-center overflow-hidden bg-[#292923] px-5 py-20 md:min-h-[750px] md:px-10"
    >
      {/* Background image */}
      <Image
        src="/images/hero/hero-main.jpg"
        alt="Origo hotel surroundings"
        fill
        sizes="100vw"
        className="object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#101710]/65" />

      {/* Central heading */}
      <div className="stay-heading relative z-10 max-w-3xl text-center">
        <p className="mb-5 text-xs tracking-[0.4em] text-[#DCCBB4]">
          EVERYTHING YOU NEED TO KNOW
        </p>

        <h2 className="font-serif text-5xl font-bold leading-[1.05] text-[#F4EFE5] md:text-7xl lg:text-8xl">
          YOUR STAY
          <br />
          AT A GLANCE
        </h2>
      </div>

      {/* Floating information cards */}
      {stayDetails.map((detail) => (
        <div
          key={detail.label}
          className={`stay-card ${detail.position} absolute z-20 w-[155px] rounded-2xl bg-[#C8D9AD] p-5 text-[#174B31] shadow-xl md:w-[190px] md:p-6`}
        >
          <p className="mb-3 text-xs font-bold tracking-[0.15em] md:text-sm">
            {detail.label}
          </p>

          <p className="text-xl font-bold leading-tight md:text-2xl">
            {detail.value}
          </p>
        </div>
      ))}

      <style jsx>{`
        .card-one {
          top: 15%;
          left: 5%;
        }

        .card-two {
          top: 12%;
          left: 30%;
        }

        .card-three {
          top: 14%;
          right: 7%;
        }

        .card-four {
          bottom: 13%;
          right: 12%;
        }

        .card-five {
          bottom: 12%;
          left: 15%;
        }

        @media (max-width: 767px) {
          .stay-heading {
            margin-top: -40px;
          }

          .card-one {
            top: auto;
            left: 5%;
            bottom: 34%;
          }

          .card-two {
            top: auto;
            left: auto;
            right: 5%;
            bottom: 34%;
          }

          .card-three {
            top: auto;
            right: 5%;
            bottom: 17%;
          }

          .card-four {
            right: auto;
            left: 5%;
            bottom: 17%;
          }

          .card-five {
            bottom: 3%;
            left: 50%;
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
