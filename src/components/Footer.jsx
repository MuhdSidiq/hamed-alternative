import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#191c1f] text-gray-300 py-12 text-sm leading-relaxed overflow-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-12 md:gap-0">
          {/* Social */}
          <div className="order-2 md:order-1 flex-1 md:pr-12">
            <div className="mb-10">
              <h3 className="text-white text-lg font-semibold mb-4">Stay connected with Abedeen</h3>
              <p className="mb-6">Be the first to hear the latest updates on admissions, events, and student achievements.</p>
            </div>
            <div className="flex flex-col items-start gap-5">
              <span className="text-white font-medium">Follow us on </span>
              <div className="flex items-center gap-5">
                {[
                  { href: "https://www.linkedin.com/company/abedeen-academy-private-international-school", icon: "fa-linkedin", label: "LinkedIn" },
                  { href: "https://www.tiktok.com/@abedeenacademy", icon: "fa-tiktok", label: "TikTok" },
                  { href: "https://www.facebook.com/abedeenacademy/", icon: "fa-facebook-f", label: "Facebook" },
                  { href: "https://www.instagram.com/abedeen.academy/", icon: "fa-instagram", label: "Instagram" },
                  { href: "https://www.youtube.com/c/AbedeenAcademy", icon: "fa-youtube", label: "YouTube" },
                  { href: "https://wa.me/60162612846?text=Hi%2C%20I%E2%80%99m%20interested%20in%20getting%20more%20information%20about%20your%20school.%20Could%20you%20assist%20me%3F", icon: "fa-whatsapp", label: "Whatsapp", target: "_blank" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    target={s.target}
                    className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-brand-purple-light hover:bg-brand-purple hover:text-white transition-all duration-300 text-base"
                  >
                    <i className={`fab ${s.icon}`} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Address */}
          <div className="order-3 md:order-2 flex-1 md:border-x md:border-gray-700 md:px-12">
            <h3 className="text-white text-lg font-semibold mb-4">Abedeen Academy, Putrajaya-Cyberjaya</h3>
            <address className="not-italic mb-4">
              Persiaran Garden Residence 2, Cyberjaya,<br />
              63000 Cyberjaya, Selangor
            </address>
            <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="block hover:text-brand-purple-light text-white transition-colors mb-6">
              See on Google Map
            </a>
            <div className="mb-6">
              <span className="flex items-center font-medium">
                <a href="tel:016-2612846" className="text-brand-purple-light hover:text-white transition-colors hover:underline">016-2612846</a>
                <span className="mx-3 text-gray-600">|</span>
                <a href="tel:03-86876999" className="text-brand-purple-light hover:text-white transition-colors hover:underline">03-86876999</a>
              </span>
            </div>
            <a href="mailto:admin@abedeen.edu.my" className="block text-brand-purple-light font-medium hover:text-white transition-colors hover:underline">
              admin@abedeen.edu.my
            </a>
          </div>

          {/* Directory */}
          <div className="order-1 md:order-3 flex-1 md:pl-12">
            <h3 className="text-white text-lg font-semibold mb-6">Directory</h3>
            <div className="flex">
              <ul className="list-none p-0 m-0 flex-1 space-y-3">
                {[
                  { to: "/academics/al-muhtadeen", label: "Al-Muhtadeen" },
                  { to: "/facilities", label: "Facilities" },
                  { to: "/academics/programmes", label: "Insights" },
                  { to: "/contact", label: "Contact Us" },
                ].map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to} className="hover:text-brand-purple-light transition-colors">{label}</Link>
                  </li>
                ))}
              </ul>
              <ul className="list-none p-0 m-0 flex-1 space-y-3">
                {[
                  { to: "/", label: "Home" },
                  { to: "/about", label: "About Us" },
                  { to: "/academics/languages", label: "Languages" },
                  { to: "/admission", label: "Admissions" },
                ].map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to} className="hover:text-brand-purple-light transition-colors">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-xs">
          <Link to="/privacy" className="hover:text-brand-purple-light transition-colors">Privacy Policies and Terms</Link>
          <div className="mt-3">© 2026 Abedeen Academy. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
