
import Image from "next/image";

type HeroProps = {
  introStage: string;
};

export default function Hero({ introStage }: HeroProps) {
  const isVisible = introStage === "exit";

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-end overflow-hidden bg-[#292923] px-6 pb-24 pt-36 text-white md:items-center md:px-16 md:pb-16 lg:px-24"
    >
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/images/hero/intro-hotel.jpg"
          alt="Origo surrounded by the natural beauty of Wayanad"
          fill
          sizes="100vw"
          priority
          className={`object-cover ${isVisible ? "hero-image-zoom" : ""}`}
        />
      </div>

      {/* Image Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#292923]/75 via-[#292923]/40 to-[#292923]/10" />

      {/* Bottom Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#292923]/35 via-transparent to-[#292923]/10" />

      {/* Hero Content */}
      <div className="hero-content-reveal relative z-10 mx-auto w-full max-w-7xl">
        <div className="max-w-4xl">
          <p className="mb-8 text-[10px] font-medium uppercase tracking-[0.4em] text-white/80 md:text-xs">
            ORIGO · WAYANAD · KERALA
          </p>

          <h1 className="font-serif text-5xl leading-[1.12] tracking-tight sm:text-6xl md:text-7xl lg:text-[100px]">
            A Comfortable Stay,
            <br />
            A Warm Welcome
          </h1>

          <p className="mt-8 max-w-lg text-sm leading-7 text-white/80 md:text-base md:leading-8">
           Make yourself at home with a comfortable stay.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#rooms"
              className="inline-flex min-h-14 items-center justify-center bg-[#F4EFE5] px-9 text-xs font-medium uppercase tracking-[0.18em] text-[#292923] transition-colors duration-300 hover:bg-[#667253] hover:text-white"
            >
              Explore Our Stay
            </a>

            <a
              href="#booking"
              className="inline-flex min-h-14 items-center justify-center border border-white/70 px-9 text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-white hover:text-[#292923]"
            >
              Make an Enquiry
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Caption */}
      {/* <div className="absolute bottom-8 right-8 z-10 hidden text-right md:block">
        <p className="text-[10px] uppercase tracking-[0.3em] text-white/70">
          A PLACE TO FEEL AT HOME
        </p>
      </div> */}

      <style jsx>{`
        .hero-image-zoom {
          animation: heroZoom 9s ease-out both;
        }

        .hero-content-reveal {
          animation: heroReveal 1.2s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes heroZoom {
          from {
            transform: scale(1.08);
          }
          to {
            transform: scale(1);
          }
        }

        @keyframes heroReveal {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-image-zoom,
          .hero-content-reveal {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
