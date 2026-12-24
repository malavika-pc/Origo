// import Image from "next/image";

// export default function BookingEnquiry() {
//   return (
//     <section
//       id="booking"
//       className="relative flex min-h-[450px] items-center justify-center overflow-hidden px-6 py-24 text-center text-[#F4EFE5] md:px-16"
//     >
//       {/* Background Image */}
//       <Image
//         src="/images/hero/enquiry-background.jpg"
//         alt="Origo Wayanad surroundings"
//         fill
//         sizes="100vw"
//         className="object-cover"
//       />

//       {/* Dark Overlay */}
//       <div className="absolute inset-0 bg-[#292923]/65" />

//       {/* Content */}
//       <div className="relative z-10 mx-auto max-w-3xl">
//         <p className="mb-5 text-sm uppercase tracking-[0.3em] text-[#DCCBB4]">
//           Plan Your Stay
//         </p>

//         <h2 className="mb-6 text-4xl md:text-5xl">
//           Your Wayanad Escape Awaits
//         </h2>

//         <p className="mx-auto mb-10 max-w-xl leading-7 text-[#F4EFE5]/80">
//           Have questions or planning a visit? Get in touch with us
//           and let us help you plan a memorable stay.
//         </p>

//         <a
//           href="/contact"
//           className="inline-block border border-[#F4EFE5] px-9 py-4 text-sm uppercase tracking-widest transition-colors hover:bg-[#F4EFE5] hover:text-[#292923]"
//         >
//           Make an Enquiry
//         </a>
//       </div>
//     </section>
//   );
// }



import Image from "next/image";

export default function BookingEnquiry() {
  return (
    <section
      id="booking"
      className="relative overflow-hidden px-6 py-20 md:px-16"
    >
      {/* Background Image */}
      <Image
        src="/images/hero/enquiry-background.jpg"
        alt="Origo Wayanad surroundings"
        fill
        sizes="100vw"
        className="object-cover"
      />

      {/* Olive-toned Overlay */}
      <div className="absolute inset-0 bg-[#292923]/65" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[1fr_1.1fr]">

        {/* Left Content */}
        <div className="max-w-lg text-[#F4EFE5]">

          <p className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-[#DCCBB4]">
            Your Stay Begins Here
          </p>

          <h2 className="mb-7 text-4xl leading-tight md:text-6xl">
            A Little Closer to Your Next Escape.
          </h2>

          <p className="max-w-md text-sm leading-8 text-[#F4EFE5]/80 md:text-base">
            Whether you are planning a peaceful getaway or
            a memorable holiday, we would love to hear from you.
            Tell us about your plans and let us help you
            make your stay special.
          </p>

          <div className="mt-10 flex items-center gap-4">
            <p className="text-sm italic text-[#DCCBB4]">
              Let's plan something memorable.
            </p>
          </div>

        </div>

        {/* Right Enquiry Panel */}
        <div className="relative">

         

          <form className="relative bg-[#F4EFE5]/95 p-6 shadow-2xl backdrop-blur-sm md:p-9">

            <div className="mb-7">
              <p className="mb-2 text-xs uppercase tracking-[0.25em] text-[#667253]">
                Enquiry
              </p>

              <h3 className="text-3xl text-[#292923]">
                Tell Us Your Plans
              </h3>

              <p className="mt-2 text-sm text-[#292923]/60">
                We'd be delighted to assist you.
              </p>
            </div>

            {/* Form Fields */}
            <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="Your phone number"
                  className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
                  Guests
                </label>
                <input
                  type="number"
                  min="1"
                  placeholder="Number of guests"
                  className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
                  Check-in
                </label>
                <input
                  type="date"
                  className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none focus:border-[#667253]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
                  Check-out
                </label>
                <input
                  type="date"
                  className="w-full border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none focus:border-[#667253]"
                />
              </div>

            </div>

            {/* Message */}
            <div className="mt-5">
              <label className="mb-2 block text-xs uppercase tracking-wider text-[#292923]/75">
                Your Message (Optional)
              </label>

              <textarea
                rows={2}
                placeholder="Any special requests?"
                className="w-full resize-none border-b border-[#DCCBB4] bg-transparent px-1 py-3 text-sm outline-none placeholder:text-[#292923]/40 focus:border-[#667253]"
              />
            </div>

            {/* Submit */}
            <button
              type="button"
              className="mx-auto mt-7 flex w-50 items-center justify-between bg-[#667253] px-6 py-4 text-xs uppercase tracking-[0.2em] text-[#F4EFE5] transition-colors hover:bg-[#292923]"
            >
              Submit Enquiry
              <span>→</span>
            </button>

          </form>



        </div>
      </div>
    </section>
  );
}
