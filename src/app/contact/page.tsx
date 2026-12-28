import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
export default function ContactPage() {
  return (
    <>
      <Header />

      <main className="bg-[#F4EFE5] text-[#292923]">
{/* Contact Hero */}
<section className="px-6 py-16 md:px-16 md:py-24">
  <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-16">

    {/* Left Content */}
    <div className="py-6 md:py-12">

      <p className="mb-6 text-sm uppercase tracking-[0.3em] text-[#667253]">
        Get in Touch
      </p>

      <h1 className="mb-8 text-5xl leading-tight md:text-6xl lg:text-7xl">
        Every Journey Begins with a Hello.
      </h1>

      <p className="mb-10 max-w-md text-base leading-8 text-[#292923]/70">
        Whether you're planning a getaway or simply have a
        question, we'd love to hear from you. Let's make
        your experience at Origo memorable.
      </p>

      <div className="flex items-center gap-4">
        <span className="h-px w-12 bg-[#667253]" />
        <p className="text-xs uppercase tracking-[0.25em] text-[#667253]">
          Wayanad, Kerala, India
        </p>
      </div>

    </div>

    {/* Right Image */}
    <div className="relative h-[400px] md:h-[580px]">
      <Image
        src="/images/hero/about-view.jpg"
        alt="Natural surroundings of Origo Wayanad"
        fill
        priority
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>

  </div>
</section>
{/* Contact Information */}
<section className="bg-[#667253] px-6 py-20 text-[#F4EFE5] md:px-16">
  <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-2">

    <div>
      <p className="mb-5 text-sm uppercase tracking-[0.3em] text-[#DCCBB4]">
        Contact Information
      </p>

      <h2 className="mb-10 text-4xl leading-tight md:text-5xl">
        Let's Start a Conversation.
      </h2>

      <div className="space-y-8">
        <div>
          <p className="mb-2 text-sm uppercase tracking-widest text-[#DCCBB4]">
            Phone
          </p>
          <p className="text-lg">Contact number coming soon</p>
        </div>

        <div>
          <p className="mb-2 text-sm uppercase tracking-widest text-[#DCCBB4]">
            Email
          </p>
          <p className="text-lg">Email address coming soon</p>
        </div>

        <div>
          <p className="mb-2 text-sm uppercase tracking-widest text-[#DCCBB4]">
            Location
          </p>
          <p className="text-lg">Wayanad, Kerala, India</p>
        </div>
      </div>
    </div>

    <div className="flex flex-col justify-center border-t border-[#F4EFE5]/25 pt-10 md:border-l md:border-t-0 md:pl-14 md:pt-0">
      <p className="mb-6 text-sm uppercase tracking-[0.3em] text-[#DCCBB4]">
        We're Here to Help
      </p>

      <h3 className="mb-6 text-3xl leading-snug md:text-4xl">
        Every memorable stay begins with a simple hello.
      </h3>

      <p className="leading-8 text-[#F4EFE5]/80">
        Reach out to us for questions about your stay, room
        availability, directions or anything else you'd like to know.
        We'd be happy to assist you.
      </p>
    </div>

  </div>
</section>

{/* Location */}
<section className="px-6 py-24 md:px-16 md:py-32">
  <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-[0.9fr_1.1fr]">

    {/* Location Details */}
    <div>
      <p className="mb-5 text-xs tracking-[0.3em] text-[#667253]">
        FIND YOUR WAY TO ORIGO
      </p>

      <h2 className="mb-7 font-serif text-4xl leading-tight md:text-6xl">
        Somewhere in the heart of Wayanad.
      </h2>

      <p className="mb-7 leading-8 text-[#292923]/70">
        Surrounded by the green landscapes of Kerala,
        Wayanad offers a refreshing setting for a peaceful
        getaway. From scenic hills to beautiful natural
        attractions, there is plenty to discover.
      </p>

      <div className="border-y border-[#DCCBB4] py-6">
        <p className="mb-2 text-[10px] tracking-[0.25em] text-[#667253]">
          SAMPLE LOCATION
        </p>

        <p className="font-serif text-2xl">
          Kalpetta, Wayanad
        </p>

        <p className="mt-2 text-sm text-[#292923]/60">
          Kerala, India
        </p>
      </div>

      <a
        href="https://www.google.com/maps/search/?api=1&query=Kalpetta%2C+Wayanad%2C+Kerala"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex items-center gap-4 border-b border-[#667253] pb-2 text-xs tracking-[0.15em] transition-all hover:gap-7"
      >
        EXPLORE THE LOCATION
        <span className="text-lg">↗</span>
      </a>

      <p className="mt-5 text-xs text-[#8C897D]">
        Demo location only — replace with the hotel's actual address.
      </p>
    </div>

    {/* Location Image */}
    <div className="relative h-[400px] overflow-hidden md:h-[570px]">
      <Image
        src="/images/experiences/nature.jpg"
        alt="Green natural landscape in Wayanad"
        fill
        sizes="(max-width: 768px) 100vw, 60vw"
        className="object-cover"
      />

      <div className="absolute bottom-7 left-7 bg-[#F4EFE5] px-6 py-4">
        <p className="text-xs tracking-[0.2em] text-[#667253]">
          KERALA, INDIA
        </p>
        <p className="mt-1 font-serif text-2xl">
          Wayanad
        </p>
      </div>
    </div>

  </div>
</section>

{/* General Enquiry */}
<section className="bg-[#DCCBB4]/40 px-6 py-24 md:px-16">
  <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2">

    <div className="flex flex-col justify-center">
      <p className="mb-5 text-sm uppercase tracking-[0.3em] text-[#667253]">
        Send Us a Message
      </p>

      <h2 className="mb-7 text-4xl leading-tight md:text-5xl">
        Have a Question?
        <br />
        We're Listening.
      </h2>

      <p className="max-w-md leading-8 text-[#292923]/70">
        Have something you'd like to ask before your visit?
        Send us a message and our team will be happy to assist you.
      </p>
    </div>

    <div className="bg-[#F4EFE5] p-8 md:p-10">
      <form className="space-y-6">

        <div>
          <label className="mb-2 block text-sm">Your Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full border-b border-[#292923]/25 bg-transparent px-1 py-3 outline-none transition focus:border-[#667253]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm">Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full border-b border-[#292923]/25 bg-transparent px-1 py-3 outline-none transition focus:border-[#667253]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm">Subject</label>
          <input
            type="text"
            placeholder="What is your enquiry about?"
            className="w-full border-b border-[#292923]/25 bg-transparent px-1 py-3 outline-none transition focus:border-[#667253]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm">Message</label>
          <textarea
            rows={4}
            placeholder="Write your message..."
            className="w-full resize-none border-b border-[#292923]/25 bg-transparent px-1 py-3 outline-none transition focus:border-[#667253]"
          />
        </div>

        <button
          type="button"
          className="bg-[#667253] px-8 py-3 text-sm tracking-wide text-[#F4EFE5] transition hover:bg-[#292923]"
        >
          Send Message
        </button>

      </form>
    </div>

  </div>
</section>
      </main>

      <Footer />
    </>
  );
}