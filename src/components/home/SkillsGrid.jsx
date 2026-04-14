const skills = [
  {
    icon: "fa-globe",
    title: "World-class education",
    desc: "Cambridge certified curriculum with Malaysian national syllabus",
  },
  {
    icon: "fa-user-graduate",
    title: "Character development",
    desc: "Exemplary Islamic education integrated with modern learning",
  },
  {
    icon: "fa-mosque",
    title: "Islamic foundation",
    desc: "Students from 30+ nationalities in a truly international environment",
  },
  {
    icon: "fa-rocket",
    title: "Future-ready",
    desc: "Guaranteed access to 40+ prestigious universities worldwide",
  },
];

export default function SkillsGrid() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{
        background: "#E8F4F0",
      }}
    >
      {/* Subtle dot pattern overlay */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(155,79,216,0.4) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      {/* Purple glow top-right */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-brand-purple/20 rounded-full blur-3xl pointer-events-none" />
      {/* Teal glow bottom-left */}
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-brand-teal-light/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto max-md:text-left md:text-center mb-16">
          <p className="text-brand-purple font-bold uppercase tracking-widest text-xs mb-3">
            Why Abedeen
          </p>
          <h2 className="text-3xl md:text-5xl font-semibold text-brand-navy mb-4">
            Skills for their future
          </h2>
          <p className="text-lg text-brand-gray">
            Our rigorous yet supportive curriculum prepares students to be the next generation of
            leaders with real-world success.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((card) => (
            <div
              key={card.title}
              className="bg-white/80 backdrop-blur-sm border border-white p-8 rounded-2xl flex flex-col gap-4 hover:-translate-y-2 hover:shadow-xl hover:shadow-brand-purple/10 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-brand-purple/10 rounded-xl flex items-center justify-center group-hover:bg-brand-purple transition-colors duration-300 border border-brand-purple/20">
                <i className={`fas ${card.icon} text-brand-purple group-hover:text-white text-lg transition-colors duration-300`} />
              </div>
              <h3 className="font-semibold text-xl text-brand-navy">{card.title}</h3>
              <p className="text-brand-gray text-sm leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
