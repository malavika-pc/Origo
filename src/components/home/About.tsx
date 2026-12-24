
import Image from "next/image";
export default function About() {
  return (
    <section id="about" className="bg-[#F4EFE5] px-6 py-24 md:px-16">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

        {/* Text content */}
        <div>
          <p className="mb-5 text-sm uppercase tracking-[0.3em] text-[#667253]">
            Discover Origo
          </p>

          <h2 className="mb-6 text-4xl md:text-5xl">
            A Place to Slow Down and Reconnect
          </h2>

          <p className="mb-6 leading-8 text-[#292923]/75">
            Nestled in the beautiful surroundings of Wayanad, Origo offers
            a peaceful escape where comfort, nature and warm hospitality
            come together.
          </p>

          <a
            href="/about"
            className="inline-block border-b border-[#667253] pb-2 text-sm uppercase tracking-widest text-[#667253] hover:text-[#292923]"
          >
            Discover Our Story
          </a>
        </div>

        {/* Image placeholder */}
<div className="relative min-h-[350px] overflow-hidden">
  <Image
    src="/images/hero/about-view.jpg"
    alt="Misty green mountain scenery in Wayanad"
    fill
    className="object-cover"
  />
</div>

      </div>
    </section>
  );
}
