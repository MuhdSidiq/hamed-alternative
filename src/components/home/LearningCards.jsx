import { Link } from "react-router-dom";

const cards = [
  { img: "/assets/index-1.webp", label: "EARLY YEARS", title: "EYFS (3–6 years old)", link: "/academics/eyfs" },
  { img: "/assets/index-2.webp", label: "PRIMARY & SECONDARY", title: "International (5–16 years old)", link: "/academics/cambridge" },
  { img: "/assets/index-3.webp", label: "PRIMARY & SECONDARY", title: "Private (7–17 years old)", link: "/academics/malaysian" },
];

export default function LearningCards() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{
        background: "#ffffff",
        backgroundImage:
          "radial-gradient(circle, rgba(121,49,180,0.07) 1.5px, transparent 1.5px)",
        backgroundSize: "30px 30px",
      }}
    >
      {/* Soft purple glow top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-1 bg-gradient-to-r from-transparent via-brand-purple/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-md:text-left md:text-center mb-12">
          <p className="text-brand-purple font-bold uppercase tracking-widest text-xs mb-3">
            Our Programmes
          </p>
          <h2 className="text-3xl md:text-5xl font-semibold text-brand-navy mb-4">
            Learning at Abedeen Academy
          </h2>
          <p className="text-lg text-brand-gray max-w-2xl mx-auto">
            We believe that every child's journey is unique. Join thousands of other parents
            co-creating their children's dream big roadmaps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {cards.map((card, index) => (
  <div key={card.title} className="relative rounded-2xl overflow-hidden aspect-[10/14] group shadow-lg hover:shadow-2xl hover:shadow-brand-purple/20 transition-all duration-500">
    <img
      className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${
        index === 0 ? "object-left" : ""
      }`}
      src={card.img}
      alt={card.title}
    />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end text-white">
                {/* Label badge */}
                <div className="absolute top-4 left-4 bg-brand-purple/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-2">
                  {card.label} <i className="fas fa-lock text-[10px]" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">{card.title}</h3>
                <div className="flex gap-3">
                  <a
                    href="https://registration.of.abedeen.edu.my/"
                    className="px-4 py-2 bg-brand-purple text-white font-semibold rounded-lg text-sm hover:bg-brand-purple-dark transition"
                  >
                    Enroll now
                  </a>
                  <Link
                    to={card.link}
                    className="px-4 py-2 border-2 border-white text-white font-semibold rounded-lg text-sm hover:bg-white/10 transition"
                  >
                    Explore More
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

