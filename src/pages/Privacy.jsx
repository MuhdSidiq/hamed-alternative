import { Helmet } from "react-helmet-async";

export default function Privacy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy & Terms | Abedeen Academy</title>
        <meta name="description" content="Read Abedeen Academy's privacy policy and terms of use." />
        <meta name="robots" content="noindex" />
      </Helmet>

      <section className="py-20 bg-brand-light min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-brand-navy mb-10">Privacy Policy &amp; Terms</h1>
          <div className="prose prose-lg max-w-none text-brand-gray space-y-8">
            <div>
              <h2 className="text-2xl font-semibold text-brand-navy mb-4">Privacy Policy</h2>
              <p>Abedeen Academy is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and protect information that you provide to us through our website.</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-brand-navy mb-4">Information We Collect</h2>
              <p>We may collect personal information such as your name, email address, phone number, and any other information you provide when you contact us or submit a form through our website.</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-brand-navy mb-4">How We Use Your Information</h2>
              <p>We use the information we collect to respond to your inquiries, process applications, and communicate with you about our school programmes and events. We do not sell or share your personal information with third parties.</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-brand-navy mb-4">Contact Us</h2>
              <p>If you have any questions about our privacy policy, please contact us at <a href="mailto:admin@abedeen.edu.my" className="text-brand-lime hover:underline">admin@abedeen.edu.my</a>.</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-brand-navy mb-4">Terms of Use</h2>
              <p>By using our website, you agree to these terms. All content on this website is the property of Abedeen Academy and may not be reproduced without permission.</p>
            </div>
            <p className="text-sm text-gray-500">Last updated: 2026. © Abedeen Academy. All rights reserved.</p>
          </div>
        </div>
      </section>
    </>
  );
}
