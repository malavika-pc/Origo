
export default function Footer() {
  return (
    <footer className="bg-[#292923] px-6 py-14 text-[#F4EFE5] md:px-16">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-10 md:grid-cols-3">

          {/* Branding */}
          <div>
            <h2 className="mb-4 text-3xl tracking-[0.2em]">
              ORIGO
            </h2>

            <p className="max-w-xs text-sm leading-7 text-[#F4EFE5]/70">
              A memorable stay surrounded by the beauty of Wayanad.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-5 text-lg">Quick Links</h3>

            <div className="flex flex-col gap-3 text-sm text-[#F4EFE5]/70">
              <a href="#home" className="hover:text-white">Home</a>
              <a href="#about" className="hover:text-white">About</a>
              <a href="#rooms" className="hover:text-white">Rooms</a>
              <a href="#experiences" className="hover:text-white">Experiences</a>
              <a href="#gallery" className="hover:text-white">Gallery</a>
              <a href="#booking" className="hover:text-white">Enquiry</a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-lg">Get in Touch</h3>

            <p className="text-sm leading-7 text-[#F4EFE5]/70">
              Origo Wayanad
            </p>

            <p className="mt-2 text-sm leading-7 text-[#F4EFE5]/70">
              Contact details coming soon.
            </p>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-[#F4EFE5]/20 pt-6 text-center">
          <p className="text-xs text-[#F4EFE5]/60">
            © {new Date().getFullYear()} Origo Wayanad. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
