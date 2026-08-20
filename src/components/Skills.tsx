import { motion } from "framer-motion";
import {
  BarChart3,
  Bot,
  Brain,
  Code2,
  Database,
  Globe,
  LineChart,
  Monitor,
  Terminal,
  Workflow,
} from "lucide-react";

import {
  SiPython,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiTensorflow,
  SiOpencv,
  SiFlask,
  SiStreamlit,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiOracle,
  SiGit,
  SiGithub,
  SiJupyter,
  SiLangchain,
  SiGoogle,
  SiUipath,
} from "react-icons/si";

import { SkillLogosScroll } from "./SkillLogosScroll";
import "./Skills.css";

export function Skills() {
  const getSkillColor = (skillName: string): string => {
    const colorMap: Record<string, string> = {
      // Programming
      Python: "bg-blue-600 hover:bg-blue-700",
      SQL: "bg-indigo-600 hover:bg-indigo-700",
      JavaScript: "bg-yellow-500 hover:bg-yellow-600",
      HTML: "bg-orange-600 hover:bg-orange-700",
      CSS: "bg-blue-500 hover:bg-blue-600",

      // AI & Machine Learning
      "Generative AI": "bg-purple-600 hover:bg-purple-700",
      LLMs: "bg-violet-600 hover:bg-violet-700",
      RAG: "bg-indigo-600 hover:bg-indigo-700",
      LangChain: "bg-green-700 hover:bg-green-800",
      "Google Gemini": "bg-blue-600 hover:bg-blue-700",
      "Machine Learning": "bg-orange-600 hover:bg-orange-700",
      "Scikit-learn": "bg-orange-500 hover:bg-orange-600",
      TensorFlow: "bg-orange-600 hover:bg-orange-700",
      NLP: "bg-pink-600 hover:bg-pink-700",
      "Computer Vision": "bg-cyan-600 hover:bg-cyan-700",
      OpenCV: "bg-green-600 hover:bg-green-700",
      MediaPipe: "bg-blue-600 hover:bg-blue-700",
      "VADER Sentiment": "bg-purple-600 hover:bg-purple-700",

      // Data Analytics
      Pandas: "bg-purple-600 hover:bg-purple-700",
      NumPy: "bg-indigo-600 hover:bg-indigo-700",
      Matplotlib: "bg-blue-600 hover:bg-blue-700",
      "Power BI": "bg-yellow-600 hover:bg-yellow-700",
      Excel: "bg-green-600 hover:bg-green-700",
      "Data Analysis": "bg-purple-600 hover:bg-purple-700",
      "Data Visualization": "bg-cyan-600 hover:bg-cyan-700",

      // Databases
      PostgreSQL: "bg-blue-700 hover:bg-blue-800",
      MySQL: "bg-blue-600 hover:bg-blue-700",
      Oracle: "bg-red-600 hover:bg-red-700",
      MongoDB: "bg-green-600 hover:bg-green-700",

      // Development
      Flask: "bg-gray-700 hover:bg-gray-800",
      Streamlit: "bg-red-600 hover:bg-red-700",
      "Web Scraping": "bg-cyan-600 hover:bg-cyan-700",

      // RPA & Automation
      UiPath: "bg-orange-600 hover:bg-orange-700",
      "Neural Flow": "bg-purple-600 hover:bg-purple-700",
      RPA: "bg-indigo-600 hover:bg-indigo-700",

      // Tools
      Git: "bg-red-600 hover:bg-red-700",
      GitHub:
        "bg-gray-800 hover:bg-gray-900 dark:bg-gray-200 dark:hover:bg-gray-100 dark:text-black",
      Jupyter: "bg-orange-500 hover:bg-orange-600",
      "VS Code": "bg-blue-600 hover:bg-blue-700",
    };

    return colorMap[skillName] || "bg-blue-600 hover:bg-blue-700";
  };

  const skillCategories = [
    {
      category: "Programming",
      icon: Terminal,
      skills: [
        { name: "Python", icon: SiPython },
        { name: "SQL", icon: Database },
        { name: "JavaScript", icon: SiJavascript },
        { name: "HTML", icon: SiHtml5 },
        { name: "CSS", icon: SiCss3 },
      ],
    },
    {
      category: "AI & Machine Learning",
      icon: Brain,
      skills: [
        { name: "Generative AI", icon: Bot },
        { name: "LLMs", icon: Bot },
        { name: "RAG", icon: Bot },
        { name: "LangChain", icon: SiLangchain },
        { name: "Google Gemini", icon: SiGoogle },
        { name: "Machine Learning", icon: Brain },
        { name: "Scikit-learn", icon: SiScikitlearn },
        { name: "TensorFlow", icon: SiTensorflow },
        { name: "NLP", icon: Brain },
        { name: "Computer Vision", icon: SiOpencv },
        { name: "OpenCV", icon: SiOpencv },
        { name: "MediaPipe", icon: Brain },
        { name: "VADER Sentiment", icon: Brain },
      ],
    },
    {
      category: "Data Analytics",
      icon: BarChart3,
      skills: [
        { name: "Pandas", icon: SiPandas },
        { name: "NumPy", icon: SiNumpy },
        { name: "Matplotlib", icon: LineChart },
        { name: "Power BI", icon: BarChart3 },
        { name: "Excel", icon: BarChart3 },
        { name: "Data Analysis", icon: BarChart3 },
        { name: "Data Visualization", icon: LineChart },
      ],
    },
    {
      category: "Databases",
      icon: Database,
      skills: [
        { name: "PostgreSQL", icon: SiPostgresql },
        { name: "MySQL", icon: SiMysql },
        { name: "Oracle", icon: SiOracle },
        { name: "MongoDB", icon: SiMongodb },
      ],
    },
    {
      category: "Development",
      icon: Code2,
      skills: [
        { name: "Flask", icon: SiFlask },
        { name: "Streamlit", icon: SiStreamlit },
        { name: "Web Scraping", icon: Globe },
      ],
    },
    {
      category: "RPA & Automation",
      icon: Workflow,
      skills: [
        { name: "UiPath", icon: SiUipath },
        { name: "Neural Flow", icon: Workflow },
        { name: "RPA", icon: Workflow },
      ],
    },
    {
      category: "Tools & Platforms",
      icon: Monitor,
      skills: [
        { name: "Git", icon: SiGit },
        { name: "GitHub", icon: SiGithub },
        { name: "Jupyter", icon: SiJupyter },
        { name: "VS Code", icon: Code2 },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="py-20 px-4 overflow-hidden relative"
    >
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 relative">
          <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
            <div className="w-32 h-32 bg-blue-100 dark:bg-blue-900/20 rounded-full blur-3xl opacity-30" />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4 relative inline-block group">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent btn-shine relative">
              Skills

              <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent opacity-0 group-hover:opacity-50 transition-opacity duration-300 blur-sm" />
            </span>

            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
              <div className="w-8 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 mt-0.5 mx-auto opacity-60" />
            </div>

            <div className="hidden md:block absolute left-0 top-1/2 transform -translate-x-6 -translate-y-1/2">
              <div className="w-2 h-2 bg-blue-500 rounded-full opacity-60" />
            </div>

            <div className="hidden md:block absolute right-0 top-1/2 transform translate-x-6 -translate-y-1/2">
              <div className="w-2 h-2 bg-purple-500 rounded-full opacity-60" />
            </div>
          </h2>

          <p className="text-gray-500 dark:text-gray-400 text-sm font-light tracking-wider uppercase opacity-70">
            Technical Expertise
          </p>
        </div>

        {/* Animated Skill Logos */}
        <SkillLogosScroll />

        {/* Skill Categories */}
        <div className="flex flex-wrap justify-center gap-8">
          {skillCategories.map((category, categoryIndex) => {
            const CategoryIcon = category.icon;

            return (
              <motion.div
                key={category.category}
                className="skill-card bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg w-full sm:w-80 lg:w-96"
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: categoryIndex * 0.1,
                  duration: 0.6,
                  ease: "easeOut",
                }}
                whileHover={{
                  scale: 1.04,
                  y: -8,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                  transition: {
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  },
                }}
              >
                {/* Category Header */}
                <motion.div
                  className="flex items-center mb-4"
                  whileHover={{ x: 5 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  }}
                >
                  <motion.div
                    whileHover={{
                      rotate: 360,
                      scale: 1.2,
                      transition: {
                        duration: 0.5,
                      },
                    }}
                  >
                    <CategoryIcon className="w-6 h-6 text-blue-500 mr-3" />
                  </motion.div>

                  <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                    {category.category}
                  </h3>
                </motion.div>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => {
                    const SkillIcon = skill.icon;

                    return (
                      <motion.span
                        key={skill.name}
                        className={`skill-badge flex items-center px-3 py-1.5 text-white text-xs font-medium rounded-lg transition-colors duration-200 ${getSkillColor(
                          skill.name
                        )}`}
                        initial={{
                          opacity: 0,
                          scale: 0.8,
                        }}
                        animate={{
                          opacity: 1,
                          scale: 1,
                        }}
                        transition={{
                          delay:
                            categoryIndex * 0.1 +
                            skillIndex * 0.05,
                          duration: 0.3,
                          ease: "easeOut",
                        }}
                        whileHover={{
                          scale: 1.08,
                          rotate: [0, -2, 2, 0],
                          transition: {
                            scale: {
                              type: "spring",
                              stiffness: 400,
                              damping: 10,
                            },
                            rotate: {
                              duration: 0.3,
                              ease: "easeInOut",
                            },
                          },
                        }}
                        whileTap={{
                          scale: 0.95,
                        }}
                      >
                        <motion.div
                          whileHover={{
                            rotate: 360,
                            transition: {
                              duration: 0.5,
                            },
                          }}
                        >
                          <SkillIcon className="w-3 h-3 mr-1.5" />
                        </motion.div>

                        {skill.name}
                      </motion.span>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}