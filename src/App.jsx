import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import About from "./pages/About";
import Team from "./pages/Team";
import Facilities from "./pages/Facilities";
import Cambridge from "./pages/Cambridge";
import Malaysian from "./pages/Malaysian";
import EYFS from "./pages/EYFS";
import ProgrammesFaculties from "./pages/ProgrammesFaculties";
import Languages from "./pages/Languages";
import LanguageDetail from "./pages/LanguageDetail";
import AlMuhtadeen from "./pages/AlMuhtadeen";
import Admission from "./pages/Admission";
import Fees from "./pages/Fees";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import ScheduleTour from "./pages/ScheduleTour";
import Privacy from "./pages/Privacy";
import Calendar from "./pages/Calendar";

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/team" element={<Team />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/academics/cambridge" element={<Cambridge />} />
          <Route path="/academics/malaysian" element={<Malaysian />} />
          <Route path="/academics/eyfs" element={<EYFS />} />
          <Route path="/academics/programmes" element={<ProgrammesFaculties />} />
          <Route path="/academics/languages" element={<Languages />} />
          <Route path="/academics/languages/detail" element={<LanguageDetail />} />
          <Route path="/academics/al-muhtadeen" element={<AlMuhtadeen />} />
          <Route path="/admission" element={<Admission />} />
          <Route path="/admission/fees" element={<Fees />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/schedule-tour" element={<ScheduleTour />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/calendar" element={<Calendar />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </HelmetProvider>
  );
}
