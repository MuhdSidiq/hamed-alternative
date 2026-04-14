import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CTABanner from "../components/CTABanner";

const academicFacilities = [
  { title: "Physics Laboratory", content: "Our fully equipped Physics lab provides students with hands-on experience. Students engage in experiments with proper equipment, learn to evaluate and collect accurate scientific data, and access modern instruments for accurate measurements.", image: "/assets/physics-lab.webp" },
  { title: "Chemistry Laboratory", content: "State-of-the-art chemistry lab designed for safety and comprehensive learning experiments.", image: "/assets/physics-lab.webp" },
  { title: "Biology Laboratory", content: "Equipped with microscopes and models to explore the wonders of life sciences.", image: "/assets/physics-lab.webp" },
  { title: "Design & Technology Laboratory", content: "A creative space for innovation, prototyping, and engineering projects.", image: "/assets/physics-lab.webp" },
  { title: "Computer Room", content: "High-speed internet and modern computers for digital literacy and programming.", image: "/assets/physics-lab.webp" },
  { title: "Library", content: "A quiet sanctuary with a vast collection of books and digital resources.", image: "/assets/physics-lab.webp" },
  { title: "Art Room", content: "An inspiring studio for visual arts, painting, and creative expression.", image: "/assets/physics-lab.webp" },
];

const studentFacilities = [
  { title: "School Hall", content: "Accommodates up to 200 people. Perfect for teacher meetings, orientation days, assemblies, and events. Daily gatherings that build school spirit and community.", image: "/assets/school-hall.webp" },
  { title: "Canteen", content: "Hygienic and spacious area serving nutritious meals for students.", image: "/assets/school-hall.webp" },
  { title: "Student Common Area", content: "A place for students to relax, socialize, and collaborate between classes.", image: "/assets/school-hall.webp" },
  { title: "Reception & Waiting Area", content: "Welcoming area for parents and visitors.", image: "/assets/school-hall.webp" },
  { title: "Green Patch Area", content: "Outdoor green space for fresh air and nature connection.", image: "/assets/school-hall.webp" },
];

const sportsFacilities = [
  { title: "Swimming Pool", content: "Designed specifically for young children. Perfect for beginners and swimming lessons. Always monitored for maximum safety. Home to our Swimming Club.", image: "/assets/football-pitch.webp" },
  { title: "Basketball Court", content: "Standard sized court for training and tournaments.", image: "/assets/football-pitch.webp" },
  { title: "Badminton Court", content: "Indoor courts available for students and staff.", image: "/assets/football-pitch.webp" },
  { title: "Futsal Pitch", content: "Well-maintained pitch for football activities and PE.", image: "/assets/football-pitch.webp" },
];

function AccordionSection({ items, bg = "bg-white", dark = false, activeIndex, onOpen }) {
  return (
    <div className="space-y-4">
      {items.map((item, i) => (
        <details
          key={item.title}
          className={`group ${bg} border-b ${dark ? "border-white/20" : "border-gray-200"} pb-4 cursor-pointer`}
          open={i === activeIndex}
          onToggle={(e) => {
            if (e.target.open) onOpen(i);
          }}
        >
          <summary className={`flex justify-between items-center font-bold text-lg list-none [&::-webkit-details-marker]:hidden ${dark ? "text-white" : "text-brand-navy"}`}>
            <span>{item.title}</span>
            <span className="ml-4 flex-shrink-0">
              <i className="fas fa-minus hidden group-open:block text-sm text-brand-purple-light" />
              <i className="fas fa-plus block group-open:hidden text-sm text-brand-purple-light" />
            </span>
          </summary>
          <div className={`mt-4 text-sm leading-relaxed border-l-4 border-brand-purple pl-4 ml-1 ${dark ? "text-gray-300" : "text-brand-gray"}`}>
            {item.content}
          </div>
        </details>
      ))}
    </div>
  );
}

function FacilitySection({ items, bg, dark, imgAlt, left = true, eyebrow, title, description, buttons }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = items[activeIndex]?.image || items[0]?.image;

  const accordion = (
    <div className="flex-1 w-full space-y-6">
      <p className="text-brand-purple font-bold uppercase tracking-widest text-xs">{eyebrow}</p>
      <h2 className="text-3xl md:text-5xl font-medium text-brand-navy mb-4">{title}</h2>
      <p className="text-brand-gray text-sm md:text-base leading-relaxed mb-8">{description}</p>
      <AccordionSection items={items} bg={bg} dark={dark} activeIndex={activeIndex} onOpen={setActiveIndex} />
      <div className="pt-6 flex gap-4">{buttons}</div>
    </div>
  );

  const image = (
    <div className="flex-1 w-full">
      <img
        key={activeImage}
        src={activeImage}
        alt={imgAlt}
        className="w-full rounded-[40px] object-cover shadow-lg aspect-square max-md:hidden transition-all duration-300"
      />
    </div>
  );

  return (
    <div className="flex flex-col md:flex-row gap-12 items-start">
      {left ? <>{accordion}{image}</> : <>{image}{accordion}</>}
    </div>
  );
}


export default function Facilities() {
  const enrollBtn = (
    <a href="https://registration.of.abedeen.edu.my/" className="px-6 py-2 bg-brand-purple text-white font-semibold rounded hover:bg-brand-purple-dark transition">
      Enroll now
    </a>
  );
  const tourBtn = (variant = "navy") => (
    <Link to="/schedule-tour" className={`px-6 py-2 border font-semibold rounded transition ${variant === "light" ? "border-brand-navy text-brand-navy hover:bg-white/80" : "border-brand-navy text-brand-navy hover:bg-gray-50"}`}>
      Schedule a free tour
    </Link>
  );

  return (
    <>
      <Helmet>
        <title>School Facilities | Modern Campus at Abedeen Academy</title>
        <meta name="description" content="Explore our state-of-the-art facilities including science labs, libraries, sports grounds, and swimming pool designed to support holistic student development." />
        <meta property="og:url" content="https://abedeen.edu.my/facilities" />
        <meta property="og:title" content="School Facilities | Modern Campus at Abedeen Academy" />
        <meta property="og:image" content="/assets/logo.png" />
      </Helmet>

      <PageHero
        bgImage="/assets/facilities.webp"
        eyebrow="Facilities"
        title="World-Class Infrastructure for World-Class Leaders"
        subtitle="Our modern facilities are designed to inspire learning, foster creativity, and nurture future world leaders."
      >
        <Link to="/academics/malaysian" className="px-8 py-3 bg-brand-purple text-white font-semibold rounded-md text-center hover:bg-brand-purple-dark transition">
          View private school
        </Link>
        <Link to="/academics/cambridge" className="px-8 py-3 bg-white text-brand-navy font-semibold rounded-md text-center hover:bg-gray-100 transition">
          Explore international school
        </Link>
      </PageHero>

      {/* Intro */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-4xl font-medium text-brand-navy leading-relaxed">
            Our facilities are thoughtfully designed to support diverse learning styles &amp; foster
            academic excellence across disciplines
          </h2>
        </div>
      </section>

      {/* Academic Facilities */}
      <section className="py-10 md:pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FacilitySection
            items={academicFacilities}
            bg="bg-white"
            dark={false}
            imgAlt="Academic Facility"
            left={true}
            eyebrow="Academic"
            title="Academic facilities"
            description="Our academic facilities are thoughtfully designed to support diverse learning styles and foster academic excellence across all disciplines."
            buttons={<>{enrollBtn}{tourBtn()}</>}
          />
        </div>
      </section>

      {/* Student Facilities */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ background: "#E8F4F0" }}
      >
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent, transparent 12px, rgba(26,110,138,0.15) 12px, rgba(26,110,138,0.15) 13px)",
          }}
        />
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-teal-light/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FacilitySection
            items={studentFacilities}
            bg="bg-transparent"
            dark={false}
            imgAlt="Student Facility"
            left={false}
            eyebrow="Student Life"
            title="Student facilities"
            description="Student life extends far beyond academics. Our facilities support social development, relaxation, and community building."
            buttons={<>{enrollBtn}{tourBtn()}</>}
          />
        </div>
      </section>

      {/* Sports Facilities */}
      <section
        className="py-20 relative overflow-hidden"
        style={{
          background: "#F0EAFA",
          backgroundImage:
            "radial-gradient(circle, rgba(121,49,180,0.09) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
        }}
      >
        <div className="absolute top-1/3 right-0 w-64 h-64 bg-brand-purple/8 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FacilitySection
            items={sportsFacilities}
            bg="bg-transparent"
            dark={false}
            imgAlt="Sports Facility"
            left={true}
            eyebrow="Sport & Wellness"
            title="Sports facilities"
            description='At Abedeen Academy, we believe in developing the whole person: Mind, body, and spirit. Our sports facilities support the "Brains and Brawns" philosophy.'
            buttons={<>{enrollBtn}{tourBtn("light")}</>}
          />
        </div>
      </section>

      <CTABanner />
    </>
  );
}
