import { Helmet } from "react-helmet-async";
import PageHero from "../components/PageHero";

export default function Malaysian() {
  return (
    <>
      <Helmet>
        <title>Malaysian National Curriculum | Abedeen Academy</title>
        <meta name="description" content="Abedeen Academy's Malaysian curriculum offers a student-centred approach aligned with national standards." />
      </Helmet>

      <PageHero
        bgImage="/assets/DSC05385.webp"
        eyebrow="Abedeen Private School"
        title="Malaysian National Curriculum Excellence"
        subtitle="We provide personalised attention in small classes where every child receives individual support to reach their full potential. Our curriculum is endorsed by the Malaysian Ministry of Education (MOE)."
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
        <div className="absolute top-0 left-0 w-96 h-96 bg-brand-purple/10 rounded-full blur-3xl pointer-events-none -translate-x-1/3 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-teal-light/10 rounded-full blur-3xl pointer-events-none translate-x-1/3 translate-y-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <p className="text-brand-purple font-bold uppercase tracking-widest text-xs mb-3">Foundational Years</p>
            <h2 className="text-4xl md:text-5xl font-semibold text-brand-navy mb-4">
              Primary School (KSSR, 6-Year Course)
            </h2>
            <p className="text-brand-gray text-lg">
              Abedeen Primary School is offered for students from the age of 7-12 years old where they complete their primary education from Year 1 to Year 6.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-12 items-center mb-24">
            <div className="flex-1 w-full">
              <img src="/assets/DSC03379.webp" alt="Lower Primary" className="w-full rounded-3xl object-cover shadow-lg aspect-[4/3]" />
            </div>
            <div className="flex-1 space-y-6">
              <h3 className="text-3xl font-semibold text-brand-navy">
                Lower Primary (Standards 1-3)
              </h3>
              <p className="text-brand-gray leading-relaxed">
                This curriculum prioritises the essential "4M" skills - reading, writing, arithmetic, and listening. The approach ensures your child masters basic skills while developing the moral foundation that will guide their educational journey for years to come.
              </p>
              <div className="text-sm space-y-2 text-brand-gray">
                <p>
                  <span className="font-bold text-brand-navy">Subject:</span> Bahasa Malaysia, English, Mathematics, Physical & Health Education, Islamic Studies, Arabic, Mandarin, Art
                </p>
                <p>
                  <span className="font-bold text-brand-navy">Examination offered:</span> School-based examination
                </p>
                <p>
                  <span className="font-bold text-brand-navy">Certification:</span> School certification
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
            <div className="flex-1 w-full">
              <img src="/assets/Container Image-1.webp" alt="Upper Primary" className="w-full rounded-3xl object-cover shadow-lg aspect-[4/3]" />
            </div>
            <div className="flex-1 space-y-6">
              <h3 className="text-3xl font-semibold text-brand-navy">
                Upper Primary (Standards 4-6)
              </h3>
              <p className="text-brand-gray leading-relaxed">
                Students tackle complex subjects while maintaining excellence in core areas. This curriculum develops critical thinking, creative and innovative skills as your child prepare for Ujian Penilaian Sekolah Rendah (UPSR).
              </p>
              <div className="text-sm space-y-2 text-brand-gray">
                <p>
                  <span className="font-bold text-brand-navy">Subject:</span> Bahasa Malaysia, English, Mathematics, Physical & Health Education, Islamic Studies, History, Arabic, Design & Technology (RBT), Mandarin, Art
                </p>
                <p>
                  <span className="font-bold text-brand-navy">Examination offered:</span> School-based examination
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
        className="py-20 relative overflow-hidden bg-brand-light"
        style={{
          backgroundImage: "linear-gradient(#7931B408 1.5px, transparent 1.5px), linear-gradient(90deg, #7931B408 1.5px, transparent 1.5px)",
          backgroundSize: "32px 32px",
        }}
      >
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-purple/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <p className="text-brand-purple font-bold uppercase tracking-widest text-xs mb-3">Advanced Studies</p>
            <h2 className="text-4xl md:text-5xl font-semibold text-brand-navy mb-4">
              Secondary School (KSSM, 5-Year Course)
            </h2>
            <p className="text-brand-gray text-lg">
              Abedeen Secondary School is offered for students from the age of 13-17 years old where they complete their secondary education from Form 1 to Form 5.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-12 items-center mb-24">
            <div className="flex-1 w-full">
              <img src="/assets/Container Image-2.webp" alt="Lower Secondary" className="w-full rounded-3xl object-cover shadow-lg aspect-[4/3] max-md:hidden" />
            </div>
            <div className="flex-1 space-y-6">
              <h3 className="text-3xl font-semibold text-brand-navy">
                Lower Secondary (Forms 1-3)
              </h3>
              <p className="text-brand-gray leading-relaxed">
                Students explore comprehensive subject areas while our mentorship approach develops independence and leadership qualities. They may opt for the optional Pentaksiran Tingkatan 3 (PT3) assessment at age 15.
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

          <div className="flex flex-col md:flex-row-reverse gap-12 items-start">
            <div className="flex-1 w-full sticky top-24">
              <img src="/assets/Container Image-3.webp" alt="Upper Secondary" className="w-full rounded-3xl object-cover shadow-lg aspect-[4/3] max-md:hidden" />
            </div>
            <div className="flex-1 space-y-6">
              <h3 className="text-3xl font-semibold text-brand-navy">
                Upper Secondary (Forms 4-5)
              </h3>
              <p className="text-brand-gray leading-relaxed">
                Students select from diverse subject combinations while maintaining excellence across all core areas. Sijil Peperiksaan Malaysia (SPM) is equivalent to the Cambridge IGCSE and O Level examinations.
              </p>
              <div className="text-sm space-y-2 text-brand-gray mb-6">
                <p>
                  <span className="font-bold text-brand-navy">Subject:</span> Bahasa Malaysia*, History*, English, Mathematics, Science, Physical & Health Education, Islamic Studies, Tasawwur Islam, Physics, Additional Mathematics, Chemistry, Biology, Arabic, Business, Accounting, Economics
                </p>
                <p>
                  <span className="font-bold text-brand-navy">Examination offered:</span> Sijil Peperiksaan Malaysia (SPM)
                </p>
              </div>

              {/* HIDDEN — uncomment when ready to show */}
              {false && (
              <div className="space-y-4 my-8">
                <details className="group bg-white rounded-xl p-4 cursor-pointer shadow-sm transition-all duration-300 open:shadow-md">
                  <summary className="flex justify-between items-center font-semibold text-brand-navy list-none [&::-webkit-details-marker]:hidden">
                    <span>Compulsory Subjects</span>
                    <span className="ml-4 flex-shrink-0 text-xl font-bold">
                      <i className="fas fa-plus block group-open:hidden text-sm"></i>
                      <i className="fas fa-minus hidden group-open:block text-sm"></i>
                    </span>
                  </summary>
                  <div className="mt-4 text-brand-gray text-sm leading-relaxed border-t pt-4">
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                  </div>
                </details>

                <details className="group bg-white rounded-xl p-4 cursor-pointer shadow-sm transition-all duration-300 open:shadow-md">
                  <summary className="flex justify-between items-center font-semibold text-brand-navy list-none [&::-webkit-details-marker]:hidden">
                    <span>Electives (Science &amp; Mathematics)</span>
                    <span className="ml-4 flex-shrink-0 text-xl font-bold">
                      <i className="fas fa-plus block group-open:hidden text-sm"></i>
                      <i className="fas fa-minus hidden group-open:block text-sm"></i>
                    </span>
                  </summary>
                  <div className="mt-4 text-brand-gray text-sm leading-relaxed border-t pt-4">
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                  </div>
                </details>

                <details className="group bg-white rounded-xl p-4 cursor-pointer shadow-sm transition-all duration-300 open:shadow-md">
                  <summary className="flex justify-between items-center font-semibold text-brand-navy list-none [&::-webkit-details-marker]:hidden">
                    <span>Electives (Humanities)</span>
                    <span className="ml-4 flex-shrink-0 text-xl font-bold">
                      <i className="fas fa-plus block group-open:hidden text-sm"></i>
                      <i className="fas fa-minus hidden group-open:block text-sm"></i>
                    </span>
                  </summary>
                  <div className="mt-4 text-brand-gray text-sm leading-relaxed border-t pt-4">
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                  </div>
                </details>
              </div>
              )}

              <p className="text-sm text-brand-gray">
                <span className="font-bold text-brand-navy">Certification:</span> School certification
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-12 md:pt-24 bg-brand-navy overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex flex-col md:flex-row items-center md:items-end gap-0 h-full md:-mt-24">
            <div className="flex-1 text-white space-y-6 pb-0 md:pb-24 text-center md:text-left z-10 relative">
              <h2 className="text-4xl md:text-5xl font-medium leading-tight">
                Your child's learning hub, at your fingertips
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                Monitor academic progress in real-time, manage fee payments, receive instant school updates, while your child access course materials, submit assignments, and connect with teachers from anywhere.
              </p>
              <a href="/schedule-tour" className="inline-flex items-center gap-2 px-6 py-3 bg-[#D0FF00] text-brand-navy font-bold rounded hover:bg-[#bce600] transition">
                Learn more
                <i className="fas fa-arrow-right"></i>
              </a>
            </div>

            <div className="flex-1 w-full flex justify-center md:justify-end relative -mb-[10%] md:pt-0">
              <img src="/assets/Phone.webp" alt="App Interface" style={{ maxWidth: 'none' }} className="w-[95%] md:w-[70%] md:max-w-sm transform translate-y-[40%] md:translate-y-[20%] -mt-40" />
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
