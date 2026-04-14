import { Helmet } from "react-helmet-async";
import PageHero from "../components/PageHero";
import TestimonialCard from "../components/TestimonialCard";
import CTABanner from "../components/CTABanner";
import ResourceCards from "../components/ResourceCards";
import FeatureList from "../components/FeatureList";
import rezlana from '../assets/DSC03569.JPG';
import nuha from '../assets/DSC03563.JPG';
import bhawna from '../assets/DSC08695.JPG';
import ismuie from '../assets/DSC03413.JPG';
import robita from '../assets/IMG_0725.JPG.jpeg';


const seniorLeaders = [
  { name: "Fathima Rezlana", role: "Principal", img: rezlana },
  { name: "Nuha Abdulrahman", role: "Head of Operations", img: nuha },
];

const departmentHeads = [
  { 
    name: "Bhawna Sainger", 
    role: "Head of International", 
    img: bhawna, 
    imgClass: "object-top"
  },
  { 
    name: "Ismuie bin Dato' Muhammad Ismail", 
    role: "Head of Private", 
    img: ismuie,
    imgClass: "object-right scale-110"
  },
  { 
    name: "Robita Ismail", 
    role: "Head of EYFS", 
    img: robita,
    imgClass: "scale-125"
  },
];

const missionFeatures = [
  { icon: "fa-star", label: "Deep Expertise", description: "Each teacher brings deep expertise in their subject area combined with pedagogical excellence." },
  { icon: "fa-certificate", label: "Cambridge-Certified", description: "Our teachers are trained and certified by Cambridge International, ensuring world-class educational delivery." },
];

const studentFeatures = [
  { icon: "fa-user-graduate", label: "Individualized Attention", description: "No student is left behind because the small class sizes allow teachers to know every student personally." },
  { icon: "fa-users", label: "Nurturing Natural Abilities", description: "Our teachers adapt to students' individual learning levels rather than age-based assumptions." },
];

const teamResources = [
  { title: "See our facilities", description: "Our facilities are carefully designed with purpose.", to: "/facilities" },
  { title: "View our programmes", description: "Explore our academic offerings and programs.", to: "/academics/programmes" },
];

export default function Team() {
  return (
    <>
      <Helmet>
        <title>Our Team & Educators | Abedeen Academy</title>
        <meta name="description" content="Meet the dedicated team of educators and staff at Abedeen Academy. Our Cambridge-certified teachers are committed to nurturing world leaders." />
        <meta property="og:url" content="https://abedeen.edu.my/team" />
        <meta property="og:title" content="Our Team & Educators | Abedeen Academy" />
        <meta property="og:image" content="/assets/missioncommit.webp" />
      </Helmet>

      <PageHero
        bgImage="/assets/DSC00320.webp"
        eyebrow="Learning at Abedeen Academy"
        title="Our teaching from the hearts"
        subtitle="Our educators meet international standards and bring global perspectives, creating education that is both world-class and culturally relevant."
      />

      {/* Mission Commitment */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-12 items-center mb-24">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl md:text-5xl font-medium text-brand-navy">Shared mission commitment</h2>
              <p className="text-brand-gray leading-relaxed">
                At Abedeen Academy, we partner with people who share our vision of developing world leaders. They choose to work at Abedeen because they believe in our mission of developing world leaders with strong Islamic character.
                <br /><br />
                Every team member, from classroom teachers to administrative staff, shares the same commitment. This unified vision creates a coherent, supportive environment where students thrive.
              </p>
              <FeatureList items={missionFeatures} />
            </div>
            <div className="flex-1 w-full">
              <img src="/assets/DSC03294.webp" alt="Mission Commitment" className="w-full rounded-3xl object-cover shadow-lg" />
            </div>
          </div>

          <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl md:text-5xl font-medium text-brand-navy">Student-centered approach</h2>
              <p className="text-brand-gray leading-relaxed">
                We set the highest professional standards. Our teachers serve as coaches and role models, not just subject instructors. They create a nurturing atmosphere where every student feels comfortable approaching for help, guidance, and advice.
                <br /><br />
                This balance ensures academic excellence while maintaining the warm, family atmosphere that defines Abedeen.
              </p>
              <FeatureList items={studentFeatures} />
            </div>
            <div className="flex-1 w-full">
              <img src="/assets/DSC03452.webp" alt="Student Centered" className="w-full rounded-3xl object-cover shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Teacher Testimonial */}
      <section
        className="py-20 relative bg-cover bg-center"
        style={{ backgroundImage: "url('/assets/Feedback.webp')" }}
      >
        <div className="absolute inset-0 bg-[#0A2540]/60 backdrop-blur-[2px]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <p className="text-brand-purple-light font-bold uppercase tracking-widest text-xs mb-3">Teacher Stories</p>
          <h2 className="text-4xl md:text-5xl text-white font-medium mb-4">What our teachers say</h2>
          <p className="text-white text-lg opacity-90 mb-12">We believe that every child's journey is unique.</p>
          <TestimonialCard
            image="/assets/aidailyana.webp"
            imageAlt="Teacher"
            quote="Teaching at Abedeen is a calling. Every day, I see students growing academically, with strong characters and bright futures."
            name="Aida Ilyana Norul Huda"
            title="Primary English Teacher"
            imageRound={false}
          />
        </div>
      </section>

      {/* Team Grid */}
      <section
        className="py-20 overflow-hidden relative"
        style={{
          background: "linear-gradient(160deg, #160A2C 0%, #0A2540 50%, #0B3D5E 100%)",
        }}
      >
        {/* Dot pattern */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(155,79,216,0.4) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-md:text-left md:text-center mb-12">
            <p className="text-brand-purple-light font-bold uppercase tracking-widest text-xs mb-3">Meet the Team</p>
            <h2 className="text-3xl md:text-5xl font-semibold text-white">Our educators</h2>
          </div>
          {/* Senior leadership tier */}
          <div className="flex flex-col items-center">
            <div className="flex flex-wrap justify-center gap-8 mb-0">
              {seniorLeaders.map((member) => (
                <div key={member.role} className="w-52 group text-center">
                  <div className="overflow-hidden rounded-xl mb-4 bg-brand-navy ring-2 ring-brand-purple/40 group-hover:ring-brand-purple transition-all duration-300 shadow-lg shadow-brand-purple/20">
                    <img
                      src={member.img}
                      alt={member.name}
                      className={`w-full aspect-square object-cover transition-transform duration-300 opacity-90 group-hover:opacity-100 group-hover:scale-105 ${member.imgClass || ""}`}
                    />
                  </div>
                  <h4 className="font-bold text-white text-sm">{member.name}</h4>
                  <p className="text-xs text-brand-purple-light font-medium mt-0.5">{member.role}</p>
                </div>
              ))}
            </div>

            {/* Hierarchy connector */}
            <div className="flex flex-col items-center my-6 select-none" aria-hidden="true">
              {/* Vertical dotted line */}
              <div
                className="w-px h-8"
                style={{
                  background: "repeating-linear-gradient(to bottom, rgba(155,79,216,0.6) 0px, rgba(155,79,216,0.6) 4px, transparent 4px, transparent 8px)",
                }}
              />
              {/* Branching arms */}
              <div className="relative w-64 md:w-[400px] flex items-center justify-center">
                <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-purple/40 to-transparent" />
                <div className="absolute left-0 w-px h-4 bg-brand-purple/40" style={{ top: "0" }} />
                <div className="absolute right-0 w-px h-4 bg-brand-purple/40" style={{ top: "0" }} />
                <div
                  className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full border border-brand-purple/50 bg-brand-ink flex items-center justify-center"
                  style={{ top: "50%" }}
                >
                  <i className="fas fa-chevron-down text-[8px] text-brand-purple-light opacity-70" />
                </div>
              </div>
              {/* Small bottom stems */}
              <div className="flex gap-[calc(400px/3)] md:gap-[calc(400px/3)]">
                {departmentHeads.map((m) => (
                  <div key={m.role} className="w-px h-4 bg-brand-purple/40" />
                ))}
              </div>
            </div>

            {/* Department heads tier */}
            <div className="grid grid-cols-3 gap-6 md:gap-8 max-md:flex max-md:gap-4 max-md:overflow-x-auto max-md:snap-x max-md:no-scrollbar">
              {departmentHeads.map((member) => (
                <div key={member.role} className="max-md:min-w-[200px] max-md:snap-center group text-center w-44">
                  <div className="overflow-hidden rounded-xl mb-4 bg-brand-navy ring-1 ring-white/10 group-hover:ring-brand-purple/50 transition-all duration-300">
                    <img
  src={member.img}
  alt={member.name}
  className={`w-full aspect-square object-cover transition-transform duration-300 opacity-90 group-hover:opacity-100 group-hover:scale-105 ${member.imgClass || ""}`}
/>
                  </div>
                  <h4 className="font-bold text-white text-sm">{member.name}</h4>
                  <p className="text-xs text-gray-400 mt-0.5">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner />

      <ResourceCards cards={teamResources} />
    </>
  );
}
