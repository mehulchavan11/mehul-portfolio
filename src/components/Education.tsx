import React from "react";
import { GraduationCap, Calendar, Award } from "lucide-react";
import { education } from "../data/PortfolioData";

const Education: React.FC = () => {
  return (
    <section
      id="education"
      className="py-20 overflow-hidden relative"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 dark:bg-blue-900/10 rounded-full blur-3xl opacity-30" />

        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-100 dark:bg-purple-900/10 rounded-full blur-3xl opacity-20" />
      </div>

      <div className="container mx-auto px-4 relative z-10">

        {/* ================= SECTION HEADER ================= */}
        <div className="text-center mb-16 relative">

          <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
            <div className="w-32 h-32 bg-blue-100 dark:bg-blue-900/20 rounded-full blur-3xl opacity-30" />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4 relative inline-block group">

            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent btn-shine relative">
              Education

              <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent opacity-0 group-hover:opacity-50 transition-opacity duration-300 blur-sm" />
            </span>

            {/* Underline */}
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">

              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />

              <div className="w-8 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 mt-0.5 mx-auto opacity-60" />

            </div>

            {/* Side dots */}
            <div className="hidden md:block absolute left-0 top-1/2 transform -translate-x-6 -translate-y-1/2">
              <div className="w-2 h-2 bg-blue-500 rounded-full opacity-60" />
            </div>

            <div className="hidden md:block absolute right-0 top-1/2 transform translate-x-6 -translate-y-1/2">
              <div className="w-2 h-2 bg-purple-500 rounded-full opacity-60" />
            </div>

          </h2>

          <p className="text-gray-500 dark:text-gray-400 text-sm font-light tracking-wider uppercase opacity-70">
            Academic Journey
          </p>
        </div>

        {/* ================= TIMELINE ================= */}
        <div className="relative max-w-5xl mx-auto">

          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-400 via-purple-500 to-blue-400 opacity-40 transform -translate-x-1/2" />

          {education.map((item, index) => {

            const isEven = index % 2 === 0;

            return (
              <div
                key={`${item.degree}-${index}`}
                className="relative mb-12 md:mb-16 last:mb-0"
              >

                {/* Timeline Icon */}
                <div className="hidden md:flex absolute left-1/2 top-8 transform -translate-x-1/2 z-20">

                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 border-4 border-white dark:border-black shadow-lg flex items-center justify-center">

                    <GraduationCap
                      size={18}
                      className="text-white"
                    />

                  </div>

                </div>

                {/* Mobile Icon */}
                <div className="md:hidden flex items-center mb-4">

                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg flex items-center justify-center mr-3">

                    <GraduationCap
                      size={18}
                      className="text-white"
                    />

                  </div>

                  <div className="h-px flex-1 bg-gradient-to-r from-blue-400 to-transparent" />

                </div>

                {/* Desktop alternating layout */}
                <div
                  className={`flex flex-col md:flex-row items-center ${
                    isEven ? "" : "md:flex-row-reverse"
                  }`}
                >

                  {/* Content */}
                  <div className="w-full md:w-1/2 px-0 md:px-10">

                    <div className="group bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-lg p-6 md:p-7 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">

                      {/* Date */}
                      <div className="flex items-center mb-4">

                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900">

                          <Calendar
                            size={14}
                            className="text-blue-600 dark:text-blue-400"
                          />

                          <span className="text-xs font-semibold text-blue-700 dark:text-blue-300">
                            {item.duration}
                          </span>

                        </div>

                      </div>

                      {/* Degree */}
                      <h3 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white mb-2">

                        {item.degree}

                      </h3>

                      {/* Institution */}
                      <p className="text-blue-600 dark:text-blue-400 font-medium mb-4">

                        {item.institution}

                      </p>

                      {/* Description */}
                      <div className="flex items-start gap-2">

                        <Award
                          size={17}
                          className="text-purple-500 mt-0.5 flex-shrink-0"
                        />

                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">

                          {item.description}

                        </p>

                      </div>

                    </div>

                  </div>

                  {/* Empty opposite side */}
                  <div className="hidden md:block w-1/2" />

                </div>
              </div>
            );
          })}
        </div>

        {/* ================= SUMMARY ================= */}
        <div className="max-w-3xl mx-auto mt-14">

          <div className="text-center bg-gradient-to-r from-blue-50 via-purple-50 to-blue-50 dark:from-blue-950/20 dark:via-purple-950/20 dark:to-blue-950/20 rounded-2xl border border-blue-100 dark:border-gray-800 p-6">

            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">

              Built a strong foundation in Computer Science & Engineering,
              progressing from academic fundamentals to practical work across
              software development, data analytics, machine learning, and
              modern AI technologies.

            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Education;