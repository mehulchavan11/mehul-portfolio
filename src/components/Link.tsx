import type { ReactNode, MouseEvent } from "react";

interface LinkProps {
  href: string;
  icon: ReactNode;
  label: string;
  download?: boolean;
  target?: string;
  onClick?: () => void;
  isActive?: boolean;
  className?: string;
}

export function Link({
  href,
  icon,
  label,
  download = false,
  target,
  onClick,
  isActive = false,
  className = "",
}: LinkProps) {
  const isInternalLink = href.startsWith("#");
  const isJustifyStart = className.includes("justify-start");

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (isInternalLink) {
      event.preventDefault();

      const element = document.querySelector(href);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }

    onClick?.();
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      {...(download ? { download: true } : {})}
      {...(target ? { target } : {})}
      className={`p-2 rounded-xl transition-all duration-200 group relative flex items-center hover:scale-105 ${
        isJustifyStart ? "justify-start" : "justify-center"
      } ${
        isActive
          ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25"
          : "hover:bg-white/10 dark:hover:bg-gray-700/50"
      } ${className}`}
      aria-label={label}
    >
      <div
        className={`flex items-center justify-center transition-all duration-200 ${
          isActive ? "drop-shadow-md" : ""
        } ${isJustifyStart ? "mr-3" : ""}`}
      >
        {icon}
      </div>

      <span
        className={`${
          isJustifyStart ? "block" : "md:hidden"
        } text-sm font-medium transition-all duration-300 ${
          isJustifyStart ? "" : "ml-3"
        } ${
          isActive
            ? "text-white font-semibold"
            : "text-gray-700 dark:text-gray-200"
        }`}
      >
        {label}
      </span>
    </a>
  );
}