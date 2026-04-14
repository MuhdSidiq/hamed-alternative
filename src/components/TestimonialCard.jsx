/**
 * TestimonialCard — photo + quote + attribution card.
 * Props:
 *   image        string  – image path
 *   imageAlt     string  – alt text for image
 *   quote        string  – the testimonial text
 *   name         string  – person's name
 *   title        string  – person's role/location
 *   imageRound   boolean – if true, image is fully rounded (circle); default is rounded-xl
 */
export default function TestimonialCard({ image, imageAlt, quote, name, title, imageRound = false }) {
  return (
    <div className="max-w-[80%] mx-auto bg-white rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center shadow-2xl relative overflow-hidden">
      {/* Decorative quote mark */}
      <span
        className="absolute top-4 right-8 text-[10rem] leading-none font-serif text-brand-purple opacity-5 select-none pointer-events-none"
        aria-hidden="true"
      >
        "
      </span>

      <img
        src={image}
        alt={imageAlt}
        className={`w-32 h-32 md:w-48 md:h-48 object-cover flex-shrink-0 ${imageRound ? "rounded-full" : "rounded-xl"}`}
      />

      <div className="flex-1 space-y-4 text-center md:text-left relative z-10">
        {/* Purple accent bar */}
        <div className="hidden md:block w-12 h-1 bg-brand-purple rounded-full mb-2" />
        <h3 className="text-xl md:text-3xl font-semibold text-brand-navy leading-snug">
          "{quote}"
        </h3>
        <div>
          <p className="font-bold text-brand-navy">{name}</p>
          <p className="text-sm text-brand-gray">{title}</p>
        </div>
      </div>
    </div>
  );
}
