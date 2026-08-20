import React, { useEffect, useState } from "react";
import {
  SiPython,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiTensorflow,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiOracle,
  SiGit,
  SiGithub,
  SiJupyter,
  SiFlask,
  SiStreamlit,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiUipath,
} from "react-icons/si";

import "./SkillLogosScroll.css";

interface SkillLogo {
  name: string;
  icon: React.ElementType;
  color: string;
  darkColor: string;
}

const skillLogos: SkillLogo[] = [
  {
    name: "Python",
    icon: SiPython,
    color: "#3776AB",
    darkColor: "#3776AB",
  },
  {
    name: "SQL",
    icon: SiPostgresql,
    color: "#336791",
    darkColor: "#5FA8D3",
  },
  {
    name: "Generative AI",
    icon: SiPython,
    color: "#7C3AED",
    darkColor: "#A78BFA",
  },
  {
    name: "RAG",
    icon: SiPython,
    color: "#6366F1",
    darkColor: "#818CF8",
  },
  {
    name: "Machine Learning",
    icon: SiScikitlearn,
    color: "#F7931E",
    darkColor: "#F7931E",
  },
  {
    name: "Pandas",
    icon: SiPandas,
    color: "#150458",
    darkColor: "#A78BFA",
  },
  {
    name: "NumPy",
    icon: SiNumpy,
    color: "#013243",
    darkColor: "#4DABF7",
  },
  {
    name: "TensorFlow",
    icon: SiTensorflow,
    color: "#FF6F00",
    darkColor: "#FF8A33",
  },
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    color: "#336791",
    darkColor: "#5FA8D3",
  },
  {
    name: "MySQL",
    icon: SiMysql,
    color: "#00758F",
    darkColor: "#00A5C8",
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
    color: "#47A248",
    darkColor: "#6BCB6B",
  },
  {
    name: "Oracle",
    icon: SiOracle,
    color: "#F80000",
    darkColor: "#FF4D4D",
  },
  {
    name: "Flask",
    icon: SiFlask,
    color: "#111111",
    darkColor: "#FFFFFF",
  },
  {
    name: "Streamlit",
    icon: SiStreamlit,
    color: "#FF4B4B",
    darkColor: "#FF6B6B",
  },
  {
    name: "React",
    icon: SiReact,
    color: "#61DAFB",
    darkColor: "#61DAFB",
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "#111111",
    darkColor: "#FFFFFF",
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    color: "#F7DF1E",
    darkColor: "#F7DF1E",
  },
  {
    name: "HTML",
    icon: SiHtml5,
    color: "#E34F26",
    darkColor: "#FF7043",
  },
  {
    name: "CSS",
    icon: SiCss3,
    color: "#1572B6",
    darkColor: "#42A5F5",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "#06B6D4",
    darkColor: "#22D3EE",
  },
  {
    name: "Git",
    icon: SiGit,
    color: "#F05032",
    darkColor: "#FF7043",
  },
  {
    name: "GitHub",
    icon: SiGithub,
    color: "#181717",
    darkColor: "#FFFFFF",
  },
  {
    name: "Jupyter",
    icon: SiJupyter,
    color: "#F37626",
    darkColor: "#FF8A3D",
  },
  {
    name: "UiPath",
    icon: SiUipath,
    color: "#FA4616",
    darkColor: "#FF7043",
  },
];

export const SkillLogosScroll: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const checkDarkMode = () => {
      const isDark =
        document.documentElement.classList.contains("dark") ||
        document.body.classList.contains("dark");

      setIsDarkMode(isDark);
    };

    checkDarkMode();

    const observer = new MutationObserver(checkDarkMode);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  const renderSkill = (skill: SkillLogo, index: number, prefix: string) => {
    const IconComponent = skill.icon;
    const iconColor = isDarkMode ? skill.darkColor : skill.color;

    return (
      <div
        key={`${prefix}-${skill.name}-${index}`}
        className="skill-logo-item"
      >
        <IconComponent
          className="skill-logo-icon"
          style={{
            color: iconColor,
          }}
          aria-hidden="true"
        />

        <span className="skill-logo-name">{skill.name}</span>
      </div>
    );
  };

  return (
    <div className="skill-logos-container">
      <div className="skill-logos-scroll">
        <div className="skill-logos-track">
          {skillLogos.map((skill, index) =>
            renderSkill(skill, index, "first")
          )}

          {skillLogos.map((skill, index) =>
            renderSkill(skill, index, "second")
          )}
        </div>
      </div>
    </div>
  );
};