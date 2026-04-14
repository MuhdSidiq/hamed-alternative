import { Helmet } from "react-helmet-async";
import PageHero from "../components/PageHero";

export default function AlMuhtadeen() {
  return (
    <>
      <Helmet>
        <title>Al-Muhtadeen Islamic Programme | Abedeen Academy</title>
        <meta name="description" content="Al-Muhtadeen at Abedeen Academy provides deep Quranic and Islamic studies to help students excel spiritually alongside their academics." />
      </Helmet>

      <PageHero
        bgImage="/assets/DSC05396.webp"
        eyebrow="Al-Muhtadeen"
        title="Excel Spiritually Too"
        subtitle="Al-Muhtadeen provides a comprehensive Islamic and Quranic education programme that helps students develop strong spiritual foundations alongside academic excellence."
      />

      <section
        className="py-20 relative overflow-hidden"
        style={{
          background: "#F0EAFA",
          backgroundImage: "radial-gradient(circle, rgba(121,49,180,0.09) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
        }}
      >
        <div className="absolute top-0 right-1/4 w-64 h-64 bg-brand-purple/8 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1 space-y-6">
              <p className="text-brand-purple font-bold uppercase tracking-widest text-xs">Islamic Studies</p>
              <h2 className="text-3xl md:text-5xl font-semibold text-brand-navy">Islamic Education at Its Core</h2>
              <p className="text-brand-gray leading-relaxed">
                Al-Muhtadeen is our dedicated Islamic studies programme that goes beyond the standard curriculum. It encompasses Quran recitation, memorisation, Islamic jurisprudence, and moral character education.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Quran Recitation & Tajweed",
                  "Quran Memorisation (Hifz)",
                  "Islamic Studies (Fiqh)",
                  "Arabic Language Studies",
                  "Islamic Moral Character",
                  "Seerah (Prophetic Biography)",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-brand-purple rounded-full flex items-center justify-center flex-shrink-0">
                      <i className="fas fa-check text-xs text-white" />
                    </div>
                    <span className="text-brand-navy font-medium text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <div className="pt-4">
                <a
                  href="https://registration.of.abedeen.edu.my/"
                  className="px-8 py-3 bg-brand-purple text-white font-semibold rounded-md hover:bg-brand-purple-dark transition inline-block shadow-sm shadow-brand-purple/30"
                >
                  Learn More & Enroll
                </a>
              </div>
            </div>
            <div className="flex-1">
              <img src="/assets/IMG_7110.webp" alt="Al-Muhtadeen" className="w-full rounded-3xl object-cover shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      <section
        className="py-20 relative overflow-hidden"
        style={{
          background: "#E8F4F0",
        }}
      >
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(26,110,138,0.2) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { src: "/assets/DSC05408.webp", className: "object-[center_left_60%]" }, 
              { src: "/assets/DSC05423.webp", className: "object-center" }, 
              { src: "/assets/DSC05445.webp" }
            ].map((img, i) => (
              <img key={i} src={img.src} alt="Al-Muhtadeen" className={`w-full rounded-2xl object-cover aspect-square shadow-lg ring-1 ring-white/10 hover:scale-[1.02] hover:ring-brand-purple/40 transition-all duration-300 ${img.className || ""}`} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
