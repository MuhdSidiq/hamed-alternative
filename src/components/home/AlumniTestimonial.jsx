import { useState, useEffect, useRef, useCallback } from "react";
import TestimonialCard from "../TestimonialCard";

const alumniStories = [
  {
    image: "/assets/Gemini_Generated_Image_d5l2eod5l2eod5l2.webp",
    imageAlt: "Alumni",
    quote: "I have been challenged and changed to be a better person",
    name: "Muhammad Sa'ddiq Shorbaini",
    title: "Kuala Lumpur",
  },
  {
    image: "/assets/Gemini_Generated_Image_d5l2eod5l2eod5l2.webp",
    imageAlt: "Alumni",
    quote: "Abedeen gave me the foundation to excel both academically and spiritually.",
    name: "Alumni Name",
    title: "City, Country",
  },
  {
    image: "/assets/Gemini_Generated_Image_d5l2eod5l2eod5l2.webp",
    imageAlt: "Alumni",
    quote: "The values I learned here continue to guide me every single day.",
    name: "Alumni Name",
    title: "City, Country",
  },
];

export default function AlumniTestimonial() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);
  const total = alumniStories.length;

  const next = useCallback(() => setCurrent((c) => (c + 1) % total), [total]);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + total) % total), [total]);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(next, 5000);
    return () => clearInterval(timerRef.current);
  }, [paused, next]);

  const story = alumniStories[current];

  return (
    <section
      className="py-20 bg-cover bg-top-left relative"
      style={{ backgroundImage: "url('/assets/alumni-landing2.webp')" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#0A2540]/60 backdrop-blur-[2px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-md:text-left md:text-center text-white mb-16">
          <p className="text-brand-purple-light font-bold uppercase tracking-widest text-xs mb-3">
            Alumni Stories
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold mb-6">What our alumni say</h2>
          <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90">
            We believe that every child's journey is unique. Join thousands of other parents
            co-creating their children's dream big roadmaps.
          </p>
        </div>

        {/* Card */}
        <TestimonialCard
          key={current}
          image={story.image}
          imageAlt={story.imageAlt}
          quote={story.quote}
          name={story.name}
          title={story.title}
          imageRound={false}
        />

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-10">
          <button
            onClick={prev}
            aria-label="Previous alumni story"
            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center transition"
          >
            <i className="fas fa-chevron-left text-sm" />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {alumniStories.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to story ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current ? "bg-white w-6" : "bg-white/40 w-2"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next alumni story"
            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center transition"
          >
            <i className="fas fa-chevron-right text-sm" />
          </button>
        </div>
      </div>
    </section>
  );
}
