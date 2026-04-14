import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

export default function Admission() {
  const steps = [
    { num: "01", title: "Submit Application", desc: "Complete the online application form with your child's details and supporting documents." },
    { num: "02", title: "Assessment", desc: "Your child will attend an assessment session to determine the appropriate placement level." },
    { num: "03", title: "Interview", desc: "A brief interview with the admissions team to understand your child's needs and goals." },
    { num: "04", title: "Offer Letter", desc: "Successful applicants receive an official offer letter with placement and fee details." },
    { num: "05", title: "Enrolment", desc: "Complete the enrolment process by submitting required documents and paying the registration fee." },
    { num: "06", title: "Welcome!", desc: "Your child joins the Abedeen Academy family and begins their transformative journey." },
  ];

  return (
    <>
      <Helmet>
        <title>Admission Process | Abedeen Academy</title>
        <meta name="description" content="Learn how to apply to Abedeen Academy. Our simple 6-step admissions process ensures a smooth transition for every student." />
      </Helmet>

      <PageHero
        bgImage="/assets/DSC03344.webp"
        eyebrow="Admissions"
        title="Begin Your Journey with Us"
        subtitle="Our admissions process is designed to be straightforward and welcoming, ensuring every family feels supported from the very first step."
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
        <div className="absolute top-0 right-0 w-72 h-72 bg-brand-purple/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-teal/8 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <p className="text-brand-purple font-bold uppercase tracking-widest text-xs mb-3">How to Apply</p>
            <h2 className="text-3xl md:text-5xl font-semibold text-brand-navy">Admissions Process</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div
                key={step.num}
                className="bg-white p-8 rounded-2xl relative group hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-brand-purple/30 shadow-sm hover:shadow-xl hover:shadow-brand-purple/10"
              >
                <span className="text-6xl font-bold text-brand-purple/15 absolute top-4 right-6 select-none">
                  {step.num}
                </span>
                <h3 className="font-semibold text-xl text-brand-navy mb-3 relative z-10">{step.title}</h3>
                <p className="text-brand-gray text-sm relative z-10 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 text-center space-y-4">
            <h3 className="text-2xl font-semibold text-brand-navy">Ready to Apply?</h3>
            <p className="text-brand-gray">Start your application today or schedule a visit to see our campus.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <a href="https://registration.of.abedeen.edu.my/" className="px-8 py-3 bg-brand-purple text-white font-semibold rounded-md hover:bg-brand-purple-dark transition">
                Apply Now
              </a>
              <Link to="/schedule-tour" className="px-8 py-3 border border-brand-navy text-brand-navy font-semibold rounded-md hover:bg-white/80 transition">
                Schedule a Visit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
