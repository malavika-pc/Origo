
import Image from "next/image";

const rooms = [
  {
    name: "Deluxe Room",
    description: "A comfortable space designed for a relaxing stay.",
    image: "/images/rooms/deluxe-room.jpg",
  },
  {
    name: "Premium Room",
    description: "Enjoy additional comfort with thoughtfully designed interiors.",
    image: "/images/rooms/premium-room.jpg",
  },
  {
    name: "Luxury Suite",
    description: "Experience a spacious stay with a touch of luxury.",
    image: "/images/rooms/luxury-suite.jpg",
  },
];

export default function Rooms() {
  return (
    <section id="rooms" className="bg-[#DCCBB4]/40 px-6 py-24 md:px-16">
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-14 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#667253]">
            Accommodation
          </p>

          <h2 className="text-4xl md:text-5xl">
            Rooms & Suites
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#292923]/75">
            Discover thoughtfully designed spaces where you can relax,
            unwind and enjoy your stay.
          </p>
        </div>

        {/* Room cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {rooms.map((room) => (
            <div key={room.name} className="bg-[#F4EFE5]">

              {/* Room Image */}
              <div className="relative h-64">
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-7">
                <h3 className="mb-3 text-2xl">{room.name}</h3>

                <p className="mb-6 text-sm leading-7 text-[#292923]/75">
                  {room.description}
                </p>

                <a
                  href="/rooms"
                  className="border-b border-[#667253] pb-2 text-xs uppercase tracking-widest text-[#667253] hover:text-[#292923]"
                >
                  Explore Room
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
