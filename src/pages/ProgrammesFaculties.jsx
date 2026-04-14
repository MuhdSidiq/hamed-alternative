import { Helmet } from "react-helmet-async";
import PageHero from "../components/PageHero";

export default function ProgrammesFaculties() {
  const programmes = [
    { icon: "fa-book-open", title: "Academic Programmes", desc: "Rigorous Cambridge and Malaysian national programmes preparing students for global success." },
    { icon: "fa-mosque", title: "Islamic Studies", desc: "Comprehensive Islamic education integrated into daily school life and academic subjects." },
    { icon: "fa-futbol", title: "Sports & Physical Education", desc: "Diverse sports offerings including swimming, football, badminton, and basketball." },
    { icon: "fa-palette", title: "Arts & Creative Studies", desc: "Visual arts, music, and creative expression to nurture holistic development." },
    { icon: "fa-language", title: "Foreign Languages", desc: "Arabic, Mandarin, and French to prepare students for a globalised world." },
    { icon: "fa-users", title: "Co-curriculum Activities", desc: "Clubs, societies, and leadership programmes that build character beyond the classroom." },
  ];

  return (
    <>
      <Helmet>
        <title>Programmes & Faculties | Abedeen Academy</title>
        <meta name="description" content="Explore Abedeen Academy's carefully designed programmes and faculties that support student growth across academics, arts, sports, and Islamic studies." />
      </Helmet>

      <PageHero
        bgImage="/assets/DSC05467.webp"
        eyebrow="Programmes & Faculties"
        title="Carefully Designed for Growth"
        subtitle="Our programmes and faculties are thoughtfully crafted to nurture every aspect of a student's development."
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-brand-purple font-bold uppercase tracking-widest text-xs mb-3">What We Offer</p>
            <h2 className="text-3xl md:text-5xl font-semibold text-brand-navy">Our Programmes</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programmes.map((prog) => (
              <div
                key={prog.title}
                className="bg-brand-light p-8 rounded-2xl hover:-translate-y-1 transition-all duration-300 group border border-transparent hover:border-brand-purple/20"
              >
                <div className="w-12 h-12 bg-brand-purple-muted rounded-xl flex items-center justify-center mb-4 group-hover:bg-brand-purple transition-colors duration-300">
                  <i className={`fas ${prog.icon} text-brand-purple group-hover:text-white text-xl transition-colors duration-300`} />
                </div>
                <h3 className="font-semibold text-xl text-brand-navy mb-3">{prog.title}</h3>
                <p className="text-brand-gray text-sm leading-relaxed">{prog.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <a
              href="https://registration.of.abedeen.edu.my/"
              className="px-8 py-3 bg-brand-purple text-white font-semibold rounded-md hover:bg-brand-purple-dark transition shadow-sm shadow-brand-purple/30"
            >
              Enroll now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
