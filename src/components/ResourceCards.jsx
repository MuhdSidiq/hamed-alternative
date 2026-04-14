import { Link } from "react-router-dom";

/**
 * ResourceCards — "Resources" section repeated at the bottom of most pages.
 * Props:
 *   cards   Array<{ title, description, to?, href? }>
 *           `to` for internal React Router links, `href` for external/hash links
 */
export default function ResourceCards({ cards = [] }) {
  return (
    <section
      className="py-20 relative overflow-hidden"
      style={{
        background: "#F0EAFA",
      }}
    >
      {/* Dot pattern overlay */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(121,49,180,0.5) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-purple/10 via-transparent to-brand-teal/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center relative z-10">
        <h2 className="text-4xl font-bold text-brand-navy mb-3">Resources</h2>
        <div className="w-12 h-1 bg-brand-purple-light rounded-full mb-10" />
        <div className="flex flex-col md:flex-row gap-8 w-full justify-center">
          {cards.map((card) => (
            <div
              key={card.title}
              className="bg-white/95 p-8 rounded-2xl shadow-xl w-full md:w-1/2 border border-white/20 hover:border-brand-purple/30 hover:shadow-2xl hover:shadow-brand-purple/20 group transition-all duration-300"
            >
              {/* Purple accent line */}
              <div className="w-8 h-1 bg-brand-purple rounded-full mb-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              <h3 className="text-xl font-bold text-brand-navy mb-2">{card.title}</h3>
              <p className="text-brand-gray text-sm mb-4 leading-relaxed">{card.description}</p>
              {card.to ? (
                <Link
                  to={card.to}
                  className="text-brand-purple font-bold text-sm inline-flex items-center gap-1 hover:gap-2 transition-all"
                >
                  Learn more <i className="fas fa-arrow-right text-xs" />
                </Link>
              ) : (
                <a
                  href={card.href || "#"}
                  className="text-brand-purple font-bold text-sm inline-flex items-center gap-1 hover:gap-2 transition-all"
                >
                  Learn more <i className="fas fa-arrow-right text-xs" />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

