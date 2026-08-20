import React, { useState } from "react";
import { Github, ExternalLink, Filter } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { projects } from "../data/PortfolioData";
import "./Projects.css";

import {
  SiPython,
  SiPostgresql,
  SiMongodb,
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiTailwindcss,
  SiExpress,
  SiPandas,
  SiNumpy,
  SiFlask,
  SiOpencv,
  SiScikitlearn,
  SiStreamlit,
  SiGithub,
} from "react-icons/si";

import {
  Brain,
  Database,
  BarChart3,
  FileText,
  Globe,
  Code2,
  Cpu,
  Eye,
  MessageSquare,
  Bot,
} from "lucide-react";

const getTechIcon = (tech: string): React.ReactNode => {
  const techIconMap: Record<string, React.ReactNode> = {
    // ================= PROGRAMMING =================
    Python: <SiPython className="w-5 h-5 text-blue-500" />,
    JavaScript: <SiJavascript className="w-5 h-5 text-yellow-500" />,

    // ================= AI / GENERATIVE AI =================
    "Generative AI": (
      <Bot className="w-5 h-5 text-purple-500" />
    ),

    "Multi-Agent AI": (
      <Brain className="w-5 h-5 text-indigo-500" />
    ),

    RAG: (
      <Brain className="w-5 h-5 text-indigo-500" />
    ),

    "Gemini 2.5 Flash": (
      <Brain className="w-5 h-5 text-blue-500" />
    ),

    "Gemini API": (
      <Brain className="w-5 h-5 text-blue-500" />
    ),

    LLMs: (
      <MessageSquare className="w-5 h-5 text-purple-500" />
    ),

    // ================= DATA =================
    Pandas: (
      <SiPandas className="w-5 h-5 text-purple-600" />
    ),

    NumPy: (
      <SiNumpy className="w-5 h-5 text-blue-600" />
    ),

    "Scikit-Learn": (
      <SiScikitlearn className="w-5 h-5 text-orange-500" />
    ),

    EDA: (
      <BarChart3 className="w-5 h-5 text-cyan-500" />
    ),

    "Data Analytics": (
      <BarChart3 className="w-5 h-5 text-cyan-500" />
    ),

    "Power BI": (
      <BarChart3 className="w-5 h-5 text-yellow-600" />
    ),

    // ================= DATABASES =================
    PostgreSQL: (
      <SiPostgresql className="w-5 h-5 text-blue-600" />
    ),

    SQL: (
      <Database className="w-5 h-5 text-indigo-500" />
    ),

    MongoDB: (
      <SiMongodb className="w-5 h-5 text-green-600" />
    ),

    ChromaDB: (
      <Database className="w-5 h-5 text-orange-500" />
    ),

    // ================= WEB / FULL STACK =================
    "React.js": (
      <SiReact className="w-5 h-5 text-cyan-500" />
    ),

    "Next.js": (
      <SiNextdotjs className="w-5 h-5 text-black dark:text-white" />
    ),

    "Tailwind CSS": (
      <SiTailwindcss className="w-5 h-5 text-cyan-500" />
    ),

    /*
     * Node.js icon intentionally uses Lucide Code2.
     * This avoids SiNodejs compatibility issues with react-icons.
     */
    "Node.js": (
      <Code2 className="w-5 h-5 text-green-600" />
    ),

    "Express.js": (
      <SiExpress className="w-5 h-5 text-gray-700 dark:text-gray-200" />
    ),

    Flask: (
      <SiFlask className="w-5 h-5 text-gray-700 dark:text-gray-200" />
    ),

    Streamlit: (
      <SiStreamlit className="w-5 h-5 text-red-500" />
    ),

    // ================= NLP / SCRAPING =================
    /*
     * Playwright uses Globe instead of SiPlaywright
     * for compatibility with the installed icon package.
     */
    Playwright: (
      <Globe className="w-5 h-5 text-green-600" />
    ),

    "NLTK VADER": (
      <MessageSquare className="w-5 h-5 text-purple-500" />
    ),

    Plotly: (
      <BarChart3 className="w-5 h-5 text-blue-500" />
    ),

    Matplotlib: (
      <BarChart3 className="w-5 h-5 text-blue-600" />
    ),

    WordCloud: (
      <FileText className="w-5 h-5 text-indigo-500" />
    ),

    // ================= COMPUTER VISION =================
    OpenCV: (
      <SiOpencv className="w-5 h-5 text-green-600" />
    ),

    "Computer Vision": (
      <Eye className="w-5 h-5 text-indigo-500" />
    ),

    "Pose Estimation": (
      <Eye className="w-5 h-5 text-cyan-500" />
    ),

    MediaPipe: (
      <Cpu className="w-5 h-5 text-blue-500" />
    ),

    // ================= OTHER =================
    Git: (
      <SiGithub className="w-5 h-5 text-gray-700 dark:text-white" />
    ),

    GitHub: (
      <SiGithub className="w-5 h-5 text-gray-700 dark:text-white" />
    ),

    "GitHub Actions": (
      <SiGithub className="w-5 h-5 text-blue-500" />
    ),

    Clerk: (
      <Code2 className="w-5 h-5 text-purple-500" />
    ),

    "Web Scraping": (
      <Globe className="w-5 h-5 text-cyan-500" />
    ),
  };

  return (
    techIconMap[tech] || (
      <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">
        •
      </span>
    )
  );
};

export function Projects() {
  const [selectedCategory, setSelectedCategory] =
    useState<string>("All");

  const [hoveredTech, setHoveredTech] =
    useState<string | null>(null);

  const navigate = useNavigate();

  const categories = [
    "All",
    "AI",
    "Full Stack",
    "Data Analytics",
    "ML",
  ];

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter(
          (project) =>
            project.category === selectedCategory
        );

  return (
    <section
      id="projects"
      className="py-20 px-4 overflow-hidden relative"
    >
      <div className="container mx-auto">

        {/* ================= SECTION HEADER ================= */}

        <div className="text-center mb-12 relative">

          <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
            <div className="w-32 h-32 bg-blue-100 dark:bg-blue-900/20 rounded-full blur-3xl opacity-30" />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-4 relative inline-block group">

            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent btn-shine relative">
              Projects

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
            Featured Work
          </p>
        </div>

        {/* ================= FILTER ================= */}

        <div className="flex flex-wrap justify-center items-center gap-4 mb-10">

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500 dark:text-gray-400" />

            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Filter by:
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-2">

            {categories.map((category) => (
              <button
                key={category}
                onClick={() =>
                  setSelectedCategory(category)
                }
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white shadow-lg scale-105"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                {category}
              </button>
            ))}

          </div>
        </div>

        {/* ================= PROJECT CARDS ================= */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">

          {filteredProjects
            .slice(0, 3)
            .map((project, index) => (

            <article
              key={`${project.title}-${project.category}`}
              className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg group h-full flex flex-col border border-gray-200 dark:border-gray-800 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >

              {/* ================= IMAGE ================= */}

              <div className="relative overflow-hidden project-card-content">

                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  className="w-full h-52 object-cover transform group-hover:scale-105 transition-transform duration-500"
                  loading={
                    index < 3 ? "eager" : "lazy"
                  }
                />

                {/* Category */}
                <div className="absolute top-3 right-3">

                  <span className="px-3 py-1 bg-black/70 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                    {project.category}
                  </span>

                </div>

                {/* Image hover actions */}
                <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white rounded-full hover:bg-gray-100 transition-all duration-200 hover:scale-110"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <Github className="w-5 h-5 text-gray-900" />
                  </a>

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white rounded-full hover:bg-gray-100 transition-all duration-200 hover:scale-110"
                      aria-label={`View ${project.title} live`}
                    >
                      <ExternalLink className="w-5 h-5 text-gray-900" />
                    </a>
                  )}

                </div>
              </div>

              {/* ================= CONTENT ================= */}

              <div className="p-6 flex-1 flex flex-col">

                <div className="flex items-start justify-between gap-3 mb-3">

                  <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                    {project.title}
                  </h3>

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 inline-flex items-center gap-1 px-3 py-1 bg-green-100 hover:bg-green-200 dark:bg-green-900/50 dark:hover:bg-green-900 text-green-700 dark:text-green-300 text-xs font-semibold rounded-full transition-all duration-200 hover:scale-105"
                    >
                      <ExternalLink className="w-3 h-3" />
                      Live
                    </a>
                  )}

                </div>

                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed flex-1">
                  {project.description}
                </p>

                {/* ================= TECHNOLOGIES ================= */}

                <div className="mt-5 flex flex-wrap gap-2">

                  {project.technologies.map(
                    (tech, techIndex) => {

                      const techId =
                        `${project.title}-${tech}-${techIndex}`;

                      return (
                        <div
                          key={techId}
                          className="relative flex items-center justify-center w-9 h-9 bg-gray-100 dark:bg-gray-800/80 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-200 hover:scale-110"
                          onMouseEnter={() =>
                            setHoveredTech(techId)
                          }
                          onMouseLeave={() =>
                            setHoveredTech(null)
                          }
                        >

                          {getTechIcon(tech)}

                          {hoveredTech === techId && (
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-black dark:bg-white text-white dark:text-black text-xs rounded-lg whitespace-nowrap z-[100] shadow-lg">

                              {tech}

                              <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[4px] border-r-[4px] border-t-[4px] border-transparent border-t-black dark:border-t-white" />

                            </div>
                          )}

                        </div>
                      );
                    }
                  )}

                </div>

                {/* ================= GITHUB ================= */}

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 font-medium text-sm hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
                >
                  <Github className="w-4 h-4" />
                  View on GitHub
                </a>

              </div>
            </article>

          ))}

        </div>

        {/* ================= EMPTY STATE ================= */}

        {filteredProjects.length === 0 && (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            No projects found in this category.
          </div>
        )}

        {/* ================= SHOW MORE ================= */}

        {projects.length > 3 && (
          <div className="text-center mt-12">

            <button
              onClick={() =>
                navigate("/all-projects")
              }
              className="px-6 py-3 bg-transparent text-blue-600 dark:text-blue-400 border border-blue-600 dark:border-blue-400 rounded-lg font-medium hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-all duration-200 hover:scale-105"
            >
              View All Projects
            </button>

          </div>
        )}

      </div>
    </section>
  );
}