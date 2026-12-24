
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[85vh] flex items-center justify-center px-6 text-center"
    >
      {/* Background Image */}
      <Image
        src="/images/hero/hero-main.jpg"
        alt="Origo resort surrounded by the natural beauty of Wayanad"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-3xl text-white">
        <p className="mb-6 text-sm uppercase tracking-[0.4em]">
          Welcome to Origo Wayanad
        </p>

        <h1 className="mb-6 text-5xl md:text-7xl">
          Escape to Nature.
          <br />
          Stay in Comfort.
        </h1>

        <p className="mx-auto max-w-xl text-base md:text-lg text-white/85">
          Experience a peaceful stay surrounded by the beauty of Wayanad.
        </p>

       <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
  <a
    href="#rooms"
    className="w-full max-w-[260px] bg-[#667253] px-6 py-4 text-center text-sm uppercase tracking-widest text-white transition-colors hover:bg-[#292923] sm:w-auto"
  >
    Explore Our Stay
  </a>

  <a
    href="#booking"
    className="w-full max-w-[260px] whitespace-nowrap border border-white px-6 py-4 text-center text-sm uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-[#292923] sm:w-auto"
  >
    Make an Enquiry
  </a>
</div>
      </div>
    </section>
  );
}
