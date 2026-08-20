import { useEffect, useState } from "react";
import {
  Github,
  ExternalLink,
  ChevronLeft,
  Filter,
  Brain,
  Database,
  BarChart3,
  Code2,
  Cpu,
  Terminal,
  Layers,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { projects } from "../data/PortfolioData";
import "./Projects.css";

import {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiTypescript,
  SiPython,
  SiTensorflow,
  SiMongodb,
  SiPostgresql,
  SiDocker,
  SiGit,
  SiGithub,
  SiTailwindcss,
  SiExpress,
  SiFlask,
  SiFastapi,
  SiOpenai,
  SiNumpy,
  SiPandas,
  SiJupyter,
  SiVercel,
  SiPostman,
} from "react-icons/si";

const getTechIcon = (tech: string) => {
  const iconClass = "w-5 h-5";

  const techIconMap: Record<string, React.ReactNode> = {
    Python: <SiPython className={`${iconClass} text-blue-500`} />,
    JavaScript: <SiJavascript className={`${iconClass} text-yellow-500`} />,
    TypeScript: <SiTypescript className={`${iconClass} text-blue-600`} />,
    React: <SiReact className={`${iconClass} text-cyan-500`} />,
    "React.js": <SiReact className={`${iconClass} text-cyan-500`} />,
    "Next.js": (
      <SiNextdotjs className={`${iconClass} text-black dark:text-white`} />
    ),

    "Tailwind CSS": (
      <SiTailwindcss className={`${iconClass} text-cyan-500`} />
    ),

    "Node.js": <Code2 className={`${iconClass} text-green-600`} />,
    "Express.js": (
      <SiExpress className={`${iconClass} text-black dark:text-white`} />
    ),

    MongoDB: <SiMongodb className={`${iconClass} text-green-600`} />,
    PostgreSQL: <SiPostgresql className={`${iconClass} text-blue-600`} />,

    Pandas: <SiPandas className={`${iconClass} text-indigo-600`} />,
    NumPy: <SiNumpy className={`${iconClass} text-blue-600`} />,
    Matplotlib: <BarChart3 className={`${iconClass} text-orange-500`} />,

    Flask: (
      <SiFlask className={`${iconClass} text-black dark:text-white`} />
    ),
    FastAPI: <SiFastapi className={`${iconClass} text-teal-500`} />,

    TensorFlow: <SiTensorflow className={`${iconClass} text-orange-500`} />,
    "Scikit-Learn": <Brain className={`${iconClass} text-orange-500`} />,
  
    OpenCV: <Cpu className={`${iconClass} text-green-600`} />,
    "Computer Vision": <Brain className={`${iconClass} text-purple-500`} />,
    "Pose Estimation": <Brain className={`${iconClass} text-pink-500`} />,

    "Gemini 2.5 Flash": (
      <Brain className={`${iconClass} text-blue-500`} />
    ),
    "Gemini API": <Brain className={`${iconClass} text-blue-500`} />,
    OpenAI: <SiOpenai className={`${iconClass} text-purple-600`} />,

    RAG: <Brain className={`${iconClass} text-indigo-500`} />,
    "Multi-Agent AI": <Layers className={`${iconClass} text-purple-500`} />,
    ChromaDB: <Database className={`${iconClass} text-green-600`} />,

    "Power BI": <BarChart3 className={`${iconClass} text-yellow-600`} />,
    EDA: <BarChart3 className={`${iconClass} text-blue-500`} />,
    SQL: <Database className={`${iconClass} text-blue-600`} />,

    Git: <SiGit className={`${iconClass} text-orange-600`} />,
    GitHub: <SiGithub className={`${iconClass} text-gray-800 dark:text-white`} />,
    Docker: <SiDocker className={`${iconClass} text-blue-500`} />,

    Vercel: (
      <SiVercel className={`${iconClass} text-black dark:text-white`} />
    ),
    Postman: <SiPostman className={`${iconClass} text-orange-500`} />,
    Jupyter: <SiJupyter className={`${iconClass} text-orange-500`} />,

    "Playwright": <Terminal className={`${iconClass} text-green-600`} />,
    "NLTK VADER": <Brain className={`${iconClass} text-purple-500`} />,
    Plotly: <BarChart3 className={`${iconClass} text-blue-500`} />,
    WordCloud: <Layers className={`${iconClass} text-purple-500`} />,
  };

  return (
    techIconMap[tech] || (
      <span className="text-xs text-gray-500 dark:text-gray-400">
        •
      </span>
    )
  );
};

export function AllProjects() {
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  const navigate = useNavigate();

  /*
   * These categories match PortfolioData.ts exactly.
   */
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
          (project) => project.category === selectedCategory
        );

  useEffect(() => {
    window.scrollTo(0, 0);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const handleBackClick = () => {
    navigate("/");

    setTimeout(() => {
      const projectsSection = document.getElementById("projects");

      if (projectsSection) {
        projectsSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 100);
  };

  return (
    <section
      id="all-projects"
      className="py-20 px-4 min-h-screen"
    >
      <div className="container mx-auto">

        {/* Back Button */}
        <nav className="mb-8">
          <button
            type="button"
            onClick={handleBackClick}
            className="
              px-4 py-2
              bg-transparent
              text-blue-600
              border border-blue-600
              rounded-md
              hover:bg-blue-100
              hover:text-blue-700
              dark:border-white
              dark:text-white
              dark:hover:bg-gray-800
              flex items-center
              space-x-2
              transition-all
              duration-200
            "
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Back to Projects</span>
          </button>
        </nav>

        {/* Section Header */}
        <div className="text-center mb-12 relative">

          <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
            <div
              className="
                w-32 h-32
                bg-blue-100
                dark:bg-blue-900/20
                rounded-full
                blur-3xl
                opacity-30
              "
            />
          </div>

          <h2
            className="
              text-4xl
              md:text-5xl
              font-bold
              text-gray-800
              dark:text-white
              mb-4
              relative
              inline-block
              group
            "
          >
            <span
              className="
                bg-gradient-to-r
                from-blue-600
                via-purple-600
                to-blue-600
                bg-clip-text
                text-transparent
                btn-shine
              "
            >
              All Projects
            </span>

            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
              <div className="w-8 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 mt-0.5 mx-auto opacity-60" />
            </div>

            <div className="absolute left-0 top-1/2 -translate-x-6 -translate-y-1/2 hidden md:block">
              <div className="w-2 h-2 bg-blue-500 rounded-full opacity-60" />
            </div>

            <div className="absolute right-0 top-1/2 translate-x-6 -translate-y-1/2 hidden md:block">
              <div className="w-2 h-2 bg-purple-500 rounded-full opacity-60" />
            </div>
          </h2>

          <p className="text-gray-500 dark:text-gray-400 text-sm font-light tracking-wider uppercase opacity-70">
            All Featured Work
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center items-center gap-4 mb-8">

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
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`
                  px-4
                  py-2
                  rounded-full
                  text-sm
                  font-medium
                  transition-all
                  duration-200
                  ${
                    selectedCategory === category
                      ? "bg-blue-600 text-white shadow-lg scale-105"
                      : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                  }
                `}
              >
                {category}
              </button>
            ))}

          </div>
        </div>

        {/* Project Count */}
        <div className="text-center mb-8">
          <p className="text-gray-600 dark:text-gray-400">
            Showing{" "}
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              {filteredProjects.length}
            </span>{" "}
            {selectedCategory === "All"
              ? "projects"
              : `${selectedCategory} projects`}
          </p>
        </div>

        {/* Projects Grid */}
        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-3
            gap-8
            max-w-7xl
            mx-auto
          "
        >
          {filteredProjects.map((project, index) => (

            <div
              key={`${project.title}-${project.category}`}
              className="
                bg-white
                dark:bg-gray-900
                rounded-lg
                overflow-hidden
                shadow-lg
                group
                h-full
                flex
                flex-col
                project-card
              "
            >

              {loading ? (

                /* Loading Skeleton */
                <div className="animate-pulse h-full flex flex-col">

                  <div className="h-48 bg-gray-300 dark:bg-gray-700" />

                  <div className="p-6 flex-1">

                    <div className="h-6 bg-gray-300 dark:bg-gray-700 mb-4 rounded" />

                    <div className="h-4 bg-gray-300 dark:bg-gray-700 mb-2 rounded" />

                    <div className="h-4 bg-gray-300 dark:bg-gray-700 mb-2 rounded" />

                    <div className="h-4 bg-gray-300 dark:bg-gray-700 mb-4 rounded" />

                    <div className="flex gap-2 mt-6">
                      <div className="h-8 w-8 bg-gray-300 dark:bg-gray-700 rounded-full" />
                      <div className="h-8 w-8 bg-gray-300 dark:bg-gray-700 rounded-full" />
                      <div className="h-8 w-8 bg-gray-300 dark:bg-gray-700 rounded-full" />
                    </div>

                  </div>
                </div>

              ) : (

                <>
                  {/* Project Image */}
                  <div className="relative overflow-hidden">

                    <img
                      src={project.image}
                      alt={project.title}
                      className="
                        w-full
                        h-48
                        object-cover
                        transform
                        group-hover:scale-110
                        transition-transform
                        duration-500
                      "
                      loading={index < 3 ? "eager" : "lazy"}
                      onError={(event) => {
                        console.warn(
                          `Project image not available yet: ${project.image}`
                        );

                        event.currentTarget.style.display = "none";
                      }}
                    />

                    {/* Category */}
                    <div className="absolute top-2 right-2">
                      <span
                        className="
                          px-2
                          py-1
                          bg-black/70
                          text-white
                          text-xs
                          rounded-full
                        "
                      >
                        {project.category}
                      </span>
                    </div>

                    {/* Hover Links */}
                    <div
                      className="
                        absolute
                        inset-0
                        bg-black/50
                        opacity-0
                        group-hover:opacity-100
                        transition-opacity
                        duration-300
                        flex
                        items-center
                        justify-center
                        gap-4
                      "
                    >

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="
                            p-3
                            bg-white
                            rounded-full
                            hover:bg-gray-100
                            transition-colors
                          "
                          aria-label={`View ${project.title} on GitHub`}
                        >
                          <Github className="w-6 h-6 text-gray-900" />
                        </a>
                      )}

                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="
                            p-3
                            bg-white
                            rounded-full
                            hover:bg-gray-100
                            transition-colors
                          "
                          aria-label={`View live demo of ${project.title}`}
                        >
                          <ExternalLink className="w-6 h-6 text-gray-900" />
                        </a>
                      )}

                    </div>
                  </div>

                  {/* Project Content */}
                  <div
                    className="
                      p-6
                      flex-1
                      flex
                      flex-col
                    "
                  >

                    <div className="flex items-start justify-between gap-3 mb-3">

                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {project.title}
                      </h3>

                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="
                            shrink-0
                            inline-flex
                            items-center
                            gap-1
                            px-3
                            py-1
                            bg-green-100
                            hover:bg-green-200
                            dark:bg-green-900/50
                            dark:hover:bg-green-800
                            text-green-700
                            dark:text-green-300
                            text-sm
                            font-medium
                            rounded-full
                            transition-all
                            duration-200
                            hover:scale-105
                          "
                        >
                          <ExternalLink className="w-3 h-3" />
                          Live
                        </a>
                      )}

                    </div>

                    <p
                      className="
                        text-gray-600
                        dark:text-gray-300
                        leading-relaxed
                        flex-1
                      "
                    >
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mt-5 flex flex-wrap gap-2">

                      {project.technologies.map((tech, techIndex) => {

                        const techId =
                          `${project.title}-${tech}-${techIndex}`;

                        const isHovered =
                          hoveredTech === techId;

                        return (
                          <div
                            key={techId}
                            className="
                              relative
                              flex
                              items-center
                              justify-center
                              w-9
                              h-9
                              bg-gray-100
                              dark:bg-gray-800
                              rounded-full
                              hover:bg-gray-200
                              dark:hover:bg-gray-700
                              transition-all
                              duration-200
                              hover:scale-110
                            "
                            onMouseEnter={() =>
                              setHoveredTech(techId)
                            }
                            onMouseLeave={() =>
                              setHoveredTech(null)
                            }
                          >

                            {getTechIcon(tech)}

                            {isHovered && (
                              <div
                                className="
                                  absolute
                                  bottom-full
                                  mb-2
                                  left-1/2
                                  -translate-x-1/2
                                  px-3
                                  py-1.5
                                  bg-black
                                  dark:bg-white
                                  text-white
                                  dark:text-black
                                  text-xs
                                  rounded-lg
                                  whitespace-nowrap
                                  z-[100]
                                  shadow-lg
                                "
                              >
                                {tech}

                                <div
                                  className="
                                    absolute
                                    top-full
                                    left-1/2
                                    -translate-x-1/2
                                    w-0
                                    h-0
                                    border-l-[4px]
                                    border-r-[4px]
                                    border-t-[4px]
                                    border-transparent
                                    border-t-black
                                    dark:border-t-white
                                  "
                                />
                              </div>
                            )}

                          </div>
                        );
                      })}

                    </div>

                  </div>
                </>
              )}

            </div>
          ))}

        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 dark:text-gray-400">
              No projects found in this category.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}