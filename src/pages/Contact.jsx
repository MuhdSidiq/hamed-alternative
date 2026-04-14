import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import ContactForm from "../components/ContactForm";

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>Contact Us | Abedeen Academy Putrajaya-Cyberjaya</title>
        <meta name="description" content="Get in touch with Abedeen Academy. Visit our campus in Cyberjaya, call us, or send an inquiry. We are here to answer your questions about our school." />
        <meta property="og:url" content="https://abedeen.edu.my/contact" />
        <meta property="og:title" content="Contact Us | Abedeen Academy Putrajaya-Cyberjaya" />
        <meta property="og:image" content="/assets/logo.png" />
      </Helmet>

      <section className="relative bg-brand-navy flex-grow flex items-center justify-center py-20 px-4 min-h-[90vh]">
        <div className="relative z-10 bg-white rounded-3xl shadow-2xl w-full max-w-6xl overflow-hidden flex flex-col md:flex-row">
          {/* Info panel */}
          <div className="max-md:order-3 w-full md:w-1/3 p-10 md:p-12 flex flex-col justify-center border-b md:border-b-0 md:border-r border-gray-100">
            <h1 className="text-4xl font-semibold text-brand-navy mb-10">Contact us</h1>
            <div className="space-y-8">
              <div>
                <p className="text-sm text-gray-500 mb-1">Website</p>
                <a href="https://abedeen.edu.my" className="text-lg font-medium text-brand-navy underline hover:text-brand-purple transition-colors">https://abedeen.edu.my</a>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Phone</p>
                <p className="text-lg font-medium text-brand-navy">03-8687 6999 | 016-261 2846</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Email</p>
                <a href="mailto:admin@abedeen.edu.my" className="text-lg font-medium text-brand-navy underline hover:text-brand-purple transition-colors">admin@abedeen.edu.my</a>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Campus</p>
                <p className="text-lg font-medium text-brand-navy leading-relaxed">Persiaran Garden Residence 2,<br />Cyberjaya, 63000 Cyberjaya,<br />Selangor</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="w-full md:w-2/3 p-10 md:p-12">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
