import { useState } from "react";

const faqs = [
  {
    q: "Which curricula are available?",
    a: "We deliver a dual-curriculum model: Cambridge Assessment International Education alongside the Malaysian National Curriculum.",
  },
  {
    q: "What age groups do you accept?",
    a: "We accept students from Early Years (3 years old) to Upper Secondary level (17 years old).",
  },
  {
    q: "How do I apply for admission?",
    a: "You can apply online through our official website or visit our admissions office for a consultation.",
  },
  {
    q: "Is Islamic education integrated into all subjects?",
    a: "Yes. Islamic values are woven throughout every aspect of our curriculum, from classroom learning to extracurricular activities, creating a holistic educational experience.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState(0);

  return (
    <section
      className="py-20 relative overflow-hidden"
      style={{
        background: "#F0EAFA",
        backgroundImage:
          "radial-gradient(circle, rgba(121,49,180,0.1) 1.5px, transparent 1.5px)",
        backgroundSize: "26px 26px",
      }}
    >
      {/* Glow top-right */}
      <div className="absolute top-0 right-1/4 w-64 h-64 bg-brand-purple/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-md:text-left md:text-center mb-12">
          <p className="text-brand-purple font-bold uppercase tracking-widest text-xs mb-3">
            FAQ
          </p>
          <h2 className="text-4xl font-bold text-brand-navy">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div
                key={faq.q}
                className={`bg-white rounded-2xl shadow-sm transition-all duration-300 overflow-hidden ${
                  isOpen ? "shadow-md ring-1 ring-brand-purple/30" : ""
                }`}
              >
                <button
                  className="w-full flex justify-between items-center px-6 md:px-8 py-5 text-left"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                >
                  <span className="font-medium text-lg text-brand-navy pr-4">{faq.q}</span>
                  <span
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${
                      isOpen ? "bg-brand-purple text-white" : "bg-brand-purple-muted text-brand-purple"
                    }`}
                  >
                    <svg
                      className={`h-4 w-4 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-48 pb-6" : "max-h-0"
                  }`}
                >
                  {/* Purple left border on open */}
                  <div className="px-6 md:px-8 border-l-4 border-brand-purple ml-6">
                    <p className="text-brand-gray leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

