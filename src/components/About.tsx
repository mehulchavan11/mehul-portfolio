import React from "react";

const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="section-padding bg-white relative overflow-hidden dark:bg-black"
    >
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 dark:bg-blue-900/10 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-100 dark:bg-purple-900/10 rounded-full blur-3xl opacity-20" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 relative">
          <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
            <div className="w-32 h-32 bg-blue-100 dark:bg-blue-900/20 rounded-full blur-3xl opacity-30" />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4 relative inline-block group">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent btn-shine relative">
              About Me

              <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent opacity-0 group-hover:opacity-50 transition-opacity duration-300 blur-sm" />
            </span>

            {/* Underline */}
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
              <div className="w-8 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 mt-0.5 mx-auto opacity-60" />
            </div>

            {/* Side dots */}
            <div className="absolute left-0 top-1/2 transform -translate-x-8 -translate-y-1/2 hidden md:block">
              <div className="w-2 h-2 bg-blue-500 rounded-full opacity-60" />
            </div>

            <div className="absolute right-0 top-1/2 transform translate-x-8 -translate-y-1/2 hidden md:block">
              <div className="w-2 h-2 bg-purple-500 rounded-full opacity-60" />
            </div>
          </h2>

          <p className="text-gray-500 dark:text-gray-400 text-sm font-light tracking-wider uppercase opacity-70">
            My Journey & Expertise
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            
            {/* Introduction */}
            <div className="lg:col-span-3">
              <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 p-6 md:p-8 hover:shadow-xl transition-all duration-300">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-5 btn-shine">
                  I'm Mehul Chavan
                </h3>

                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
                  I'm a Computer Science & Engineering graduate with hands-on
                  experience in Python, SQL, data applications, automation,
                  software development, and modern AI technologies.
                </p>

                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
                  My work focuses on building practical solutions that turn
                  data and complex problems into useful applications. I've
                  worked on AI-powered platforms, data analytics dashboards,
                  machine learning and NLP applications, automation workflows,
                  and full-stack applications.
                </p>

                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  I'm particularly interested in{" "}
                  <span className="font-semibold text-blue-600 dark:text-blue-400">
                    Artificial Intelligence, Generative AI, Data Analytics,
                    Machine Learning, and Data Engineering
                  </span>
                  , while continuing to strengthen my software engineering and
                  problem-solving skills.
                </p>
              </div>
            </div>

            {/* Profile Highlights */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">

              {/* Education */}
              <div className="bg-white dark:bg-gray-900 p-5 rounded-xl shadow-lg border border-gray-200 dark:border-gray-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                <h4 className="font-semibold text-blue-600 dark:text-blue-400 mb-2 flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-2 group-hover:scale-125 transition-transform" />
                  Education
                </h4>

                <p className="text-gray-700 dark:text-gray-300 font-medium">
                  B.Tech in Computer Science & Engineering
                </p>

                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                  DKTE's Textile & Engineering Institute
                </p>

                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                  2022 – 2026 · CGPA 7.23/10
                </p>
              </div>

              {/* Focus */}
              <div className="bg-white dark:bg-gray-900 p-5 rounded-xl shadow-lg border border-gray-200 dark:border-gray-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                <h4 className="font-semibold text-purple-600 dark:text-purple-400 mb-2 flex items-center">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mr-2 group-hover:scale-125 transition-transform" />
                  Focus Areas
                </h4>

                <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                  Generative AI · Data Analytics · Machine Learning · Data
                  Engineering
                </p>
              </div>

              {/* Email */}
              <div className="bg-white dark:bg-gray-900 p-5 rounded-xl shadow-lg border border-gray-200 dark:border-gray-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group sm:col-span-2 lg:col-span-1">
                <h4 className="font-semibold text-cyan-600 dark:text-cyan-400 mb-2 flex items-center">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full mr-2 group-hover:scale-125 transition-transform" />
                  Email
                </h4>

                <a
                  href="mailto:mehulchavan1111@gmail.com"
                  className="text-gray-700 dark:text-gray-300 text-sm break-all hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  mehulchavan1111@gmail.com
                </a>
              </div>

              {/* Availability */}
              <div className="bg-white dark:bg-gray-900 p-5 rounded-xl shadow-lg border border-gray-200 dark:border-gray-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group sm:col-span-2 lg:col-span-1">
                <h4 className="font-semibold text-green-600 dark:text-green-400 mb-2 flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2 group-hover:scale-125 transition-transform" />
                  Availability
                </h4>

                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />

                  <p className="text-gray-700 dark:text-gray-300 font-medium text-sm">
                    Open to full-time opportunities
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Expertise Strip */}
          <div className="mt-8 bg-gradient-to-r from-blue-50 via-purple-50 to-blue-50 dark:from-blue-950/20 dark:via-purple-950/20 dark:to-blue-950/20 rounded-2xl border border-blue-100 dark:border-gray-800 p-6">
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-gray-600 dark:text-gray-300 font-medium">
              <span>Python</span>
              <span>SQL</span>
              <span>Data Analytics</span>
              <span>Generative AI</span>
              <span>Machine Learning</span>
              <span>RAG</span>
              <span>Automation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;