
"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const destinations = [
  {
    number: "01",
    name: "Pookode Lake",
    category: "Nature & Relaxation",
    description:
      "A peaceful freshwater lake surrounded by lush greenery and forest landscapes.",
    image: "/images/experiences/nature.jpg",
  },
  {
    number: "02",
    name: "Wayanad Hills",
    category: "Scenic Landscapes",
    description:
      "Discover the beautiful green hills and refreshing natural surroundings of Wayanad.",
    image: "/images/hero/about-view.jpg",
  },
  {
    number: "03",
    name: "Nature Escapes",
    category: "Explore & Discover",
    description:
      "Enjoy the region's scenic landscapes, greenery and peaceful outdoor experiences.",
    image: "/images/hero/hero-main.jpg",
  },
];

export default function AboutPage() {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const page = pageRef.current;
    if (!page) return;

    const ctx = gsap.context(() => {
      // Opening text animation
      gsap.from(".about-hero-content > *", {
        opacity: 0,
        y: 45,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        delay: 0.2,
      });

      // Section headings reveal
      gsap.utils.toArray<HTMLElement>(".about-heading").forEach((heading) => {
        gsap.from(heading, {
          scrollTrigger: {
            trigger: heading,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          opacity: 0,
          y: 45,
          duration: 0.9,
          ease: "power3.out",
        });
      });

      // Image curtain reveals
      gsap.utils.toArray<HTMLElement>(".about-image-reveal").forEach((image) => {
        gsap.from(image, {
          clipPath: "inset(0 0 100% 0)",
          duration: 1.3,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: image,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      });

      // Image parallax
      gsap.utils.toArray<HTMLElement>(".about-parallax-image").forEach((image) => {
        gsap.fromTo(
          image,
          { yPercent: -7 },
          {
            yPercent: 7,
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

      // Experience details reveal
      gsap.utils.toArray<HTMLElement>(".experience-item").forEach((item, index) => {
        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          opacity: 0,
          y: 40,
          duration: 0.8,
          delay: index * 0.12,
          ease: "power3.out",
        });
      });

      // Horizontal destination gallery
      const gallery = page.querySelector<HTMLElement>(".destination-track");
      const gallerySection = page.querySelector<HTMLElement>(".destination-section");

      if (gallery && gallerySection && window.innerWidth > 768) {
        const getDistance = () =>
          Math.max(0, gallery.scrollWidth - gallerySection.clientWidth);

        gsap.to(gallery, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: gallerySection,
            start: "top top",
            end: () => `+=${getDistance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      }

      // Closing section
      gsap.from(".about-closing-content", {
        scrollTrigger: {
          trigger: ".about-closing",
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
      });
    }, page);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <Header />

      <main ref={pageRef} className="overflow-x-clip bg-[#F4EFE5] text-[#292923]">

        {/* 01 - Opening */}
        <section className="relative flex min-h-[65vh] items-center justify-center px-6 text-center">
          <Image
            src="/images/hero/hero-main.jpg"
            alt="Origo surrounded by nature"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/45" />

          <div className="about-hero-content relative z-10 max-w-3xl text-white">
            <p className="mb-5 text-xs uppercase tracking-[0.4em]">
              Discover Origo
            </p>

            <h1 className="mb-6 font-serif text-5xl md:text-7xl">
              A Place to Belong.
            </h1>

            <p className="mx-auto max-w-xl text-base leading-8 text-white/85 md:text-lg">
              More than just a stay, a peaceful escape where nature,
              comfort and thoughtful hospitality come together.
            </p>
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
                Where Every Stay Becomes a Meaningful Experience
              </h2>

              <p className="mb-6 leading-8 text-[#292923]/75">
                Nestled amidst the beautiful landscapes of Wayanad,
                Origo offers a peaceful retreat for those looking to
                slow down and reconnect with nature.
              </p>

              <p className="leading-8 text-[#292923]/75">
                Inspired by the beauty of its surroundings and the
                warmth of thoughtful hospitality, every corner of
                Origo is designed to make your stay comfortable,
                relaxing and memorable.
              </p>
            </div>

            <div className="about-image-reveal relative h-[420px] overflow-hidden md:h-[570px]">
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

        {/* 03 - The Origo Experience */}
        <section className="bg-[#E9E2D5] px-6 py-24 md:px-16 md:py-32">
          <div className="mx-auto max-w-7xl">

            <div className="mb-16 max-w-2xl">
              <p className="mb-5 text-xs tracking-[0.3em] text-[#667253]">
                THE ORIGO EXPERIENCE
              </p>

              <h2 className="about-heading font-serif text-4xl leading-tight md:text-6xl">
                The little things make a stay special.
              </h2>

              <p className="mt-6 max-w-xl leading-8 text-[#292923]/70">
                A welcoming atmosphere, comfortable spaces and the
                freedom to enjoy your time at your own pace.
              </p>
            </div>

            <div className="grid gap-12 md:grid-cols-3">

              <div className="experience-item border-t border-[#BDB6A8] pt-7">
                <span className="mb-8 block text-sm text-[#667253]">01</span>
                <h3 className="mb-4 font-serif text-3xl">Comfort</h3>
                <p className="text-sm leading-7 text-[#292923]/70">
                  Spaces designed to help you relax, recharge and
                  feel at ease throughout your stay.
                </p>
              </div>

              <div className="experience-item border-t border-[#BDB6A8] pt-7">
                <span className="mb-8 block text-sm text-[#667253]">02</span>
                <h3 className="mb-4 font-serif text-3xl">Hospitality</h3>
                <p className="text-sm leading-7 text-[#292923]/70">
                  A warm and welcoming approach that makes every
                  guest feel at home.
                </p>
              </div>

              <div className="experience-item border-t border-[#BDB6A8] pt-7">
                <span className="mb-8 block text-sm text-[#667253]">03</span>
                <h3 className="mb-4 font-serif text-3xl">Serenity</h3>
                <p className="text-sm leading-7 text-[#292923]/70">
                  A peaceful setting where you can take a break
                  from everyday routines.
                </p>
              </div>

            </div>
          </div>
        </section>



        {/* 04 - Discover Wayanad */}
        <section className="destination-section overflow-hidden bg-[#292923] py-24 text-[#F4EFE5] md:py-28">

          <div className="mb-14 px-6 md:px-16">
            <p className="mb-5 text-xs tracking-[0.3em] text-[#C4C5A8]">
              EXPLORE THE SURROUNDINGS
            </p>

            <h2 className="about-heading font-serif text-4xl md:text-6xl">
              Discover Wayanad.
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-white/60">
              Take a moment to explore the natural beauty and
              scenic surroundings of this beautiful region.
            </p>
          </div>

          <div className="destination-track flex w-max gap-6 px-6 md:gap-8 md:px-16">
            {destinations.map((place) => (
              <article
                key={place.number}
                className="w-[78vw] max-w-[460px] flex-shrink-0 md:w-[38vw]"
              >
                <div className="about-image-reveal relative h-[340px] overflow-hidden md:h-[470px]">
                  <Image
                    src={place.image}
                    alt={place.name}
                    fill
                    sizes="(max-width: 768px) 80vw, 40vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-xs text-[#C4C5A8]">
                    {place.number} / 03
                  </span>
                  <span className="text-[10px] tracking-[0.18em] text-white/50">
                    {place.category}
                  </span>
                </div>

                <h3 className="mb-3 mt-4 font-serif text-3xl md:text-4xl">
                  {place.name}
                </h3>

                <p className="max-w-md text-sm leading-7 text-white/60">
                  {place.description}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-12 px-6 text-xs text-white/40 md:px-16">
            Sample destination content. Actual nearby attractions and distances
            should be confirmed once the hotel location is finalised.
          </p>
        </section>

        {/* 06 - Closing */}
        <section className="about-closing px-6 py-28 text-center md:px-16 md:py-36">
          <div className="about-closing-content mx-auto max-w-3xl">
            <p className="mb-6 text-xs tracking-[0.3em] text-[#667253]">
              YOUR TIME AT ORIGO
            </p>

            <h2 className="mb-7 font-serif text-4xl leading-tight md:text-6xl">
              Come for a stay.
              <br />
              Leave with memories.
            </h2>

            <p className="mx-auto mb-10 max-w-lg text-sm leading-8 text-[#292923]/65">
              Discover comfortable spaces and a welcoming atmosphere.
              We look forward to being part of your Wayanad experience.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/rooms"
                className="bg-[#667253] px-8 py-4 text-xs tracking-[0.15em] text-white transition-colors hover:bg-[#292923]"
              >
                EXPLORE OUR ROOMS
              </Link>

              <Link
                href="/contact"
                className="border border-[#667253] px-8 py-4 text-xs tracking-[0.15em] transition-colors hover:bg-[#667253] hover:text-white"
              >
                CONTACT US
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
