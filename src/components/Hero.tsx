import React, { useEffect, useState } from "react";
import { ChevronDown, Download, Loader2 } from "lucide-react";
import { SiGithub, SiLinkedin, SiGmail } from "react-icons/si";
import NameAnimation from "./NameAnimation";
import Typewriter from "./TypeWriter";

const HeroSection: React.FC = () => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleResumeDownload = async () => {
    setIsDownloading(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    const link = document.createElement("a");
    link.href = "/documents/resume.pdf";
    link.download = "Mehul_Chavan_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setIsDownloading(false);
    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  // Fullscreen shortcut: F
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;

      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if (
        event.key.toLowerCase() === "f" &&
        !event.ctrlKey &&
        !event.altKey &&
        !event.metaKey &&
        !isTyping
      ) {
        event.preventDefault();

        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen?.();
        } else {
          document.exitFullscreen?.();
        }
      }
    };

    document.addEventListener("keydown", handleKeyPress);

    return () => {
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-start lg:items-center justify-center relative overflow-hidden px-4 sm:px-6 lg:px-8 pt-32 pb-12 lg:pt-0 lg:pb-0"
    >
      <div className="container mx-auto max-w-7xl z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-10 lg:gap-16 min-h-[auto] lg:min-h-[80vh]">

          {/* ================= LEFT CONTENT ================= */}
          <div className="w-full lg:w-1/2 text-center lg:text-left order-2 lg:order-1 flex flex-col justify-center items-center lg:items-start">

            <p className="text-blue-500 font-medium mb-2 text-xl sm:text-2xl md:text-3xl">
              Hello, I'm
            </p>

            {/* Name */}
            <div className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold text-gray-800 dark:text-white mb-4 leading-tight text-center lg:text-left break-words max-w-full">
              <NameAnimation />
            </div>

            {/* Role */}
            <div className="text-lg sm:text-xl md:text-2xl text-blue-600 dark:text-blue-400 font-light mb-6 min-h-[2rem] sm:min-h-[2.5rem] text-center lg:text-left">
              <Typewriter />
            </div>

            {/* Introduction */}
            <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-xl text-sm sm:text-base leading-relaxed mx-auto lg:mx-0">
              Computer Science & Engineering graduate focused on building
              practical solutions with Python, SQL, Data Analytics,
              Machine Learning, Generative AI, and modern software
              technologies.
            </p>

            {/* ================= SOCIAL LINKS ================= */}
            <div className="flex items-center space-x-4 sm:space-x-6 justify-center lg:justify-start mb-8">

              {/* GitHub */}
              <div className="relative group">
                <a
                  href="https://github.com/mehulchavan11"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center text-white bg-gray-800 hover:bg-gray-900 dark:bg-gray-700 dark:hover:bg-gray-600 transition-all duration-300 p-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105"
                  aria-label="GitHub Profile"
                >
                  <SiGithub size={18} />
                </a>

                <div className="invisible group-hover:visible absolute left-1/2 -translate-x-1/2 bottom-full mb-2 px-2 py-1 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs rounded whitespace-nowrap z-50 opacity-0 group-hover:opacity-100 transition-all duration-200">
                  GitHub
                </div>
              </div>

              {/* LinkedIn */}
              <div className="relative group">
                <a
                  href="https://www.linkedin.com/in/mehul-chavan-73a736293"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400 transition-all duration-300 p-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105"
                  aria-label="LinkedIn Profile"
                >
                  <SiLinkedin size={18} />
                </a>

                <div className="invisible group-hover:visible absolute left-1/2 -translate-x-1/2 bottom-full mb-2 px-2 py-1 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs rounded whitespace-nowrap z-50 opacity-0 group-hover:opacity-100 transition-all duration-200">
                  LinkedIn
                </div>
              </div>

              {/* Email */}
              <div className="relative group">
                <a
                  href="mailto:mehulchavan1111@gmail.com"
                  className="flex items-center justify-center text-white bg-red-500 hover:bg-red-600 dark:bg-red-400 dark:hover:bg-red-300 transition-all duration-300 p-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105"
                  aria-label="Send Email"
                >
                  <SiGmail size={18} />
                </a>

                <div className="invisible group-hover:visible absolute left-1/2 -translate-x-1/2 bottom-full mb-2 px-2 py-1 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs rounded whitespace-nowrap z-50 opacity-0 group-hover:opacity-100 transition-all duration-200">
                  Email
                </div>
              </div>

              {/* Resume */}
              <div className="relative group">
                <button
                  onClick={handleResumeDownload}
                  disabled={isDownloading}
                  className="flex items-center justify-center text-white bg-green-500 hover:bg-green-600 dark:bg-green-400 dark:hover:bg-green-300 transition-all duration-300 p-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
                  aria-label="Download Resume"
                >
                  {isDownloading ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <Download size={18} />
                  )}
                </button>

                {showToast && (
                  <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 px-3 py-1.5 bg-green-600 dark:bg-green-500 text-white text-xs font-medium rounded whitespace-nowrap z-[60] shadow-lg">
                    Resume Downloaded!
                  </div>
                )}

                {!showToast && (
                  <div className="invisible group-hover:visible absolute left-1/2 -translate-x-1/2 bottom-full mb-2 px-2 py-1 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs rounded whitespace-nowrap z-50 opacity-0 group-hover:opacity-100 transition-all duration-200">
                    {isDownloading ? "Downloading..." : "Download Resume"}
                  </div>
                )}
              </div>
            </div>

            {/* Small professional highlights */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 max-w-xl">
              <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300 border border-blue-100 dark:border-blue-900">
                Python
              </span>

              <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300 border border-purple-100 dark:border-purple-900">
                SQL
              </span>

              <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-cyan-50 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-300 border border-cyan-100 dark:border-cyan-900">
                Data Analytics
              </span>

              <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-green-50 text-green-700 dark:bg-green-950/40 dark:text-green-300 border border-green-100 dark:border-green-900">
                Generative AI
              </span>
            </div>
          </div>

          {/* ================= RIGHT VISUAL ================= */}
          <div className="w-full lg:w-1/2 flex justify-center order-1 lg:order-2">

            <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">

              {/* Outer glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-cyan-500/20 blur-2xl" />

              {/* Main circular panel */}
              <div className="absolute inset-4 rounded-full border border-blue-200 dark:border-blue-900/60 bg-white/70 dark:bg-gray-900/70 backdrop-blur-md shadow-2xl flex items-center justify-center overflow-hidden">

                {/* Decorative rings */}
                <div className="absolute inset-8 rounded-full border border-blue-400/20 dark:border-blue-400/20 pointer-events-none" />
                <div className="absolute inset-16 rounded-full border border-purple-400/20 dark:border-purple-400/20 pointer-events-none" />

                {/* ================= YOUR PHOTO ================= */}
                <div className="relative z-10 w-[68%] h-[68%] rounded-full overflow-hidden border-4 border-white/80 dark:border-gray-700/80 shadow-2xl bg-black">

                  <img
                    src="/img/me.png"
                    alt="Mehul Chavan"
                    className="w-full h-full object-cover object-center"
                    loading="eager"
                    fetchPriority="high"
                  />

                  {/* Subtle image overlay */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Orbit elements */}
                <div className="absolute top-10 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-blue-500 shadow-lg shadow-blue-500/50 z-20" />

                <div className="absolute bottom-12 right-12 w-3 h-3 rounded-full bg-purple-500 shadow-lg shadow-purple-500/50 z-20" />

                <div className="absolute bottom-12 left-12 w-3 h-3 rounded-full bg-cyan-500 shadow-lg shadow-cyan-500/50 z-20" />
              </div>

              {/* Floating technology cards */}
              <div className="absolute -top-2 right-2 sm:right-0 px-3 py-2 rounded-xl bg-white/90 dark:bg-gray-900/90 border border-gray-200 dark:border-gray-700 shadow-lg backdrop-blur-sm">
                <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                  Generative AI
                </span>
              </div>

              <div className="absolute bottom-4 -left-2 sm:left-0 px-3 py-2 rounded-xl bg-white/90 dark:bg-gray-900/90 border border-gray-200 dark:border-gray-700 shadow-lg backdrop-blur-sm">
                <span className="text-xs font-semibold text-purple-600 dark:text-purple-400">
                  Data Analytics
                </span>
              </div>

              <div className="absolute top-1/2 -right-6 sm:-right-8 px-3 py-2 rounded-xl bg-white/90 dark:bg-gray-900/90 border border-gray-200 dark:border-gray-700 shadow-lg backdrop-blur-sm">
                <span className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                  Python + SQL
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-10 lg:absolute lg:bottom-10 lg:left-1/2 lg:-translate-x-1/2 flex flex-col items-center z-20 pb-4 lg:pb-0">
          <span className="text-gray-600 dark:text-gray-300 text-sm mb-2 font-medium">
            Scroll Down
          </span>

          <ChevronDown className="text-blue-500 dark:text-blue-400 animate-bounce w-6 h-6 drop-shadow-lg" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;