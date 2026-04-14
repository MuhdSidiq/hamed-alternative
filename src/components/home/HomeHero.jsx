import { Link } from "react-router-dom";

export default function HomeHero() {
  return (
    <section
      className="relative min-h-[95vh] flex items-end pb-20 bg-cover bg-no-repeat bg-center md:bg-fixed"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(10,37,64,0.95) 0%, rgba(10,37,64,0.8) 40%, transparent 100%), linear-gradient(to top, rgba(10,37,64,0.8) 0%, transparent 40%), url('/assets/Hero.webp')`,
      }}
    >
      {/* Purple gradient accent at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-purple/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="max-w-3xl text-white space-y-6">
          {/* Badge
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm font-medium">
            <span className="w-2 h-2 bg-brand-purple-light rounded-full animate-pulse" />
            Malaysia's Leading Islamic International School
          </div> */}

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
            Nurturing young minds to lead in{" "}
            <span className="text-brand-purple-light">a diverse connected world</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-100 max-w-2xl">
            Join Malaysia's leading diverse international school near Putrajaya–Cyberjaya, offering a
            dual curriculum in Cambridge and Malaysian education from Early Years to Upper Secondary.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a
              href="https://registration.of.abedeen.edu.my/"
              className="px-8 py-3 bg-brand-purple text-white font-semibold rounded-md text-center hover:bg-brand-purple-dark transition "
            >
              Enroll now
            </a>
            <Link
              to="/schedule-tour"
              className="px-8 py-3 bg-white/90 text-brand-navy font-semibold rounded-md text-center hover:bg-white transition"
            >
              Schedule a free tour
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
