
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
export default function AboutPage() {
  return (
    <>
      <Header />

     
<main className="bg-[#F4EFE5] text-[#292923]">
  {/* About Hero */}
  <section className="relative flex min-h-[65vh] items-center justify-center px-6 text-center">
    <Image
      src="/images/hero/hero-main.jpg"
      alt="Origo Wayanad surrounded by nature"
      fill
      priority
      className="object-cover"
    />

    <div className="absolute inset-0 bg-black/45" />

    <div className="relative z-10 max-w-3xl text-white">
      <p className="mb-5 text-sm uppercase tracking-[0.4em]">
        Discover Origo
      </p>

      <h1 className="mb-6 text-5xl md:text-7xl">
        A Place to Belong.
      </h1>

      <p className="mx-auto max-w-xl text-base leading-8 text-white/85 md:text-lg">
        More than just a stay, a peaceful escape where nature,
        comfort and thoughtful hospitality come together.
      </p>
    </div>
  </section>
</main>


      <Footer />
    </>
  );
}
