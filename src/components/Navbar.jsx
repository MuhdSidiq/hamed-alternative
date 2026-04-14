import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const academicsLinks = [
  { label: "Cambridge Curriculum", sub: "Internationally recognised", to: "/academics/cambridge" },
  { label: "Malaysian Curriculum", sub: "Student-centred approach", to: "/academics/malaysian" },
  { label: "EYFS", sub: "Globally respected", to: "/academics/eyfs" },
  { label: "Programmes & Faculties", sub: "Carefully designed for growth", to: "/academics/programmes" },
  { label: "Foreign Languages", sub: "Thrive across the world", to: "/academics/languages" },
  { label: "Al-Muhtadeen", sub: "Excel spiritually too", to: "/academics/al-muhtadeen" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSubMenu, setActiveSubMenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
    setActiveSubMenu(null);
  }, [pathname]);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  // Add shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (path) => pathname === path || pathname.startsWith(path + "/");

  return (
    <>
      {/* Purple top accent bar */}
      {/* <div className="h-[3px] bg-gradient-to-r from-brand-purple-dark via-brand-purple to-brand-purple-light sticky top-0 z-[51]" /> */}

      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#5B2E8A] shadow-lg" : "bg-[#472170] shadow-sm"}`}>

        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link to="/">
                <img className="h-10 md:h-12 w-auto" src="/assets/logo.png" alt="Abedeen Academy" />
              </Link>
            </div>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center space-x-8">
              {/* About dropdown */}
              <div className="relative group h-20 flex items-center">
                <button className={`font-medium text-sm bg-transparent outline-none focus:outline-none transition-all pb-1 border-b-2 ${isActive("/about") || isActive("/team") || isActive("/facilities") ? "border-[#b886ee] text-white" : "border-transparent text-white/90 hover:text-white hover:border-[#b886ee]/50"}`}>
                  About
                </button>
                <div className="absolute left-0 top-20 w-52 bg-[#f7f4fb] shadow-xl rounded-b-xl hidden group-hover:block border-t-2 border-[#b886ee] overflow-hidden">
                  <Link to="/about" className={`block px-4 py-3 text-sm hover:bg-brand-purple-muted hover:text-brand-purple transition-colors ${isActive("/about") ? "text-brand-purple font-semibold bg-brand-purple-muted" : "text-gray-700"}`}>About Us</Link>
                  <Link to="/team" className={`block px-4 py-3 text-sm hover:bg-brand-purple-muted hover:text-brand-purple transition-colors ${isActive("/team") ? "text-brand-purple font-semibold bg-brand-purple-muted" : "text-gray-700"}`}>Our Team</Link>
                  <Link to="/facilities" className={`block px-4 py-3 text-sm hover:bg-brand-purple-muted hover:text-brand-purple transition-colors rounded-b-xl ${isActive("/facilities") ? "text-brand-purple font-semibold bg-brand-purple-muted" : "text-gray-700"}`}>Facilities</Link>
                </div>
              </div>

              {/* Academics mega dropdown */}
              <div className="relative group h-20 flex items-center">
                <button className={`font-medium text-sm bg-transparent outline-none focus:outline-none transition-all pb-1 border-b-2 ${isActive("/academics") ? "border-[#b886ee] text-white" : "border-transparent text-white/90 hover:text-white hover:border-[#b886ee]/50"}`}>
                  Academics
                </button>
                <div className="absolute left-1/2 transform -translate-x-1/2 top-20 w-[620px] bg-[#f7f4fb] shadow-xl rounded-b-xl hidden group-hover:block border-t-2 border-[#b886ee] p-6">
                  <div className="grid grid-cols-2 gap-4">
                    {academicsLinks.map((item) => (
                      <Link key={item.to} to={item.to}>
                        <div className={`hover:bg-brand-purple-muted p-3 rounded-xl transition-colors group/item ${isActive(item.to) ? "bg-brand-purple-muted" : ""}`}>
                          <h3 className={`font-bold text-sm mb-0.5 ${isActive(item.to) ? "text-brand-purple" : "text-gray-900 group-hover/item:text-brand-purple"}`}>{item.label}</h3>
                          <p className="text-xs text-gray-500">{item.sub}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Admission dropdown */}
              <div className="relative group h-20 flex items-center">
                <button className={`font-medium text-sm bg-transparent outline-none focus:outline-none transition-all pb-1 border-b-2 ${isActive("/admission") ? "border-[#b886ee] text-white" : "border-transparent text-white/90 hover:text-white hover:border-[#b886ee]/50"}`}>
                  Admission
                </button>
                <div className="absolute left-0 top-20 w-52 bg-[#f7f4fb] shadow-xl rounded-b-xl hidden group-hover:block border-t-2 border-[#b886ee] overflow-hidden">
                  <Link to="/admission" className={`block px-4 py-3 text-sm hover:bg-brand-purple-muted hover:text-brand-purple transition-colors ${pathname === "/admission" ? "text-brand-purple font-semibold bg-brand-purple-muted" : "text-gray-700"}`}>Admission Process</Link>
                  <Link to="/admission/fees" className={`block px-4 py-3 text-sm hover:bg-brand-purple-muted hover:text-brand-purple transition-colors rounded-b-xl ${isActive("/admission/fees") ? "text-brand-purple font-semibold bg-brand-purple-muted" : "text-gray-700"}`}>Fees &amp; Investment</Link>
                </div>
              </div>

              <Link to="/contact" className={`font-medium text-sm transition-all pb-1 border-b-2 ${isActive("/contact") ? "border-[#b886ee] text-white" : "border-transparent text-white/90 hover:text-white hover:border-[#b886ee]/50"}`}>
                Contact us
              </Link>

              <Link
                to="/schedule-tour"
                className="ml-4 px-6 py-2.5 bg-[#D0FF00] text-brand-navy text-sm font-bold rounded-lg hover:bg-[#bce600] transition-colors shadow-sm"
              >
                Schedule a visit
              </Link>
            </div>

            {/* Mobile: CTA + Hamburger */}
            <div className="lg:hidden flex items-center gap-3">
              <Link
                to="/schedule-tour"
                className="px-3 py-2 bg-[#D0FF00] text-brand-navy text-xs font-bold rounded-lg hover:bg-[#bce600] transition"
              >
                Schedule a visit
              </Link>
              <button
                onClick={() => setMenuOpen(true)}
                className="text-white p-2 focus:outline-none"
                aria-label="Open menu"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Menu Overlay */}
        {menuOpen && (
          <div className="fixed inset-0 bg-white z-[60] flex flex-col h-screen w-full overflow-y-auto">
            <div className="h-[3px] bg-gradient-to-r from-brand-purple-dark via-brand-purple to-brand-purple-light" />
            <div className="flex justify-between items-center p-4 border-b border-gray-100">
              {activeSubMenu ? (
                <button
                  onClick={() => setActiveSubMenu(null)}
                  className="text-brand-purple p-2 mr-2"
                  aria-label="Go back"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                </button>
              ) : <div className="w-10" />}

              <Link to="/" onClick={() => setMenuOpen(false)}>
                <img className="h-10 w-auto" src="/assets/logo.png" alt="Abedeen Academy" />
              </Link>

              <button
                onClick={() => setMenuOpen(false)}
                className="text-gray-800 p-2"
                aria-label="Close menu"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-1 p-6 relative">
              {/* Level 1 */}
              {!activeSubMenu && (
                <div className="space-y-1">
                  {[
                    { label: "About", sub: "about" },
                    { label: "Academics", sub: "academics" },
                    { label: "Admission", sub: "admission" },
                  ].map(({ label, sub }) => (
                    <button
                      key={sub}
                      className="w-full flex justify-between items-center cursor-pointer py-4 px-3 rounded-xl hover:bg-brand-purple-muted transition-colors"
                      onClick={() => setActiveSubMenu(sub)}
                    >
                      <span className="text-lg font-medium text-gray-800">{label}</span>
                      <svg className="w-5 h-5 text-brand-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  ))}
                  <Link to="/contact" className="block text-lg font-medium text-gray-800 py-4 px-3 rounded-xl hover:bg-brand-purple-muted transition-colors">
                    Contact us
                  </Link>
                  <div className="pt-4">
                    <Link to="/schedule-tour" className="block w-full py-3 bg-[#D0FF00] text-brand-navy text-center text-sm font-bold rounded-xl hover:bg-[#bce600] transition">
                      Schedule a visit
                    </Link>
                  </div>
                </div>
              )}

              {/* About submenu */}
              {activeSubMenu === "about" && (
                <div className="space-y-1">
                  <h2 className="text-brand-purple text-xs font-bold uppercase tracking-widest px-3 mb-4">About</h2>
                  {[{ to: "/about", label: "About Us" }, { to: "/team", label: "Our Team" }, { to: "/facilities", label: "Facilities" }].map(({ to, label }) => (
                    <Link key={to} to={to} className="block text-lg font-medium text-gray-800 py-4 px-3 rounded-xl hover:bg-brand-purple-muted hover:text-brand-purple transition-colors">
                      {label}
                    </Link>
                  ))}
                </div>
              )}

              {/* Academics submenu */}
              {activeSubMenu === "academics" && (
                <div className="space-y-1">
                  <h2 className="text-brand-purple text-xs font-bold uppercase tracking-widest px-3 mb-4">Academics</h2>
                  {academicsLinks.map((item) => (
                    <Link key={item.to} to={item.to} className="block text-lg font-medium text-gray-800 py-4 px-3 rounded-xl hover:bg-brand-purple-muted hover:text-brand-purple transition-colors">
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}

              {/* Admission submenu */}
              {activeSubMenu === "admission" && (
                <div className="space-y-1">
                  <h2 className="text-brand-purple text-xs font-bold uppercase tracking-widest px-3 mb-4">Admission</h2>
                  {[{ to: "/admission", label: "Admission Process" }, { to: "/admission/fees", label: "Fees & Investment" }].map(({ to, label }) => (
                    <Link key={to} to={to} className="block text-lg font-medium text-gray-800 py-4 px-3 rounded-xl hover:bg-brand-purple-muted hover:text-brand-purple transition-colors">
                      {label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
