export default function DiscoverGrid() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{
        background: "#F0EAFA",
      }}
    >
      {/* Diagonal line pattern overlay */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, transparent, transparent 12px, rgba(26,110,138,0.3) 12px, rgba(26,110,138,0.3) 13px)",
        }}
      />
      {/* Glow accents */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-brand-purple/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-brand-teal-light/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <p className="text-brand-purple font-bold uppercase tracking-widest text-xs mb-3">
              Campus Life
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold text-brand-navy mb-4">
              Discover our world-class education
            </h2>
            <p className="text-lg text-brand-gray">
              Strategically located in the heart of Putrajaya-Cyberjaya, we deliver world-class
              facilities and a safe, nurturing environment.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Testimonial card */}
          <div className="lg:col-span-5 bg-white/70 backdrop-blur-md border border-white rounded-3xl p-8 flex flex-col justify-between text-brand-navy shadow-sm min-h-[300px] relative overflow-hidden hover:shadow-md transition-all duration-300">
            <div className="absolute top-0 right-0 w-40 h-40 bg-brand-purple/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl pointer-events-none" />
            <div className="relative z-10">
              <p className="font-medium text-lg">Mr. Mahmoud Abuomarazquq</p>
              <p className="text-sm text-brand-gray">Parent</p>
            </div>
            <p className="text-2xl font-light relative z-10 leading-snug">
              "My son's academic performance, confidence, and Islamic character have soared."
            </p>
          </div>

          {/* Campus image */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden min-h-[300px] max-md:hidden ring-1 ring-white/10">
            <img
              src="/assets/discovergridtop.webp"
              className="w-full h-full object-cover"
              alt="Campus Life"
            />
          </div>

          {/* Stat card */}
          <div className="lg:col-span-4 bg-gradient-to-br from-brand-purple to-[#4B1E7A] shadow-lg rounded-3xl p-8 flex flex-col justify-between text-white min-h-[300px] order-last lg:order-none relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-brand-purple/30">
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl pointer-events-none" />
            <p className="text-6xl font-bold relative z-10">
              30+{" "}
              <br />
              <span className="text-2xl font-normal">nationalities</span>
            </p>
            <p className="text-lg opacity-90 relative z-10">
              of diverse student body, with multicultural awareness.
            </p>
          </div>

          {/* Student image */}
          <div className="lg:col-span-8 rounded-3xl overflow-hidden min-h-[300px] max-md:hidden ring-1 ring-white/10">
            <img
              src="/assets/discovergridbottom.webp"
              className="w-full h-full object-cover"
              alt="Student Body"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

