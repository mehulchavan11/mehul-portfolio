import { ArrowUp, Linkedin, Github, Mail } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="py-8 px-4 border-t dark:border-gray-700">
      <div className="container mx-auto max-w-6xl">

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          {/* Social Media Links */}

          <div className="flex space-x-4 order-2 md:order-1">

            {/* LinkedIn */}

            <a
              href="https://www.linkedin.com/in/mehul-chavan-73a736293"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-6 h-6" />
            </a>

            {/* GitHub */}

            <a
              href="https://github.com/mehulchavan11"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-6 h-6" />
            </a>

            {/* Email */}

            <a
              href="mailto:mehulchavan1111@gmail.com"
              className="text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-6 h-6" />
            </a>

          </div>

          {/* Copyright */}

          <p className="text-gray-600 dark:text-gray-300 text-center order-1 md:order-2 btn-shine">
            © {new Date().getFullYear()} Mehul Bharat Chavan. All rights
            reserved.
          </p>

          {/* Scroll to Top */}

          <button
            type="button"
            onClick={scrollToTop}
            className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors order-3"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>

        </div>
      </div>
    </footer>
  );
}