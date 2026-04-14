import { Helmet } from "react-helmet-async";
import PageHero from "../components/PageHero";
import TestimonialCard from "../components/TestimonialCard";
import ResourceCards from "../components/ResourceCards";
import FeatureList from "../components/FeatureList";

const visionItems = [
  { icon: "fa-hand-holding-heart", label: "Safe & Nurturing" },
  { icon: "fa-quran", label: "Islamic Foundation" },
  { icon: "fa-graduation-cap", label: "Academic Excellence" },
];

const missionValues = ["Creative", "Support", "Powerful", "Engaging", "Innovative"];

const milestones = [
  {
    year: "2017",
    items: [
      { cat: "Winner - Product Branding", name: "The BrandLaureate Awards", sub: "SMEs Best Brands" },
      { cat: "Winner", name: "Global Responsible Business Leadership Awards", sub: "Islamic Education Excellence" },
    ],
  },
  {
    year: "2016 – 2015",
    items: [
      { cat: "Winner - Global Branding", name: "Global Best Brand Child Enrichment Program", sub: "American Leadership Development Association" },
      { cat: "Winner - Masterclass Award", name: "Business Icon of the Year", sub: "Dewan Perniagaan Melayu Negeri Selangor" },
    ],
  },
  {
    year: "2014",
    items: [
      { cat: "Winner - Child Enrichment Program", name: "Excellence Business Award", sub: "Dewan Perniagaan Melayu Negeri Selangor" },
      { cat: "Winner", name: "Masterclass Award Islamic Child Enrichment", sub: "Asean Retail Franchise Federation" },
    ],
  },
];

const aboutResources = [
  { title: "See our facilities", description: "Our facilities are carefully designed with purpose. Come see the difference for yourself.", to: "/facilities" },
  { title: "View our programmes", description: "Explore our academic offerings and programs designed for your child's success.", to: "/academics/programmes" },
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us | Abedeen Academy - Islamic International School</title>
        <meta name="description" content="Learn about Abedeen Academy's vision and mission to nurture brilliant minds and noble characters through exemplary Islamic and academic education." />
        <meta property="og:url" content="https://abedeen.edu.my/about" />
        <meta property="og:title" content="About Us | Abedeen Academy - Islamic International School" />
        <meta property="og:image" content="/assets/logo.png" />
      </Helmet>

      <PageHero
        bgImage="/assets/dsc05221.webp"
        eyebrow="About Us"
        title="Transforming academic excellence and curriculum together"
        subtitle="Our team combines professional standards with genuine personal care for each student, ensuring academic excellence while maintaining the warmth that defines Abedeen."
      />

      {/* Intro */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl md:text-5xl font-medium text-brand-navy leading-tight">
                <span className="opacity-60">We are here to nurture both</span> brilliant minds and
                noble character
              </h2>
              <p className="text-brand-gray text-lg">
                The founding is rooted in the Quranic verse from Anbiyaa' 73:
              </p>
              <div className="my-6 space-y-4 border-l-4 border-brand-purple pl-6 pb-2 pt-8 pr-4 bg-brand-purple-muted rounded-r-xl">
                <p className="font-uthmani text-3xl md:text-4xl text-right leading-[2.2] text-brand-navy" dir="rtl">
                  وَجَعَلْنَاهُمْ أَئِمَّةً يَهْدُونَ بِأَمْرِنَا وَأَوْحَيْنَا إِلَيْهِمْ فِعْلَ الْخَيْرَاتِ وَإِقَامَ الصَّلَاةِ وَإِيتَاءَ الزَّكَاةِ ۖ وَكَانُوا لَنَا عَابِدِينَ
                </p>
                <p className="text-brand-gray leading-relaxed text-sm md:text-base italic">
                  "And We made them leaders guiding (men) by Our command, and We sent them inspiration to do good deeds, to establish regular prayers, and to practice regular charity; and they constantly served Us (and Us only)."
                </p>
              </div>
              <p className="text-brand-gray leading-relaxed">
                Abedeen is where your child's future takes shape in the heart of Putrajaya-Cyberjaya. Our two divisions: National and International Curriculum serve a vibrant community of students from over 30 nationalities.
              </p>
              <p className="text-brand-gray leading-relaxed">
                We believe great education is the greatest gift for our children, preparing students for university success and meaningful future leadership.
              </p>
            </div>
            <div className="flex-1 w-full">
              <img src="/assets/intro-about.webp" alt="Students" className="w-full rounded-3xl object-cover shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section
        className="py-20 relative overflow-hidden"
        style={{
          background: "#E8F4F0",
        }}
      >
        {/* Line pattern */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent, transparent 12px, rgba(26,110,138,0.15) 12px, rgba(26,110,138,0.15) 13px)",
          }}
        />
        <div className="absolute top-1/2 right-0 w-64 h-64 bg-brand-teal-light/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="flex-1">
              <p className="text-brand-purple font-bold uppercase tracking-widest text-xs mb-3">Our Vision</p>
              <h2 className="text-4xl md:text-5xl font-medium text-brand-navy mb-6">Our Vision</h2>
              <p className="text-xl md:text-2xl text-brand-gray font-light leading-relaxed">
                Abedeen provides a safe and nurturing environment that fosters exemplary Islamic education and strong academic excellence.
              </p>
            </div>
            <div className="flex-1 w-full">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {visionItems.map((item) => (
                  <div key={item.label} className="bg-white/80 p-6 rounded-2xl shadow-sm flex flex-col items-center gap-4 text-center group hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                    <div className="w-16 h-16 rounded-full bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center group-hover:bg-brand-purple transition-colors duration-300">
                      <i className={`fas ${item.icon} text-2xl text-brand-purple group-hover:text-white transition-colors duration-300`} />
                    </div>
                    <h4 className="font-semibold text-brand-navy text-lg">{item.label}</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section
        className="py-20 relative overflow-hidden"
        style={{
          background: "#F0EAFA",
          backgroundImage:
            "radial-gradient(circle, rgba(121,49,180,0.1) 1.5px, transparent 1.5px)",
          backgroundSize: "26px 26px",
        }}
      >
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-brand-purple/8 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="flex-1">
              <p className="text-brand-purple font-bold uppercase tracking-widest text-xs mb-3">Our Mission</p>
              <h2 className="text-4xl md:text-5xl font-medium text-brand-navy mb-6">Our Mission</h2>
              <p className="text-brand-gray text-lg leading-relaxed">
                To deliver a world class educational experience and strive to create, support and maintain powerful, engaged learning in both the Islamic and academic fields. We use innovative techniques to enhance our students' life-long passion for learning.
              </p>
            </div>
            <div className="flex-1 w-full">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                {missionValues.map((val) => (
                  <div key={val} className="flex flex-col items-center gap-3 text-center group">
                    <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center group-hover:bg-brand-purple transition-all duration-300 group-hover:-translate-y-1">
                      <i className="fas fa-star text-2xl text-brand-purple group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h4 className="font-semibold text-brand-navy">{val}</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-brand-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-5xl font-light mb-16 max-w-3xl">
            <span className="opacity-60 block md:inline font-[700] tracking-tighter">We are proud of each</span><br />
            milestone and achievement
          </h2>
          <div className="space-y-12">
            {milestones.map((block) => (
              <div key={block.year}>
                <div className="flex items-center gap-4 mb-6">
                  <h3 className="text-2xl font-light text-brand-purple-light">{block.year}</h3>
                  <div className="h-px bg-gray-600 flex-1" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {block.items.map((item) => (
                    <div key={item.name}>
                      <h4 className="text-brand-purple-light font-bold text-sm uppercase mb-2">{item.cat}</h4>
                      <p className="text-lg">{item.name}</p>
                      <p className="text-gray-400 text-sm">{item.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Director Quote section removed */}

      <ResourceCards cards={aboutResources} />
    </>
  );
}
