import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

export default function Languages() {
  const langs = [
    { name: "Arabic (AFNAS)", img: "/assets/languages-1.webp", desc: "Develop strong Arabic language skills — the language of the Quran." },
    { name: "Mandarin (HSK)", img: "/assets/languages-2.webp", desc: "Learn one of the world's most widely spoken languages." },
  ];

  return (
    <>
      <Helmet>
        <title>Foreign Languages | Abedeen Academy</title>
        <meta name="description" content="Abedeen Academy offers Arabic, Mandarin, and French language programmes to prepare students to thrive across the world." />
      </Helmet>

      <PageHero
        bgImage="/assets/IMG_7109.webp"
        eyebrow="Foreign Languages"
        title="Thrive Across the World"
        subtitle="Our foreign language programmes open doors to global opportunities and deepen cross-cultural understanding."
      />

      <section
        className="py-20 relative overflow-hidden"
        style={{
          background: "#F0EAFA",
        }}
      >
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(121,49,180,0.5) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-brand-purple/12 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <p className="text-brand-purple font-bold uppercase tracking-widest text-xs mb-3">Language Programmes</p>
            <h2 className="text-3xl md:text-5xl font-semibold text-brand-navy">Our Language Programmes</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {langs.map((lang) => (
              <div key={lang.name} className="group rounded-2xl overflow-hidden shadow-lg hover:-translate-y-1 transition-all duration-300 border border-white/10 hover:border-brand-purple/40 hover:shadow-2xl hover:shadow-brand-purple/20">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={lang.img} alt={lang.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  {/* Purple overlay on hover */}
                  <div className="absolute inset-0 bg-brand-purple/0 group-hover:bg-brand-purple/10 transition-colors duration-300" />
                </div>
                <div className="p-6 bg-white">
                  <h3 className="text-2xl font-semibold text-brand-navy mb-2">{lang.name}</h3>
                  <p className="text-brand-gray text-sm mb-4 leading-relaxed">{lang.desc}</p>
                  <Link
                    to="/academics/languages/detail"
                    className="text-brand-purple font-semibold text-sm inline-flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    Learn more <i className="fas fa-arrow-right text-xs" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <a href="https://registration.of.abedeen.edu.my/" className="px-8 py-3 bg-brand-purple text-white font-semibold rounded-md hover:bg-brand-purple-dark transition shadow-sm shadow-brand-purple/30">
              Enroll now
            </a>
          </div>
        </div>
      </section>

    </>
  );
}
