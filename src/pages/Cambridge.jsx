import { Helmet } from "react-helmet-async";
import PageHero from "../components/PageHero";

export default function Cambridge() {
  return (
    <>
      <Helmet>
        <title>Cambridge International Curriculum | Abedeen Academy</title>
        <meta name="description" content="Abedeen Academy's Cambridge curriculum offers internationally recognised qualifications from Early Years to Upper Secondary." />
      </Helmet>

      <PageHero
        bgImage="/assets/hero-international.webp"
        eyebrow="Abedeen International School"
        title="Cambridge International Education"
        subtitle="Recognised by universities in 160+ countries while staying rooted in Islamic values and Malaysian culture. Your child doesn't have to choose between global opportunity and their identity."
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
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-purple/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-purple/10 rounded-full blur-3xl pointer-events-none translate-y-1/3 -translate-x-1/4" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <p className="text-brand-purple font-bold uppercase tracking-widest text-xs mb-3">Foundational Years</p>
            <h2 className="text-4xl md:text-5xl font-semibold text-brand-navy mb-4">
              Cambridge Primary
            </h2>
            <p className="text-brand-gray text-lg">
              For primary level, Cambridge Assessment International Education (CAIE) is offered for students aged 5 – 16 years old.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-12 items-center mb-24">
            <div className="flex-1 w-full">
              <img src="/assets/DSC05255.webp" alt="Lower Primary" className="w-full rounded-3xl object-cover shadow-lg aspect-[4/3]" />
            </div>
            <div className="flex-1 space-y-6">
              <h3 className="text-3xl font-semibold text-brand-navy">
                Lower Primary <span className="block md:inline text-xl text-brand-gray font-normal">(Year 1-3)</span>
              </h3>
              <p className="text-brand-gray leading-relaxed">
                Our student-centered approach nurtures critical thinking, creativity, and communication skills from early years. Our internationally minded teachers create engaging learning experiences that build academic foundations with the global perspective needed for future success.
              </p>
              <div className="text-sm space-y-2 text-brand-gray">
                <p>
                  <span className="font-bold text-brand-navy">Subject:</span> English, Mathematics, Science, Arabic, Islamic Studies, Mandarin, Bahasa Malaysia, Physical Education, Art Computing, Global Perspectives
                </p>
                <p>
                  <span className="font-bold text-brand-navy">Examination offered:</span><br/>
                  1. English as a Second Language <br/>
                  2. Mathematics <br/>
                  3. Science
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
            <div className="flex-1 w-full">
              <img src="/assets/Image Placeholder-1.webp" alt="Upper Primary" className="w-full rounded-3xl object-cover shadow-lg aspect-[4/3]" />
            </div>
            <div className="flex-1 space-y-6">
              <h3 className="text-3xl font-semibold text-brand-navy">
                Upper Primary <span className="block md:inline text-xl text-brand-gray font-normal">(Years 4-6)</span>
              </h3>
              <p className="text-brand-gray leading-relaxed">
                Students develop analytical skills, independent learning abilities, and intercultural awareness while preparing for optional Cambridge Primary Checkpoint assessments at Year 6. These diagnostic assessments evaluate knowledge using proficiency levels 0-6, providing detailed feedback without the pressure of traditional grading.
              </p>
              <div className="text-sm space-y-2 text-brand-gray">
                <p>
                  <span className="font-bold text-brand-navy">Subject:</span> ESL/EFL, Mathematics, Science, Arabic, Islamic Studies, Mandarin, Bahasa Malaysia, Physical Education, Art, Computing, Global Perspectives
                </p>
                <p>
                  <span className="font-bold text-brand-navy">Examination offered:</span><br/>
                  1. English as a Second Language <br/>
                  2. Mathematics <br/>
                  3. Science
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="py-20 relative overflow-hidden bg-brand-light"
        style={{
          backgroundImage: "linear-gradient(#7931B408 1.5px, transparent 1.5px), linear-gradient(90deg, #7931B408 1.5px, transparent 1.5px)",
          backgroundSize: "32px 32px",
        }}
      >
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-teal-light/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <p className="text-brand-purple font-bold uppercase tracking-widest text-xs mb-3">Advanced Studies</p>
            <h2 className="text-4xl md:text-5xl font-semibold text-brand-navy mb-4">
              Cambridge Secondary
            </h2>
            <p className="text-brand-gray text-lg">
              Abedeen Secondary School is offered for students from the age of 13-17 years old where they complete their secondary education from Form 1 to Form 5.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-12 items-center mb-24">
            <div className="flex-1 w-full">
              <img src="/assets/Image Placeholder-2.webp" alt="Lower Secondary" className="w-full rounded-3xl object-cover shadow-lg aspect-[4/3]" />
            </div>
            <div className="flex-1 space-y-6">
              <h3 className="text-3xl font-semibold text-brand-navy">
                Lower Secondary <span className="block md:inline text-xl text-brand-gray font-normal">(Forms 1-3)</span>
              </h3>
              <p className="text-brand-gray leading-relaxed">
                Students explore comprehensive subject areas while our mentorship approach develops independence and leadership qualities. They may opt for the optional Pentaksiran Tingkatan 3 (PT3) assessment at age 15 (Form 3); building confidence for future success.
              </p>
              <div className="text-sm space-y-2 text-brand-gray">
                <p>
                  <span className="font-bold text-brand-navy">Subject:</span> Bahasa Malaysia, English, Mathematics, Science, Physical & Health Education, Islamic Studies, History, Geography, Design & Technology (RBT), Arabic
                </p>
                <p>
                  <span className="font-bold text-brand-navy">Examination offered:</span> Bahasa Malaysia, English, Mathematics, Science, Islamic Studies, History, Geography, Design & Technology (RBT)
                </p>
                <p>
                  <span className="font-bold text-brand-navy">Certification:</span> School certification
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
            <div className="flex-1 w-full">
              <img src="/assets/Image Placeholder-3.webp" alt="Upper Secondary" className="w-full rounded-3xl object-cover shadow-lg aspect-[4/3]" />
            </div>
            <div className="flex-1 space-y-6">
              <h3 className="text-3xl font-semibold text-brand-navy">
                Upper Secondary <span className="block md:inline text-xl text-brand-gray font-normal">(Forms 4-5)</span>
              </h3>
              <p className="text-brand-gray leading-relaxed">
                Students select from diverse subject combinations while maintaining excellence across all core areas. Sijil Peperiksaan Malaysia (SPM) is equivalent to the Cambridge IGCSE and O Level examinations which provides students with the opportunity to pursue their pre-university education at a college or university.
              </p>
              <div className="text-sm space-y-2 text-brand-gray">
                <p>
                  <span className="font-bold text-brand-navy">Subject:</span> Bahasa Malaysia*, History*, English, Mathematics, Science, Physical & Health Education, Islamic Studies, Tasawwur Islam, Physics, Additional Mathematics, Chemistry, Biology, Arabic, Business, Accounting, Economics
                </p>
                <p>
                  <span className="font-bold text-brand-navy">Examination offered:</span> Sijil Peperiksaan Malaysia (SPM)
                </p>
                <p>
                  <span className="font-bold text-brand-navy">Certification:</span> School certification
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="py-24 bg-brand-navy relative overflow-hidden flex flex-col items-center justify-center text-center px-4"
        style={{
          backgroundImage: "linear-gradient(135deg, rgba(121,49,180,0.85) 0%, rgba(26,110,138,0.85) 100%), url('/assets/CTA.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-3xl space-y-6 relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold text-white">
            Ready to begin your child's journey?
          </h2>
          <p className="text-xl text-gray-200">
            Start your application today and discover the difference that excellence in Islamic education can make.
          </p>
          <div className="pt-6">
            <a href="https://registration.of.abedeen.edu.my/" className="px-8 py-3 bg-[#D0FF00] text-brand-navy text-lg font-bold rounded-lg hover:bg-[#bce600] transition transform hover:scale-105 inline-block">
              Enrol now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
