import React, { useRef, useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  X,
  Download,
  ExternalLink,
} from "lucide-react";
import { certifications } from "../data/PortfolioData";
import { AnimatePresence, motion } from "framer-motion";
import "./Certifications.css";

const Certifications: React.FC = () => {
  const sliderRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  const [selectedCert, setSelectedCert] = useState<
    (typeof certifications)[0] | null
  >(null);

  const [imageLoading, setImageLoading] = useState(false);

  // --------------------------------------------------
  // Slider
  // --------------------------------------------------

  const scroll = (direction: "left" | "right") => {
    if (!sliderRef.current || certifications.length === 0) return;

    const slider = sliderRef.current;

    const card = slider.querySelector<HTMLElement>(
      "[data-certification-card]"
    );

    if (!card) return;

    const scrollAmount = card.offsetWidth;

    slider.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    if (!sliderRef.current || certifications.length === 0) return;

    const slider = sliderRef.current;

    const card = slider.querySelector<HTMLElement>(
      "[data-certification-card]"
    );

    if (!card) return;

    const cardWidth = card.offsetWidth;

    if (cardWidth <= 0) return;

    const index = Math.round(slider.scrollLeft / cardWidth);

    setActiveIndex(
      Math.max(0, Math.min(index, certifications.length - 1))
    );
  };

  const goToCertification = (index: number) => {
    if (!sliderRef.current) return;

    const card = sliderRef.current.querySelector<HTMLElement>(
      `[data-certification-index="${index}"]`
    );

    if (!card) return;

    card.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    });

    setActiveIndex(index);
  };

  // --------------------------------------------------
  // Modal / Keyboard
  // --------------------------------------------------

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCert(null);
      }
    };

    if (selectedCert) {
      document.addEventListener("keydown", handleKeyPress);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyPress);
      document.body.style.overflow = "unset";
    };
  }, [selectedCert]);

  // --------------------------------------------------
  // Download
  // --------------------------------------------------

  const handleDownload = () => {
    if (!selectedCert) return;

    /*
      If a local certificate image exists, download that image.

      Later, when we upload the real certificate images,
      cert.image will point to something like:

      /img/rag.png
      /img/ml-production.png
      etc.
    */

    if (selectedCert.image) {
      const link = document.createElement("a");

      link.href = selectedCert.image;
      link.download = `${selectedCert.name} - ${selectedCert.issuer}.png`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      return;
    }

    // If no image exists, use the verification page if available.
    if (selectedCert.url) {
      window.open(selectedCert.url, "_blank", "noopener,noreferrer");
    }
  };

  // --------------------------------------------------
  // Render
  // --------------------------------------------------

  return (
    <section
      id="certifications"
      className="py-20 overflow-hidden relative"
    >
      <div className="container mx-auto px-4">

        {/* ==================================================
            SECTION HEADER
        ================================================== */}

        <div className="text-center mb-12 relative">

          <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
            <div className="w-32 h-32 bg-blue-100 dark:bg-blue-900/20 rounded-full blur-3xl opacity-30" />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4 relative inline-block group">

            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent btn-shine relative">
              Certifications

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
            Professional Achievements
          </p>
        </div>

        {/* ==================================================
            CERTIFICATION SLIDER
        ================================================== */}

        <div className="relative max-w-7xl mx-auto">

          {/* Navigation arrows */}

          <div className="flex justify-between absolute w-full top-1/2 transform -translate-y-1/2 z-10 px-2 pointer-events-none">

            <button
              type="button"
              onClick={() => scroll("left")}
              className="pointer-events-auto bg-white dark:bg-gray-800 p-2 rounded-full shadow-md text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-white hover:bg-blue-50 dark:hover:bg-gray-700 transition"
              aria-label="Scroll certifications left"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              type="button"
              onClick={() => scroll("right")}
              className="pointer-events-auto bg-white dark:bg-gray-800 p-2 rounded-full shadow-md text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-white hover:bg-blue-50 dark:hover:bg-gray-700 transition"
              aria-label="Scroll certifications right"
            >
              <ChevronRight size={24} />
            </button>

          </div>

          {/* Slider */}

          <div
            ref={sliderRef}
            className="flex overflow-x-auto scroll-smooth snap-x snap-mandatory hide-scrollbar"
            onScroll={handleScroll}
          >
            {certifications.map((cert, index) => (
              <div
                key={`${cert.name}-${index}`}
                data-certification-card
                data-certification-index={index}
                className="min-w-[280px] sm:min-w-[320px] md:min-w-[350px] p-4 snap-start"
              >
                <div className="bg-white dark:bg-gray-900 certification-card rounded-xl shadow-md dark:shadow-lg transition hover:shadow-lg hover:-translate-y-1 hover:scale-105 h-full flex flex-col">

                  {/* ==================================================
                      CERTIFICATE IMAGE
                  ================================================== */}

                  <div className="h-40 overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center">

                    {cert.image ? (
                      <img
                        src={cert.image}
                        alt={`${cert.name} certificate`}
                        className="w-full h-full object-cover rounded-lg"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className="text-center px-4">
                        <div className="text-sm font-medium text-gray-500 dark:text-gray-400">
                          Certificate image
                        </div>

                        <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                          Image will be added later
                        </div>
                      </div>
                    )}

                  </div>

                  {/* ==================================================
                      CERTIFICATE INFO
                  ================================================== */}

                  <div className="p-5 flex-grow flex flex-col">

                    <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-1">
                      {cert.name}
                    </h3>

                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
                      {cert.issuer} • {cert.date}
                    </p>

                    <div className="mt-auto flex flex-wrap gap-3">

                      {/* View */}

                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-white text-sm font-medium transition-colors"
                      >
                        View Certificate
                        <Eye size={14} className="ml-2" />
                      </button>

                      {/* Verification */}

                      {cert.url && (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-white text-sm font-medium transition-colors"
                        >
                          Verify
                          <ExternalLink size={14} className="ml-2" />
                        </a>
                      )}

                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>

          {/* ==================================================
              DOTS
          ================================================== */}

          <div className="flex justify-center mt-6 space-x-2">

            {certifications.map((cert, index) => (
              <button
                key={`${cert.name}-dot-${index}`}
                type="button"
                className={`w-2.5 h-2.5 rounded-full transition duration-300 ${
                  index === activeIndex
                    ? "bg-blue-600 dark:bg-blue-400"
                    : "bg-blue-200 dark:bg-blue-700 hover:bg-blue-400"
                }`}
                aria-label={`Go to certification ${index + 1}: ${cert.name}`}
                onClick={() => goToCertification(index)}
              />
            ))}

          </div>
        </div>
      </div>

      {/* ==================================================
          CERTIFICATE MODAL
      ================================================== */}

      <AnimatePresence>
        {selectedCert && (
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4 certification-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
          >

            <motion.div
              className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200/20 dark:border-gray-700/30 overflow-hidden max-w-4xl w-full max-h-[90vh] mx-4 relative certification-modal-content"
              initial={{
                scale: 0.85,
                y: 40,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                y: 0,
                opacity: 1,
              }}
              exit={{
                scale: 0.85,
                y: 40,
                opacity: 0,
              }}
              transition={{
                type: "spring",
                damping: 25,
                stiffness: 300,
              }}
              onClick={(event) => event.stopPropagation()}
            >

              {/* ==================================================
                  MODAL HEADER
              ================================================== */}

              <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 p-4 text-white">

                <div className="absolute inset-0 bg-black/10" />

                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm p-2 rounded-full transition-all duration-200 hover:scale-110 z-50"
                  aria-label="Close certificate"
                >
                  <X size={20} />
                </button>

                <div className="relative z-10 pr-12">

                  <h3 className="text-lg md:text-xl font-bold mb-2">
                    {selectedCert.name}
                  </h3>

                  <div className="flex flex-wrap items-center gap-4 text-white/90">

                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-white/60 rounded-full" />
                      <span className="font-medium">
                        {selectedCert.issuer}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-white/60 rounded-full" />
                      <span>{selectedCert.date}</span>
                    </div>

                  </div>
                </div>
              </div>

              {/* ==================================================
                  MODAL CONTENT
              ================================================== */}

              <div className="p-6 max-h-[calc(90vh-180px)] overflow-y-auto modal-scroll">

                <div className="flex flex-col md:grid md:grid-cols-3 gap-4">

                  {/* Certificate */}

                  <div className="w-full md:col-span-2 relative certificate-image-container">

                    <div className="relative bg-white dark:bg-gray-800 p-2 rounded-xl min-h-[250px] flex items-center justify-center">

                      {imageLoading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg z-10">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
                        </div>
                      )}

                      {selectedCert.image ? (
                        <img
                          src={selectedCert.image}
                          alt={`${selectedCert.name} certificate`}
                          className="w-full h-auto max-h-[60vh] object-contain rounded-lg shadow-lg"
                          loading="eager"
                          decoding="async"
                          onLoad={() => setImageLoading(false)}
                          onLoadStart={() => setImageLoading(true)}
                          onError={() => setImageLoading(false)}
                        />
                      ) : (
                        <div className="text-center py-16 px-6">

                          <div className="text-lg font-semibold text-gray-600 dark:text-gray-300">
                            Certificate image not uploaded yet
                          </div>

                          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                            The actual certificate image will be added during
                            the final portfolio asset upload.
                          </p>

                        </div>
                      )}

                    </div>
                  </div>

                  {/* ==================================================
                      DETAILS
                  ================================================== */}

                  <div className="w-full md:col-span-1 grid grid-cols-2 md:grid-cols-1 gap-2 md:space-y-3">

                    <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg border border-blue-200 dark:border-blue-700/30">

                      <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2 text-sm">
                        Details
                      </h4>

                      <div className="space-y-2 text-xs">

                        <div className="flex flex-col">
                          <span className="text-gray-600 dark:text-gray-400">
                            Issuer
                          </span>

                          <span className="font-medium text-gray-900 dark:text-gray-100">
                            {selectedCert.issuer}
                          </span>
                        </div>

                        <div className="flex flex-col">
                          <span className="text-gray-600 dark:text-gray-400">
                            Date
                          </span>

                          <span className="font-medium text-gray-900 dark:text-gray-100">
                            {selectedCert.date}
                          </span>
                        </div>

                      </div>
                    </div>

                    {/* Status */}

                    <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg border border-green-200 dark:border-green-700/30">

                      <h4 className="font-semibold text-green-900 dark:text-green-300 mb-2 text-sm">
                        Status
                      </h4>

                      <div className="flex items-center gap-2">

                        <div className="w-2 h-2 bg-green-500 rounded-full" />

                        <span className="text-xs font-medium text-green-700 dark:text-green-400">
                          Completed
                        </span>

                      </div>

                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                        Certification completed successfully.
                      </p>

                    </div>

                    {/* Verification */}

                    {selectedCert.url && (
                      <div className="col-span-2 md:col-span-1 bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg border border-purple-200 dark:border-purple-700/30">

                        <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-2 text-sm">
                          Verification
                        </h4>

                        <a
                          href={selectedCert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-medium text-purple-700 dark:text-purple-400 hover:text-purple-900 dark:hover:text-purple-300 transition-colors"
                        >
                          Open Verification Page
                          <ExternalLink size={13} />
                        </a>

                      </div>
                    )}

                  </div>
                </div>
              </div>

              {/* ==================================================
                  MODAL FOOTER
              ================================================== */}

              <div className="bg-gray-50 dark:bg-gray-800/50 p-4 border-t border-gray-200 dark:border-gray-700">

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">

                    <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />

                    <span>Professional Certification</span>

                  </div>

                  <div className="flex flex-wrap gap-3">

                    {/* Download / Open */}

                    <motion.button
                      type="button"
                      className="px-4 py-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white rounded-lg text-sm font-medium transition-all duration-200 shadow-lg hover:shadow-xl flex items-center gap-2"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleDownload}
                    >
                      <Download size={16} />

                      {selectedCert.image
                        ? "Download"
                        : "Open Certificate"}
                    </motion.button>

                    {/* Verify */}

                    {selectedCert.url && (
                      <motion.a
                        href={selectedCert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ExternalLink size={16} />
                        Verify
                      </motion.a>
                    )}

                    {/* Close */}

                    <motion.button
                      type="button"
                      className="px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium transition-all duration-200"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedCert(null)}
                    >
                      Close
                    </motion.button>

                  </div>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;