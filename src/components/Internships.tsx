import React, { useEffect, useState } from "react";
import {
  Download,
  Eye,
  ExternalLink,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { internships } from "../data/PortfolioData";

const Internships: React.FC = () => {
  const [selectedInternship, setSelectedInternship] = useState<
    (typeof internships)[number] | null
  >(null);

  const [imageLoading, setImageLoading] = useState(false);

  // --------------------------------------------------
  // Close modal with Escape
  // --------------------------------------------------

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedInternship(null);
      }
    };

    if (selectedInternship) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedInternship]);

  // --------------------------------------------------
  // Open internship certificate
  // --------------------------------------------------

  const handleCertificateOpen = () => {
    if (!selectedInternship) return;

    if (selectedInternship.url) {
      window.open(
        selectedInternship.url,
        "_blank",
        "noopener,noreferrer"
      );
    }
  };

  // --------------------------------------------------
  // Download internship certificate
  // --------------------------------------------------

  const handleDownload = () => {
    if (!selectedInternship?.url) return;

    const link = document.createElement("a");

    link.href = selectedInternship.url;
    link.download = `${selectedInternship.certificateName}.pdf`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // --------------------------------------------------
  // Empty state
  // --------------------------------------------------

  if (internships.length === 0) {
    return (
      <section
        id="internships"
        className="py-20 overflow-hidden relative"
      >
        <div className="container mx-auto px-4">

          <div className="text-center mb-12 relative">

            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                Internships
              </span>
            </h2>

            <p className="text-gray-500 dark:text-gray-400 text-sm font-light tracking-wider uppercase">
              Professional Experience
            </p>

          </div>

          <div className="max-w-2xl mx-auto text-center">
            <p className="text-gray-500 dark:text-gray-400">
              No internship experience available.
            </p>
          </div>

        </div>
      </section>
    );
  }

  const internship = internships[0];

  return (
    <>
      {/* ==================================================
          INTERNSHIPS SECTION
      ================================================== */}

      <section
        id="internships"
        className="py-20 overflow-hidden relative"
      >
        {/* Background decoration */}

        <div className="absolute inset-0 pointer-events-none">

          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 dark:bg-blue-900/10 rounded-full blur-3xl opacity-30" />

          <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-100 dark:bg-purple-900/10 rounded-full blur-3xl opacity-20" />

        </div>

        <div className="container mx-auto px-4 relative z-10">

          {/* ==================================================
              SECTION HEADER
          ================================================== */}

          <div className="text-center mb-12 relative">

            <div className="absolute inset-0 flex justify-center items-center pointer-events-none">

              <div className="w-32 h-32 bg-blue-100 dark:bg-blue-900/20 rounded-full blur-3xl opacity-30" />

            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4 relative inline-block group">

              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent btn-shine relative">

                Internships

                <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent opacity-0 group-hover:opacity-50 transition-opacity duration-300 blur-sm" />

              </span>

              {/* Underline */}

              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">

                <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />

                <div className="w-8 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 mt-0.5 mx-auto opacity-60" />

              </div>

              {/* Accent dots */}

              <div className="hidden md:block absolute left-0 top-1/2 transform -translate-x-6 -translate-y-1/2">

                <div className="w-2 h-2 bg-blue-500 rounded-full opacity-60" />

              </div>

              <div className="hidden md:block absolute right-0 top-1/2 transform translate-x-6 -translate-y-1/2">

                <div className="w-2 h-2 bg-purple-500 rounded-full opacity-60" />

              </div>

            </h2>

            <p className="text-gray-500 dark:text-gray-400 text-sm font-light tracking-wider uppercase opacity-70">
              Professional Experience
            </p>

          </div>

          {/* ==================================================
              INTERNSHIP CARD
          ================================================== */}

          <div className="max-w-4xl mx-auto">

            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.6,
              }}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 overflow-hidden transition-all duration-300 hover:shadow-2xl"
            >

              <div className="grid grid-cols-1 md:grid-cols-2">

                {/* ==================================================
                    CERTIFICATE PREVIEW
                ================================================== */}

                <div className="relative min-h-[280px] bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden">

                  {internship.certificate ? (

                    <img
                      src={`/${internship.certificate}`}
                      alt={`${internship.certificateName} - ${internship.company}`}
                      className="w-full h-full min-h-[280px] object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                      decoding="async"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />

                  ) : (

                    <div className="text-center px-6">

                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">

                        <Eye className="w-7 h-7 text-blue-600 dark:text-blue-400" />

                      </div>

                      <p className="font-semibold text-gray-600 dark:text-gray-300">
                        Internship Certificate
                      </p>

                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Certificate image will be added later.
                      </p>

                    </div>

                  )}

                  {/* Image overlay */}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                </div>

                {/* ==================================================
                    INTERNSHIP INFORMATION
                ================================================== */}

                <div className="p-6 md:p-8 flex flex-col justify-center">

                  {/* Badge */}

                  <div className="mb-4">

                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">

                      Internship Experience

                    </span>

                  </div>

                  {/* Title */}

                  <h3 className="text-2xl md:text-3xl font-bold text-blue-900 dark:text-blue-100 mb-2">

                    {internship.title}

                  </h3>

                  {/* Company */}

                  <p className="text-lg font-semibold text-purple-600 dark:text-purple-400 mb-3">

                    {internship.company}

                  </p>

                  {/* Duration */}

                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">

                    {internship.startDate} – {internship.endDate}

                  </p>

                  {/* Details */}

                  <div className="space-y-3 mb-6">

                    <div className="flex items-start gap-3">

                      <div className="w-2 h-2 mt-2 rounded-full bg-blue-500 shrink-0" />

                      <div>

                        <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                          Organization
                        </p>

                        <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                          {internship.company}
                        </p>

                      </div>

                    </div>

                    <div className="flex items-start gap-3">

                      <div className="w-2 h-2 mt-2 rounded-full bg-purple-500 shrink-0" />

                      <div>

                        <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                          Duration
                        </p>

                        <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                          {internship.startDate} – {internship.endDate}
                        </p>

                      </div>

                    </div>

                    <div className="flex items-start gap-3">

                      <div className="w-2 h-2 mt-2 rounded-full bg-green-500 shrink-0" />

                      <div>

                        <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                          Status
                        </p>

                        <div className="flex items-center gap-2">

                          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />

                          <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                            Completed
                          </p>

                        </div>

                      </div>

                    </div>

                  </div>

                  {/* Buttons */}

                  <div className="flex flex-wrap gap-3">

                    <button
                      type="button"
                      onClick={() => {
                        setImageLoading(false);
                        setSelectedInternship(internship);
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-all duration-200 hover:scale-105 shadow-md hover:shadow-lg"
                    >

                      <Eye size={16} />

                      View Certificate

                    </button>

                    {internship.url && (

                      <a
                        href={`/${internship.url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg text-sm font-medium transition-all duration-200 hover:scale-105"
                      >

                        <ExternalLink size={16} />

                        Open Certificate

                      </a>

                    )}

                  </div>

                </div>

              </div>

            </motion.div>

          </div>

        </div>
      </section>

      {/* ==================================================
          CERTIFICATE MODAL
      ================================================== */}

      <AnimatePresence>

        {selectedInternship && (

          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedInternship(null)}
          >

            <motion.div
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden max-w-5xl w-full max-h-[90vh] h-auto relative flex flex-col"
              initial={{
                opacity: 0,
                scale: 0.9,
                y: 30,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.9,
                y: 30,
              }}
              transition={{
                duration: 0.3,
              }}
              onClick={(event) => event.stopPropagation()}
            >

              {/* ==================================================
                  MODAL HEADER
              ================================================== */}

              <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 p-5 text-white">

                <div className="absolute inset-0 bg-black/10 pointer-events-none" />

                <button
                  type="button"
                  onClick={() => setSelectedInternship(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all duration-200 hover:scale-110 z-10"
                  aria-label="Close internship certificate"
                >

                  <X size={20} />

                </button>

                <div className="relative z-10 pr-12">

                  <h3 className="text-xl md:text-2xl font-bold mb-2">

                    {selectedInternship.title}

                  </h3>

                  <p className="text-white/90 font-medium">

                    {selectedInternship.company}

                  </p>

                  <p className="text-white/75 text-sm mt-1">

                    {selectedInternship.startDate} –{" "}
                    {selectedInternship.endDate}

                  </p>

                </div>

              </div>

              {/* ==================================================
                  MODAL BODY
              ================================================== */}

              <div className="p-5 md:p-6 max-h-[calc(90vh-170px)] overflow-y-auto">

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                  {/* Certificate */}

                  <div className="lg:col-span-2">

                    <div className="relative bg-gray-100 dark:bg-gray-800 rounded-xl p-3 min-h-[300px] flex items-center justify-center">

                      {imageLoading && (

                        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-xl z-10">

                          <div className="w-8 h-8 rounded-full border-4 border-blue-200 border-t-blue-600 animate-spin" />

                        </div>

                      )}

                      {selectedInternship.certificate ? (

                        <img
                          src={`/${selectedInternship.certificate}`}
                          alt={selectedInternship.certificateName}
                          className="w-full max-h-[60vh] object-contain rounded-lg shadow-md"
                          loading="eager"
                          decoding="async"
                          onLoad={() => setImageLoading(false)}
                          onLoadStart={() => setImageLoading(true)}
                          onError={(event) => {
                            setImageLoading(false);
                            event.currentTarget.style.display = "none";
                          }}
                        />

                      ) : (

                        <div className="text-center px-6 py-12">

                          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">

                            <Eye className="w-7 h-7 text-blue-600 dark:text-blue-400" />

                          </div>

                          <p className="font-semibold text-gray-700 dark:text-gray-300">

                            Certificate image not uploaded yet

                          </p>

                          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">

                            The actual certificate image will be added during
                            the final portfolio asset stage.

                          </p>

                        </div>

                      )}

                    </div>

                  </div>

                  {/* Details */}

                  <div className="space-y-4">

                    <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800/40 p-4">

                      <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-3">

                        Internship Details

                      </h4>

                      <div className="space-y-3 text-sm">

                        <div>

                          <p className="text-gray-500 dark:text-gray-400 text-xs">
                            Position
                          </p>

                          <p className="font-medium text-gray-800 dark:text-gray-200 mt-1">
                            {selectedInternship.title}
                          </p>

                        </div>

                        <div>

                          <p className="text-gray-500 dark:text-gray-400 text-xs">
                            Organization
                          </p>

                          <p className="font-medium text-gray-800 dark:text-gray-200 mt-1">
                            {selectedInternship.company}
                          </p>

                        </div>

                        <div>

                          <p className="text-gray-500 dark:text-gray-400 text-xs">
                            Duration
                          </p>

                          <p className="font-medium text-gray-800 dark:text-gray-200 mt-1">
                            {selectedInternship.startDate} –{" "}
                            {selectedInternship.endDate}
                          </p>

                        </div>

                      </div>

                    </div>

                    <div className="bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-800/40 p-4">

                      <h4 className="font-semibold text-green-900 dark:text-green-300 mb-3">
                        Status
                      </h4>

                      <div className="flex items-center gap-2">

                        <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />

                        <span className="text-sm font-medium text-green-700 dark:text-green-400">
                          Completed
                        </span>

                      </div>

                    </div>

                    <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl border border-purple-200 dark:border-purple-800/40 p-4">

                      <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">
                        Certificate
                      </h4>

                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {selectedInternship.certificateName}
                      </p>

                    </div>

                  </div>

                </div>

              </div>

              {/* ==================================================
                  MODAL FOOTER
              ================================================== */}

              <div className="bg-gray-50 dark:bg-gray-800/70 border-t border-gray-200 dark:border-gray-700 p-4">

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3">

                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    Professional Internship Experience
                  </div>

                  <div className="flex flex-wrap gap-3">

                    {selectedInternship.url && (

                      <>
                        <button
                          type="button"
                          onClick={handleDownload}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white rounded-lg text-sm font-medium transition-all duration-200 hover:scale-105 shadow-md"
                        >

                          <Download size={16} />

                          Download Certificate

                        </button>

                        <button
                          type="button"
                          onClick={handleCertificateOpen}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-all duration-200 hover:scale-105"
                        >

                          <ExternalLink size={16} />

                          Open Certificate

                        </button>
                      </>

                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedInternship(null)}
                      className="px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-lg text-sm font-medium transition-all duration-200"
                    >

                      Close

                    </button>

                  </div>

                </div>

              </div>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>
    </>
  );
};

export default Internships;