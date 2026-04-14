import { Helmet } from "react-helmet-async";
import PageHero from "../components/PageHero";

export default function Careers() {
  return (
    <>
      <Helmet>
        <title>Careers | Join the Abedeen Academy Team</title>
        <meta name="description" content="Join Abedeen Academy's team of dedicated educators and staff. Explore career opportunities at one of Malaysia's leading Islamic international schools." />
      </Helmet>

      <PageHero
        bgImage="/assets/careers-hero.webp"
        eyebrow="Careers"
        title="Join Our Passionate Team"
        subtitle="Be part of a team that is passionate about nurturing the next generation of world leaders with Islamic values and academic excellence."
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-brand-purple font-bold uppercase tracking-widest text-xs mb-3">Work With Us</p>
            <h2 className="text-3xl md:text-5xl font-semibold text-brand-navy mb-4">Why Work at Abedeen?</h2>
            <p className="text-brand-gray text-lg">
              Join a community of educators who are making a real difference in the lives of students every day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: "fa-heart", title: "Mission-Driven", desc: "Work with purpose at a school that truly makes a difference in students' lives." },
              { icon: "fa-chart-line", title: "Professional Growth", desc: "Continuous professional development and Cambridge training opportunities." },
              { icon: "fa-users", title: "Supportive Community", desc: "Join a warm, collaborative team that cares for each other like family." },
            ].map((item) => (
              <div key={item.title} className="bg-brand-light p-8 rounded-2xl text-center group hover:-translate-y-1 transition-transform duration-300">
                <div className="w-16 h-16 bg-brand-purple-muted rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-purple transition-colors duration-300">
                  <i className={`fas ${item.icon} text-2xl text-brand-purple group-hover:text-white transition-colors duration-300`} />
                </div>
                <h3 className="font-semibold text-xl text-brand-navy mb-3">{item.title}</h3>
                <p className="text-brand-gray text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-brand-purple to-brand-purple-dark rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden shadow-xl shadow-brand-purple/20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-navy/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">Ready to Make an Impact?</h3>
              <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                We're always looking for talented, passionate individuals to join our team. Send your CV and a cover letter to our HR team.
              </p>
              <a
                href="mailto:admin@abedeen.edu.my"
                className="px-8 py-3 bg-white text-brand-purple font-bold rounded-md hover:bg-gray-50 transition inline-block shadow-lg"
              >
                Send Your Application
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
