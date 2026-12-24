
import Image from "next/image";

const experiences = [
  {
    title: "Nature & Outdoors",
    description: "Discover the beauty of the natural surroundings.",
    image: "/images/experiences/nature.jpg",
  },
  {
    title: "Dining Experience",
    description: "Enjoy memorable moments with delicious food.",
    image: "/images/experiences/dining.jpg",
  },
  {
    title: "Relax & Unwind",
    description: "Take a break and enjoy a peaceful atmosphere.",
    image: "/images/experiences/relaxation.jpg",
  },
];

export default function Experiences() {
  return (
    <section
      id="experiences"
      className="bg-[#F4EFE5] px-6 py-24 md:px-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-14 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#667253]">
            Discover More
          </p>

          <h2 className="text-4xl md:text-5xl">
            Experiences at Origo
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#292923]/75">
            Make your stay special with moments of relaxation,
            discovery and memorable experiences.
          </p>
        </div>

        {/* Experience cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {experiences.map((experience) => (
            <div
              key={experience.title}
              className="border border-[#DCCBB4] text-center"
            >
              {/* Experience Image */}
              <div className="relative h-64">
                <Image
                  src={experience.image}
                  alt={experience.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-9">
                <h3 className="mb-4 text-2xl">
                  {experience.title}
                </h3>

                <p className="leading-7 text-[#292923]/75">
                  {experience.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
