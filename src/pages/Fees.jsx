import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

const feeData = {
  "lower-primary": {
    international: {
      tuition: "RM18,930",
      total: "RM28,510",
      breakdown: [
        { label: "Application & Assessment", value: "RM200" },
        { label: "Registration", value: "RM1,300" },
        { label: "Enrolment", value: "RM5,080" },
        { label: "Security Deposit", value: "RM3,000" },
      ],
    },
    private: {
      tuition: "RM18,480",
      total: "RM27,060",
      breakdown: [
        { label: "Application & Assessment", value: "RM200" },
        { label: "Registration", value: "RM1,300" },
        { label: "Enrolment", value: "RM4,080" },
        { label: "Security Deposit", value: "RM3,000" },
      ],
    },
    almuhtadeen: {
      tuition: "RM580",
      tuitionSuffix: "/month",
      subtitle: "RM6,380 per year",
      totalLabel: "Total Admission",
      total: "RM1,970",
      breakdown: [
        { label: "Registration", value: "RM400" },
        { label: "Enrollment", value: "RM900" },
        { label: "Welfare Fund", value: "RM60" },
        { label: "Deposit", value: "RM580" },
        { label: "Uniform", value: "RM30" },
      ]
    }
  },
  "upper-primary": {
    international: {
      tuition: "RM19,692",
      total: "RM29,272",
      breakdown: [
        { label: "Application & Assessment", value: "RM200" },
        { label: "Registration", value: "RM1,300" },
        { label: "Enrolment", value: "RM5,080" },
        { label: "Security Deposit", value: "RM3,000" },
      ]
    },
    private: {
      tuition: "RM18,480",
      total: "RM27,060",
      breakdown: [
        { label: "Application & Assessment", value: "RM200" },
        { label: "Registration", value: "RM1,300" },
        { label: "Enrolment", value: "RM4,080" },
        { label: "Security Deposit", value: "RM3,000" },
      ]
    },
    almuhtadeen: {
      tuition: "RM580",
      tuitionSuffix: "/month",
      subtitle: "RM6,380 per year",
      totalLabel: "Total Admission",
      total: "RM1,970",
      breakdown: [
        { label: "Registration", value: "RM400" },
        { label: "Enrollment", value: "RM900" },
        { label: "Welfare Fund", value: "RM60" },
        { label: "Deposit", value: "RM580" },
        { label: "Uniform", value: "RM30" },
      ]
    }
  },
  "lower-secondary": {
    international: {
      tuition: "RM21,012",
      total: "RM31,392",
      breakdown: [
        { label: "Application & Assessment", value: "RM200" },
        { label: "Registration", value: "RM1,300" },
        { label: "Enrolment", value: "RM5,880" },
        { label: "Security Deposit", value: "RM3,000" },
      ]
    },
    private: {
      tuition: "RM19,692",
      total: "RM29,072",
      breakdown: [
        { label: "Application & Assessment", value: "RM200" },
        { label: "Registration", value: "RM1,300" },
        { label: "Enrolment", value: "RM4,880" },
        { label: "Security Deposit", value: "RM3,000" },
      ]
    },
    almuhtadeen: {
      tuition: "RM580",
      tuitionSuffix: "/month",
      subtitle: "RM6,380 per year",
      totalLabel: "Total Admission",
      total: "RM1,970",
      breakdown: [
        { label: "Registration", value: "RM400" },
        { label: "Enrollment", value: "RM900" },
        { label: "Welfare Fund", value: "RM60" },
        { label: "Deposit", value: "RM580" },
        { label: "Uniform", value: "RM30" },
      ]
    }
  },
  "upper-secondary": {
    international: {
      tuition: "RM23,322",
      total: "RM33,702",
      breakdown: [
        { label: "Application & Assessment", value: "RM200" },
        { label: "Registration", value: "RM1,300" },
        { label: "Enrolment", value: "RM5,880" },
        { label: "Security Deposit", value: "RM3,000" },
      ]
    },
    private: {
      tuition: "RM20,790",
      total: "RM30,170",
      breakdown: [
        { label: "Application & Assessment", value: "RM200" },
        { label: "Registration", value: "RM1,300" },
        { label: "Enrolment", value: "RM4,880" },
        { label: "Security Deposit", value: "RM3,000" },
      ]
    },
    almuhtadeen: {
      tuition: "RM580",
      tuitionSuffix: "/month",
      subtitle: "RM6,380 per year",
      totalLabel: "Total Admission",
      total: "RM1,970",
      breakdown: [
        { label: "Registration", value: "RM400" },
        { label: "Enrollment", value: "RM900" },
        { label: "Welfare Fund", value: "RM60" },
        { label: "Deposit", value: "RM580" },
        { label: "Uniform", value: "RM30" },
      ]
    }
  }
};

const tabs = [
  { id: "lower-primary", label: "Lower Primary" },
  { id: "upper-primary", label: "Upper Primary" },
  { id: "lower-secondary", label: "Lower Secondary" },
  { id: "upper-secondary", label: "Upper Secondary" },
];

export default function Fees() {
  const [activeTab, setActiveTab] = useState("lower-primary");

  const activeData = feeData[activeTab];

  return (
    <>
      <Helmet>
        <title>Fees &amp; Investment | Abedeen Academy</title>
        <meta name="description" content="View Abedeen Academy's school fees and investment details for the Cambridge International and Malaysian National curricula." />
      </Helmet>

      <PageHero
        bgImage="/assets/DSC05535.webp"
        eyebrow="Fees & Investment"
        title="Investing in Your Child's Future"
        subtitle="Transparent and fair fee structures designed to make world-class education accessible."
      />

      <section
        className="py-20 relative overflow-hidden"
        style={{
          background: "#F0EAFA",
          backgroundImage:
            "radial-gradient(circle, rgba(121,49,180,0.09) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
        }}
      >
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-brand-purple/8 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-lg font-medium transition shadow-sm ${
                  activeTab === tab.id
                    ? "bg-[#D0FF00] text-brand-navy shadow-md"
                    : "text-brand-gray bg-white hover:bg-gray-50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
            {/* International */}
            <div className="flex flex-col justify-between gap-1 bg-white rounded-2xl md:shadow-lg p-8 h-full">
              <div>
                <h3 className="text-3xl font-semibold text-gray-900 mb-4">International</h3>
                <div className="flex items-end gap-2 mb-1">
                  <span className="text-3xl font-bold text-gray-900">{activeData.international.tuition}</span>
                  <span className="text-sm text-gray-500">/year</span>
                </div>
                <p className="text-sm text-gray-500 mb-6">Annual Tuition Fee</p>
                <a href="https://registration.of.abedeen.edu.my/" className="block text-center w-full py-3 border border-brand-navy text-brand-navy font-bold rounded hover:bg-brand-navy hover:text-white transition">
                  Register International
                </a>
              </div>
              <div className="text-lg pt-6">
                {activeData.international.breakdown.map((item, idx) => (
                  <div key={idx} className="flex justify-between py-1">
                    <p className="font-medium text-base">{item.label}</p>
                    <p className="text-[#7D9900] font-medium text-base">{item.value}</p>
                  </div>
                ))}
                <div className="flex justify-between pt-4 border-t mt-2">
                  <p className="font-bold text-base">Total Yearly Investment</p>
                  <p className="text-[#7D9900] font-bold text-base">{activeData.international.total}</p>
                </div>
              </div>
            </div>

            {/* Private */}
            <div className="flex flex-col justify-between gap-1 bg-white rounded-2xl md:shadow-lg p-8 h-full">
              <div>
                <h3 className="text-3xl font-semibold text-gray-900 mb-4">Private</h3>
                <div className="flex items-end gap-2 mb-1">
                  <span className="text-3xl font-bold text-gray-900">{activeData.private.tuition}</span>
                  <span className="text-sm text-gray-500">/year</span>
                </div>
                <p className="text-sm text-gray-500 mb-6">Annual Tuition Fee</p>
                <a href="https://registration.of.abedeen.edu.my/" className="block text-center w-full py-3 border border-brand-navy text-brand-navy font-bold rounded hover:bg-brand-navy hover:text-white transition">
                  Register Private
                </a>
              </div>
              <div className="text-lg pt-6">
                {activeData.private.breakdown.map((item, idx) => (
                  <div key={idx} className="flex justify-between py-1">
                    <p className="font-medium text-base">{item.label}</p>
                    <p className="text-[#7D9900] font-medium text-base">{item.value}</p>
                  </div>
                ))}
                <div className="flex justify-between pt-4 border-t mt-2">
                  <p className="font-bold text-base">Total Yearly Investment</p>
                  <p className="text-[#7D9900] font-bold text-base">{activeData.private.total}</p>
                </div>
              </div>
            </div>

            {/* Al-Muhtadeen */}
            <div className="flex flex-col justify-between gap-1 bg-white rounded-2xl md:shadow-lg p-8 h-full border-2 border-brand-lime/20 relative">
              <div>
                <h3 className="text-3xl font-semibold text-gray-900 mb-4">Al-Muhtadeen</h3>
                <div className="flex items-end gap-2 mb-1">
                  <span className="text-3xl font-bold text-gray-900">{activeData.almuhtadeen.tuition}</span>
                  <span className="text-sm text-gray-500">{activeData.almuhtadeen.tuitionSuffix}</span>
                </div>
                <p className="text-sm text-gray-500 mb-6">{activeData.almuhtadeen.subtitle}</p>
                <a href="https://registration.of.abedeen.edu.my/" className="block text-center w-full py-3 bg-[#D0FF00] text-brand-navy font-bold rounded hover:bg-[#bce600] transition">
                  Add Al-Muhtadeen
                </a>
              </div>
              <div className="text-lg pt-6">
                {activeData.almuhtadeen.breakdown.map((item, idx) => (
                  <div key={idx} className="flex justify-between py-1">
                    <p className="font-medium text-base">{item.label}</p>
                    <p className="text-[#7D9900] font-medium text-base">{item.value}</p>
                  </div>
                ))}
                <div className="flex justify-between pt-4 border-t mt-2">
                  <p className="font-bold text-base">{activeData.almuhtadeen.totalLabel}</p>
                  <p className="text-[#7D9900] font-bold text-base">{activeData.almuhtadeen.total}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto mt-16 p-8 bg-gradient-to-br from-brand-purple/15 to-[#1a0a33]/10 rounded-2xl text-center border border-brand-purple/20 backdrop-blur-sm">
            <h3 className="text-2xl font-semibold text-brand-navy mb-3">Need More Information?</h3>
            <p className="text-brand-gray mb-6 text-lg">Our admissions team is happy to provide a detailed fee breakdown and answer any questions.</p>
            <Link to="/schedule-tour" className="px-8 py-3 bg-brand-navy text-white font-semibold rounded-md hover:bg-opacity-90 transition inline-block shadow-md">
              Schedule a visit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
