import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

export default function LanguageDetail() {
  const [activeTab, setActiveTab] = useState("beginner");

  return (
    <>
      <Helmet>
        <title>Language Programmes Details | Abedeen Academy</title>
        <meta name="description" content="Detailed information on our AFNAS (Arabic) and HSK (Mandarin) Language Programmes." />
      </Helmet>

      <PageHero
        bgImage="/assets/language-detail.webp"
        eyebrow="Language Programmes"
        title="AFNAS and HSK"
        subtitle="We introduce comprehensive language curriculums such as HSK Mandarin and Arabic For Non-Arabic Speakers (AFNAS)."
      >
        <a href="https://registration.of.abedeen.edu.my/" className="px-8 py-3 bg-[#D0FF00] text-brand-navy font-semibold rounded-md hover:bg-[#bce600] transition shadow-md">
          Enroll now
        </a>
        <Link to="/schedule-tour" className="px-8 py-3 bg-white/90 text-brand-navy font-semibold rounded-md hover:bg-white flex items-center justify-center transition">
          Schedule a free tour
        </Link>
      </PageHero>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Sidebar Tabs */}
          <div className="md:w-1/4">
            <div className="sticky top-24 space-y-1">
              <h3 className="text-brand-navy font-bold text-sm uppercase tracking-wider mb-4 pl-4 border-l-4 border-brand-lime">
                AFNAS Structure
              </h3>

              <button
                onClick={() => setActiveTab("beginner")}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition ${activeTab === "beginner" ? "bg-[#D0FF00] text-brand-navy font-bold shadow-sm" : "text-brand-gray hover:bg-gray-50 hover:text-brand-navy"}`}
              >
                Beginner Level
              </button>

              <button
                onClick={() => setActiveTab("elementary")}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition ${activeTab === "elementary" ? "bg-[#D0FF00] text-brand-navy font-bold shadow-sm" : "text-brand-gray hover:bg-gray-50 hover:text-brand-navy"}`}
              >
                Elementary Level
              </button>

              <button
                onClick={() => setActiveTab("intermediate")}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition ${activeTab === "intermediate" ? "bg-[#D0FF00] text-brand-navy font-bold shadow-sm" : "text-brand-gray hover:bg-gray-50 hover:text-brand-navy"}`}
              >
                Intermediate Level
              </button>

              <button
                onClick={() => setActiveTab("advance")}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition ${activeTab === "advance" ? "bg-[#D0FF00] text-brand-navy font-bold shadow-sm" : "text-brand-gray hover:bg-gray-50 hover:text-brand-navy"}`}
              >
                Advance Level
              </button>

              <h3 className="text-brand-navy font-bold text-sm uppercase tracking-wider mt-10 mb-4 pl-4 border-l-4 border-brand-lime">
                HSK Structure
              </h3>

              <button
                onClick={() => setActiveTab("hsk")}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition ${activeTab === "hsk" ? "bg-[#D0FF00] text-brand-navy font-bold shadow-sm" : "text-brand-gray hover:bg-gray-50 hover:text-brand-navy"}`}
              >
                HSK Level
              </button>
            </div>
          </div>

          {/* Content Area */}
          <div className="md:w-3/4">
            {activeTab !== "hsk" && (
              <div className="mb-10 animate-[fadeIn_0.5s_ease-out]">
                <h2 className="text-3xl font-bold text-brand-navy mb-4">
                  Arabic For Non-Arabic Speaker (AFNAS)
                </h2>
                <p className="text-brand-gray leading-relaxed mb-6">
                  Our Arabic For Non-Arabic Speaker (AFNAS) programme welcomes all students who wish to master Arabic. It progresses through four comprehensive levels, each building systematically on previous foundations.
                </p>
              </div>
            )}

            {activeTab === "hsk" && (
              <div className="mb-10 animate-[fadeIn_0.5s_ease-out]">
                <h2 className="text-3xl font-bold text-brand-navy mb-4">
                  Hanyu Shuiping Kaoshi (Chinese Proficiency Test)
                </h2>
                <p className="text-brand-gray leading-relaxed mb-4">
                  As part of its Passport to the World Programme, we introduce Hanyu Shuiping Kaoshi (HSK) or Chinese Proficiency Test for its Mandarin curriculum. HSK is the standardized test of standard Chinese language proficiency for non-native speakers.
                </p>
                <p className="text-brand-gray leading-relaxed mb-6">
                  In Abedeen International School, HSK is already embedded in its curriculum and is a compulsory subject for each student to learn.
                </p>
              </div>
            )}

            {/* Beginner Table */}
            {activeTab === "beginner" && (
              <div className="animate-[fadeIn_0.5s_ease-out]">
                <h3 className="text-xl font-bold text-brand-navy mb-4 border-b pb-2">Beginner Level</h3>
                <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm overflow-x-auto">
                  <table className="w-full text-left min-w-[700px]">
                    <thead className="bg-[#EAE2F8] text-brand-navy font-bold text-xs uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-4 w-[15%]">Level</th>
                        <th className="px-6 py-4 w-[21%]">Listening</th>
                        <th className="px-6 py-4 w-[21%]">Speaking</th>
                        <th className="px-6 py-4 w-[21%]">Reading</th>
                        <th className="px-6 py-4 w-[22%]">Writing</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100 text-sm text-gray-700">
                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold bg-gray-50 text-brand-navy">BEGINNER 1</td>
                        <td className="px-6 py-4">Identify spoken letters</td>
                        <td className="px-6 py-4">Pronounce letters and basic words</td>
                        <td className="px-6 py-4">Read letters and basic words</td>
                        <td className="px-6 py-4">Write letters and basic words</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold bg-gray-50 text-brand-navy">BEGINNER 2</td>
                        <td className="px-6 py-4">Identify basic words</td>
                        <td className="px-6 py-4">Pronounce basic words</td>
                        <td className="px-6 py-4">Pronounce written words</td>
                        <td className="px-6 py-4">Write spoken words</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold bg-gray-50 text-brand-navy">BEGINNER 3</td>
                        <td className="px-6 py-4">Identify and spell spoken words</td>
                        <td className="px-6 py-4">Pronounce words with diacritics</td>
                        <td className="px-6 py-4">Read written words with diacritics</td>
                        <td className="px-6 py-4">Fill to spoken words with diacritics</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Elementary Table */}
            {activeTab === "elementary" && (
              <div className="animate-[fadeIn_0.5s_ease-out]">
                <h3 className="text-xl font-bold text-brand-navy mb-4 border-b pb-2">Elementary Level</h3>
                <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm overflow-x-auto">
                  <table className="w-full text-left min-w-[700px]">
                    <thead className="bg-[#EAE2F8] text-brand-navy font-bold text-xs uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-4 w-[15%]">Level</th>
                        <th className="px-6 py-4 w-[21%]">Listening</th>
                        <th className="px-6 py-4 w-[21%]">Speaking</th>
                        <th className="px-6 py-4 w-[21%]">Reading</th>
                        <th className="px-6 py-4 w-[22%]">Writing</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100 text-sm text-gray-700">
                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold bg-gray-50 text-brand-navy">ELEMENTARY 1</td>
                        <td className="px-6 py-4">Identify spoken sentences</td>
                        <td className="px-6 py-4">Student will learn to create their own expressions</td>
                        <td className="px-6 py-4">Students will be trained to read basic academic texts</td>
                        <td className="px-6 py-4">Students will be able to write simple sentences</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold bg-gray-50 text-brand-navy">ELEMENTARY 2</td>
                        <td className="px-6 py-4">Identify the overall meaning of advanced language</td>
                        <td className="px-6 py-4">Create basic speeches during academic events</td>
                        <td className="px-6 py-4">Students will be trained to read normal academic texts</td>
                        <td className="px-6 py-4">Students will be able to create their own writing in a basic style</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold bg-gray-50 text-brand-navy">ELEMENTARY 3</td>
                        <td className="px-6 py-4">Identify the meaning of advanced language</td>
                        <td className="px-6 py-4">Manage to have a conversation in a basic academic level</td>
                        <td className="px-6 py-4">Students will be trained to read advanced academic texts</td>
                        <td className="px-6 py-4">Students will have the capability of writing and expression basics</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Intermediate Table */}
            {activeTab === "intermediate" && (
              <div className="animate-[fadeIn_0.5s_ease-out]">
                <h3 className="text-xl font-bold text-brand-navy mb-4 border-b pb-2">Intermediate Level</h3>
                <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm overflow-x-auto">
                  <table className="w-full text-left min-w-[600px]">
                    <thead className="bg-[#EAE2F8] text-brand-navy font-bold text-xs uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-4 w-[25%]">Level</th>
                        <th className="px-6 py-4 w-[75%]">Outcome</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100 text-sm text-gray-700">
                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold bg-gray-50 text-brand-navy">INTERMEDIATE 1</td>
                        <td className="px-6 py-4">Basic grammatical structure understanding, word position allocation</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold bg-gray-50 text-brand-navy">INTERMEDIATE 2</td>
                        <td className="px-6 py-4">Advanced grammar mastery, long/complex comprehension</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold bg-gray-50 text-brand-navy">INTERMEDIATE 3</td>
                        <td className="px-6 py-4">Arabic speech style identification ability</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Advance Table */}
            {activeTab === "advance" && (
              <div className="animate-[fadeIn_0.5s_ease-out]">
                <h3 className="text-xl font-bold text-brand-navy mb-4 border-b pb-2">Advance Level</h3>
                <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm overflow-x-auto">
                  <table className="w-full text-left min-w-[600px]">
                    <thead className="bg-[#EAE2F8] text-brand-navy font-bold text-xs uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-4 w-[20%]">Level</th>
                        <th className="px-6 py-4 w-[80%]">Outcome</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100 text-sm text-gray-700">
                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold bg-gray-50 text-brand-navy">ADVANCE 1</td>
                        <td className="px-6 py-4">Students will encompass the Arabic morphology science.</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold bg-gray-50 text-brand-navy">ADVANCE 2</td>
                        <td className="px-6 py-4">Students will encompass the Arabic rhetoric science.</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold bg-gray-50 text-brand-navy">ADVANCE 3</td>
                        <td className="px-6 py-4">Students will have the capability to write essays and articles using their own expressions.</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold bg-gray-50 text-brand-navy">ADVANCE 4</td>
                        <td className="px-6 py-4">Students will be able to give lectures and oral explanation for sophisticated texts.</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold bg-gray-50 text-brand-navy">ADVANCE 5</td>
                        <td className="px-6 py-4">Students will be capable of understanding Quran and Hadith language.</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold bg-gray-50 text-brand-navy">ADVANCE 6</td>
                        <td className="px-6 py-4">Students will learn the skill of elaborating Quran and Hadith in Arabic.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* HSK Table */}
            {activeTab === "hsk" && (
              <div className="animate-[fadeIn_0.5s_ease-out]">
                <h3 className="text-xl font-bold text-brand-navy mb-4 border-b pb-2">HSK Levels</h3>
                <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm overflow-x-auto">
                  <table className="w-full text-left min-w-[600px]">
                    <thead className="bg-[#EAE2F8] text-brand-navy font-bold text-xs uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-4 w-[15%] text-center">HSK Level</th>
                        <th className="px-6 py-4 w-[15%] text-center">Vocabulary</th>
                        <th className="px-6 py-4 w-[70%]">Description</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100 text-sm text-gray-700">
                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold bg-gray-50 text-brand-navy text-center">I</td>
                        <td className="px-6 py-4 font-mono text-center">150</td>
                        <td className="px-6 py-4">Students can understand and use very simple Chinese words and phrases, meet basic needs for communication.</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold bg-gray-50 text-brand-navy text-center">II</td>
                        <td className="px-6 py-4 font-mono text-center">300</td>
                        <td className="px-6 py-4">Students have an excellent grasp of basic Chinese and can communicate in simple and routine tasks.</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold bg-gray-50 text-brand-navy text-center">III</td>
                        <td className="px-6 py-4 font-mono text-center">600</td>
                        <td className="px-6 py-4">Students can communicate in Chinese at a basic level in their daily, academic and professional lives.</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold bg-gray-50 text-brand-navy text-center">IV</td>
                        <td className="px-6 py-4 font-mono text-center">1,200</td>
                        <td className="px-6 py-4">Students can converse in Chinese on a wide range of topics and are able to communicate fluently with native Chinese speakers.</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold bg-gray-50 text-brand-navy text-center">V</td>
                        <td className="px-6 py-4 font-mono text-center">2,500</td>
                        <td className="px-6 py-4">Students can read Chinese newspapers and magazines, enjoy Chinese films and plays, and give a full-length speech in Chinese.</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-bold bg-gray-50 text-brand-navy text-center">VI</td>
                        <td className="px-6 py-4 font-mono text-center">5,000+</td>
                        <td className="px-6 py-4">Students can easily comprehend written and spoken information in Chinese and can effectively express themselves in Chinese.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
