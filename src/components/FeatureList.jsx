/**
 * FeatureList — icon + bold label + description list.
 * Props:
 *   items   Array<{ icon, label, description }>
 *           icon: FontAwesome class name e.g. "fa-star"
 */
export default function FeatureList({ items = [] }) {
  return (
    <div className="space-y-6">
      {items.map((item) => (
        <div key={item.label} className="flex gap-4 group">
          <div className="flex-shrink-0 w-12 h-12 bg-brand-purple-muted rounded-lg flex items-center justify-center group-hover:bg-brand-purple transition-colors duration-300">
            <i className={`fas ${item.icon} text-brand-purple group-hover:text-white transition-colors duration-300`} />
          </div>
          <div>
            <h4 className="font-bold text-brand-navy mb-1 uppercase tracking-wide text-sm">
              {item.label}
            </h4>
            <p className="text-sm text-brand-gray leading-relaxed">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
