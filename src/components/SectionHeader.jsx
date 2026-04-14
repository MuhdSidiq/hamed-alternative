/**
 * SectionHeader — consistent eyebrow + heading + subtitle block.
 * Props:
 *   eyebrow    string   – small purple label above the title (optional)
 *   title      string   – main heading text
 *   subtitle   string   – supporting paragraph (optional)
 *   centered   boolean  – default true; set false for left-aligned
 *   light      boolean  – set true for white text (use on dark backgrounds)
 *   className  string   – extra classes for the wrapper div
 */
export default function SectionHeader({ eyebrow, title, subtitle, centered = true, light = false, className = "" }) {
  const align = centered ? "text-center mx-auto" : "";
  const titleColor = light ? "text-white" : "text-brand-navy";
  const subtitleColor = light ? "text-gray-300" : "text-brand-gray";

  return (
    <div className={`max-w-3xl ${align} mb-12 ${className}`}>
      {eyebrow && (
        <p className="text-brand-purple-light font-bold uppercase tracking-widest text-xs mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className={`text-3xl md:text-5xl font-semibold ${titleColor} mb-4 leading-tight`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg ${subtitleColor} leading-relaxed`}>{subtitle}</p>
      )}
    </div>
  );
}
