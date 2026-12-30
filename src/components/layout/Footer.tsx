
// export default function Footer() {
//   return (
//     <footer className="bg-[#292923] px-6 py-14 text-[#F4EFE5] md:px-16">
//       <div className="mx-auto max-w-7xl">

//         <div className="grid gap-10 md:grid-cols-3">

//           {/* Branding */}
//           <div>
//             <h2 className="mb-4 text-3xl tracking-[0.2em]">
//               ORIGO
//             </h2>

//             <p className="max-w-xs text-sm leading-7 text-[#F4EFE5]/70">
//               A memorable stay surrounded by the beauty of Wayanad.
//             </p>
//           </div>

//           {/* Quick links */}
//           <div>
//             <h3 className="mb-5 text-lg">Quick Links</h3>

//             <div className="flex flex-col gap-3 text-sm text-[#F4EFE5]/70">
//               <a href="#home" className="hover:text-white">Home</a>
//               <a href="#about" className="hover:text-white">About</a>
//               <a href="#rooms" className="hover:text-white">Rooms</a>
//               <a href="#experiences" className="hover:text-white">Experiences</a>
//               <a href="#gallery" className="hover:text-white">Gallery</a>
//               <a href="#booking" className="hover:text-white">Enquiry</a>
//             </div>
//           </div>

//           {/* Contact */}
//           <div>
//             <h3 className="mb-5 text-lg">Get in Touch</h3>

//             <p className="text-sm leading-7 text-[#F4EFE5]/70">
//               Origo Wayanad
//             </p>

//             <p className="mt-2 text-sm leading-7 text-[#F4EFE5]/70">
//               Contact details coming soon.
//             </p>
//           </div>

//         </div>

//         {/* Copyright */}
//         <div className="mt-12 border-t border-[#F4EFE5]/20 pt-6 text-center">
//           <p className="text-xs text-[#F4EFE5]/60">
//             © {new Date().getFullYear()} Origo Wayanad. All rights reserved.
//           </p>
//         </div>

//       </div>
//     </footer>
//   );
// }



export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#292923] px-6 py-9 text-[#F4EFE5] md:px-16 md:py-10">
      {/* Moving Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 select-none overflow-hidden"
      >
        <div className="origo-footer-marquee flex w-max items-center whitespace-nowrap font-serif text-[84px] font-bold uppercase tracking-[0.28em] text-[#F4EFE5]/[0.045] md:text-[136px]">
          <span className="mx-10">ORIGO</span>
          <span className="mx-10">ORIGO</span>
          <span className="mx-10">ORIGO</span>
          <span className="mx-10">ORIGO</span>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {/* Branding */}
          <div>
            <h2 className="mb-2 text-2xl tracking-[0.2em]">ORIGO</h2>

            <p className="max-w-xs text-xs leading-6 text-[#F4EFE5]/70">
              A memorable stay surrounded by the beauty of Wayanad.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-3 text-sm uppercase tracking-[0.16em] text-[#DCCBB4]">
              Quick Links
            </h3>

            <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-[#F4EFE5]/75">
              <a href="#home" className="hover:text-white">
                Home
              </a>
              <a href="#about" className="hover:text-white">
                About
              </a>
              <a href="#rooms" className="hover:text-white">
                Rooms
              </a>
              <a href="#experiences" className="hover:text-white">
                Experiences
              </a>
              <a href="#gallery" className="hover:text-white">
                Gallery
              </a>
              <a href="#booking" className="hover:text-white">
                Enquiry
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-3 text-sm uppercase tracking-[0.16em] text-[#DCCBB4]">
              Get in Touch
            </h3>

            <p className="text-xs leading-6 text-[#F4EFE5]/70">Origo Wayanad</p>

            <p className="mt-1 text-xs leading-6 text-[#F4EFE5]/70">
              Contact details coming soon.
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-7 border-t border-[#F4EFE5]/15 pt-4 text-center">
          <p className="text-[11px] text-[#F4EFE5]/60">
            © {new Date().getFullYear()} Origo Wayanad. All rights reserved.
          </p>
        </div>
      </div>

      <style jsx>{`
        .origo-footer-marquee {
          animation: origoFooterMarquee 28s linear infinite;
          will-change: transform;
        }

        @keyframes origoFooterMarquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .origo-footer-marquee {
            animation: none;
          }
        }
      `}</style>
    </footer>
  );
}