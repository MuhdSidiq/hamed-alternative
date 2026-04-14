export default function TrustLogos() {
  const logos = ["Govt", "CAIE", "UiTM", "GULE", "CPU", "DIFC"];
  return (
    <section
      className="py-16 relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #F0EAFA 0%, #ffffff 100%)",
        backgroundImage:
          "linear-gradient(180deg, #F0EAFA 0%, #ffffff 100%), linear-gradient(#7931B412 1px, transparent 1px), linear-gradient(90deg, #7931B412 1px, transparent 1px)",
        backgroundSize: "auto, 32px 32px, 32px 32px",
      }}
    >
      <div className="flex flex-col items-center justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-xl md:text-2xl font-medium text-brand-navy mb-12">
          Trusted by 50+ institutions to empower over{" "}
          <span className="text-brand-purple font-bold">3000+</span> students
        </h2>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 w-full">
          {logos.map((logo) => (
            <div 
              key={logo} 
              className="flex items-center justify-center p-4 bg-white/50 backdrop-blur-sm rounded-xl border border-white/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
            >
              <img
                className="h-12 md:h-20 w-auto object-contain opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                src={`/assets/Logo/${logo}.png`}
                alt={logo}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

