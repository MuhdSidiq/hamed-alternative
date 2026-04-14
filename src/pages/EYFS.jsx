import { Helmet } from "react-helmet-async";
import PageHero from "../components/PageHero";

export default function EYFS() {
  return (
    <>
      <Helmet>
        <title>EYFS Early Years | Abedeen Academy</title>
        <meta name="description" content="Abedeen Academy's Early Years Foundation Stage (EYFS) programme nurtures children aged 3–6 with globally respected holistic education." />
      </Helmet>

      <PageHero
        bgImage="/assets/eyfs.webp"
        eyebrow="Early Years Foundation Stage"
        title="The Best Start for Every Child"
        subtitle="Our EYFS programme (ages 3–6) is built on the globally respected Early Years Foundation Stage framework, nurturing curiosity, creativity, and a love of learning."
        rotateBg="-3deg"
      />

      <section
        className="py-20 relative overflow-hidden"
        style={{
          background: "#F0EAFA",
          backgroundImage:
            "radial-gradient(circle, rgba(121,49,180,0.09) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
        }}
      >
        <div className="absolute top-0 left-0 w-80 h-80 bg-brand-purple/6 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row gap-12 items-center mb-20">
            <div className="flex-1">
              <p className="text-brand-purple font-bold uppercase tracking-widest text-xs mb-3">Why EYFS</p>
              <h2 className="text-3xl md:text-5xl font-semibold text-brand-navy mb-6">Why EYFS at Abedeen?</h2>
              <p className="text-brand-gray leading-relaxed mb-6">
                The Early Years Foundation Stage is a globally respected framework that sets the standards for learning and development for children aged 3–6. At Abedeen, we integrate this with Islamic values and a nurturing, family-like environment.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Play-based learning",
                  "Islamic values integration",
                  "Small class sizes",
                  "Certified early years educators",
                  "Safe & nurturing environment",
                  "Foundation for lifelong learning",
                ].map((f) => (
                  <div key={f} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-brand-purple rounded-full flex items-center justify-center flex-shrink-0">
                      <i className="fas fa-check text-xs text-white" />
                    </div>
                    <span className="text-brand-navy font-medium text-sm">{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1">
              <img src="/assets/eyfs-1.webp" alt="EYFS Students" className="w-full rounded-3xl object-cover shadow-lg" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <img src="/assets/DSC05008.webp" alt="EYFS Activities" className="w-full rounded-2xl object-cover aspect-square shadow" />
            <img src="/assets/eyfs-3.webp" alt="EYFS Classroom" className="w-full rounded-2xl object-cover aspect-square shadow" />
            <div className="bg-gradient-to-br from-brand-navy to-[#1a0a33] p-8 rounded-2xl flex flex-col justify-between text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-purple/25 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl pointer-events-none" />
              <p className="text-5xl font-bold relative z-10">
                3–6
                <br />
                <span className="text-2xl font-normal">years old</span>
              </p>
              <div className="relative z-10">
                <p className="text-lg opacity-90 mb-6">A nurturing start in a loving, Islamic environment.</p>
                <a
                  href="https://registration.of.abedeen.edu.my/"
                  className="block w-full py-3 bg-brand-purple text-white text-center font-semibold rounded hover:bg-brand-purple-dark transition"
                >
                  Enroll now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
