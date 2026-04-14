import { Helmet } from "react-helmet-async";
import HomeHero from "../components/home/HomeHero";
import TrustLogos from "../components/home/TrustLogos";
import SkillsGrid from "../components/home/SkillsGrid";
import LearningCards from "../components/home/LearningCards";
import DiscoverGrid from "../components/home/DiscoverGrid";
import AlumniTestimonial from "../components/home/AlumniTestimonial";
import FAQSection from "../components/home/FAQSection";
import ResourceCards from "../components/ResourceCards";

const homeResources = [
  {
    title: "View our programmes",
    description: "Dive into our academic offerings and programs.",
    to: "/academics/programmes",
  },
  {
    title: "Academic Calendar",
    description: "Check the important dates for the upcoming academic year.",
    href: "#",
  },
];

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Abedeen Academy | Leading Islamic International School in Cyberjaya</title>
        <meta name="description" content="Abedeen Academy offers world-class Cambridge and Malaysian National curriculums infused with Islamic values. Nurturing future leaders in Putrajaya & Cyberjaya." />
        <meta name="keywords" content="Abedeen Academy, International School Cyberjaya, Islamic School Malaysia, Cambridge Curriculum, Private School Putrajaya, IGCSE, Dual Curriculum" />
        <meta name="robots" content="index, follow" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://abedeen.edu.my/" />
        <meta property="og:title" content="Abedeen Academy | Leading Islamic International School in Cyberjaya" />
        <meta property="og:description" content="Abedeen Academy offers world-class Cambridge and Malaysian National curriculums infused with Islamic values. Nurturing future leaders in Putrajaya & Cyberjaya." />
        <meta property="og:image" content="/assets/logo.png" />
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://abedeen.edu.my/" />
        <meta property="twitter:title" content="Abedeen Academy | Leading Islamic International School in Cyberjaya" />
        <meta property="twitter:description" content="Abedeen Academy offers world-class Cambridge and Malaysian National curriculums infused with Islamic values. Nurturing future leaders in Putrajaya & Cyberjaya." />
        <meta property="twitter:image" content="/assets/logo.png" />
      </Helmet>

      <HomeHero />
      <TrustLogos />
      <SkillsGrid />
      <LearningCards />
      <DiscoverGrid />
      <AlumniTestimonial />
      <FAQSection />
      <ResourceCards cards={homeResources} />
    </>
  );
}
