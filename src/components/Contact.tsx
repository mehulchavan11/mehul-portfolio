"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import {
  Mail,
  CheckCircle,
  XCircle,
  RefreshCw,
  Linkedin,
  Github,
  ArrowUpRight,
  Send,
} from "lucide-react";

/*
 * ============================
 * EMAILJS CONFIGURATION
 * ============================
 */

const EMAILJS_SERVICE_ID = "service_9s1i6rc";
const EMAILJS_TEMPLATE_ID = "template_qgx7oye";
const EMAILJS_PUBLIC_KEY = "vTde1mGmYrbrUniDC";

/*
 * ============================
 * CONTACT DETAILS
 * ============================
 */

const CONTACT_EMAIL = "mehulchavan1111@gmail.com";

const LINKEDIN_URL =
  "https://www.linkedin.com/in/mehul-chavan-73a736293";

const GITHUB_URL =
  "https://github.com/mehulchavan11";

/*
 * ============================
 * FORM DATA TYPE
 * ============================
 */

type FormData = {
  name: string;
  email: string;
  message: string;
};

/*
 * ============================
 * EMAILJS ERROR TYPE
 * ============================
 */

type EmailJSError = {
  status?: number;
  text?: string;
  message?: string;
};

export function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  /*
   * ============================
   * HANDLE INPUT CHANGES
   * ============================
   */

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (isSubmitted) {
      return;
    }

    const { id, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [id]: value,
    }));

    /*
     * Remove old error as soon as
     * the user starts correcting the form.
     */
    if (submitError) {
      setSubmitError(null);
    }
  };

  /*
   * ============================
   * VALIDATE FORM
   * ============================
   */

  const validateForm = (): string | null => {
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name) {
      return "Please enter your name.";
    }

    if (name.length < 2) {
      return "Please enter a valid name.";
    }

    if (!email) {
      return "Please enter your email address.";
    }

    /*
     * Basic email validation.
     */
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return "Please enter a valid email address.";
    }

    if (!message) {
      return "Please enter your message.";
    }

    if (message.length < 10) {
      return "Please enter a little more detail in your message.";
    }

    return null;
  };

  /*
   * ============================
   * RESET FORM
   * ============================
   */

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      message: "",
    });

    setIsSubmitted(false);
    setSubmitError(null);
    setIsSubmitting(false);
  };

  /*
   * ============================
   * SUBMIT CONTACT FORM
   * ============================
   *
   * Sends the message directly through
   * EmailJS without requiring a backend.
   */

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    /*
     * Prevent duplicate submissions.
     */
    if (isSubmitting || isSubmitted) {
      return;
    }

    setSubmitError(null);

    /*
     * Validate before contacting EmailJS.
     */
    const validationError = validateForm();

    if (validationError) {
      setSubmitError(validationError);
      return;
    }

    setIsSubmitting(true);

    try {
      /*
       * Trim values before sending them.
       */
      const name = formData.name.trim();
      const email = formData.email.trim();
      const message = formData.message.trim();

      /*
       * These variable names MUST match
       * the variables configured in your
       * EmailJS template.
       *
       * Your template uses:
       *
       * {{title}}
       * {{name}}
       * {{email}}
       * {{message}}
       * {{time}}
       */
      const templateParams = {
        title: `Portfolio Contact from ${name}`,
        name,
        email,
        message,
        time: new Date().toLocaleString("en-IN", {
          dateStyle: "medium",
          timeStyle: "short",
        }),
      };

      console.log("Sending contact form through EmailJS...");

      /*
       * Send email using EmailJS.
       */
      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );

      /*
       * EmailJS normally returns status 200
       * when the request succeeds.
       */
      if (response.status !== 200) {
        throw new Error(
          `EmailJS returned unexpected status ${response.status}.`
        );
      }

      console.log("EmailJS submission successful:", response);

      /*
       * Show success screen.
       */
      setIsSubmitted(true);
      setSubmitError(null);
    } catch (error: unknown) {
      console.error("EmailJS submission failed:", error);

      /*
       * Extract detailed EmailJS error information.
       */
      let errorMessage =
        "Something went wrong while sending your message.";

      if (typeof error === "object" && error !== null) {
        const emailJSError = error as EmailJSError;

        if (emailJSError.text) {
          errorMessage = emailJSError.text;
        } else if (emailJSError.message) {
          errorMessage = emailJSError.message;
        }

        /*
         * Keep detailed information in the browser console
         * so EmailJS problems can be diagnosed easily.
         */
        console.error("EmailJS error details:", {
          status: emailJSError.status,
          text: emailJSError.text,
          message: emailJSError.message,
        });
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }

      setSubmitError(
        `Unable to send your message right now. ${errorMessage}`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  /*
   * ============================
   * REUSABLE ARROW ICON
   * ============================
   */

  const ArrowIcon = () => (
    <ArrowUpRight
      className="w-4 h-4 text-blue-600 dark:text-blue-400 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
    />
  );

  return (
    <section
      id="contact"
      className="py-20 px-4 overflow-hidden relative"
    >
      {/* ========================= */}
      {/* BACKGROUND DECORATION */}
      {/* ========================= */}

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 dark:bg-blue-900/10 rounded-full blur-3xl opacity-30" />

        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-100 dark:bg-purple-900/10 rounded-full blur-3xl opacity-20" />
      </div>

      <div className="container mx-auto relative z-10">

        {/* ========================= */}
        {/* SECTION HEADER */}
        {/* ========================= */}

        <div className="text-center mb-12 relative">

          <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
            <div className="w-32 h-32 bg-blue-100 dark:bg-blue-900/20 rounded-full blur-3xl opacity-30" />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4 relative inline-block group">

            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent btn-shine relative">
              Get in Touch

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
            Let's Connect
          </p>

        </div>

        {/* ========================= */}
        {/* MAIN CONTACT GRID */}
        {/* ========================= */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto items-stretch">

          {/* ========================= */}
          {/* LEFT COLUMN */}
          {/* ========================= */}

          <div className="space-y-4 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900/50 dark:to-gray-800/30 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300">

            <div className="mb-6">

              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                Let's Connect
              </h3>

              <p className="text-sm text-gray-600 dark:text-gray-400">
                Feel free to reach out through any of these channels.
              </p>

            </div>

            {/* ========================= */}
            {/* EMAIL */}
            {/* ========================= */}

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-center space-x-3 group cursor-pointer bg-white dark:bg-gray-800/50 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 rounded-xl p-4 transition-all duration-300 border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 shadow-sm hover:shadow-lg hover:shadow-blue-500/10 transform hover:-translate-y-0.5"
              aria-label="Send Email"
            >

              <div className="relative flex-shrink-0">

                <Mail className="w-6 h-6 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-all duration-300" />

                <div className="absolute inset-0 bg-blue-600 dark:bg-blue-400 rounded-full opacity-0 group-hover:opacity-20 blur-lg transition-all duration-300" />

              </div>

              <div className="flex-1 min-w-0">

                <h3 className="font-semibold text-base text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  Email
                </h3>

                <p className="text-sm text-gray-600 dark:text-gray-300 group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors truncate">
                  {CONTACT_EMAIL}
                </p>

              </div>

              <ArrowIcon />

            </a>

            {/* ========================= */}
            {/* LINKEDIN */}
            {/* ========================= */}

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 group cursor-pointer bg-white dark:bg-gray-800/50 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 rounded-xl p-4 transition-all duration-300 border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 shadow-sm hover:shadow-lg hover:shadow-blue-500/10 transform hover:-translate-y-0.5"
              aria-label="View LinkedIn Profile"
            >

              <div className="relative flex-shrink-0">

                <Linkedin className="w-6 h-6 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-all duration-300" />

                <div className="absolute inset-0 bg-blue-600 dark:bg-blue-400 rounded-full opacity-0 group-hover:opacity-20 blur-lg transition-all duration-300" />

              </div>

              <div className="flex-1 min-w-0">

                <h3 className="font-semibold text-base text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  LinkedIn
                </h3>

                <p className="text-sm text-gray-600 dark:text-gray-300 group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
                  Connect with me professionally
                </p>

              </div>

              <ArrowIcon />

            </a>

            {/* ========================= */}
            {/* GITHUB */}
            {/* ========================= */}

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 group cursor-pointer bg-white dark:bg-gray-800/50 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 rounded-xl p-4 transition-all duration-300 border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 shadow-sm hover:shadow-lg hover:shadow-blue-500/10 transform hover:-translate-y-0.5"
              aria-label="View GitHub Profile"
            >

              <div className="relative flex-shrink-0">

                <Github className="w-6 h-6 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-all duration-300" />

                <div className="absolute inset-0 bg-blue-600 dark:bg-blue-400 rounded-full opacity-0 group-hover:opacity-20 blur-lg transition-all duration-300" />

              </div>

              <div className="flex-1 min-w-0">

                <h3 className="font-semibold text-base text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  GitHub
                </h3>

                <p className="text-sm text-gray-600 dark:text-gray-300 group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
                  Explore my projects and code
                </p>

              </div>

              <ArrowIcon />

            </a>

            {/* ========================= */}
            {/* AVAILABILITY */}
            {/* ========================= */}

            <div className="flex items-center space-x-3 bg-white dark:bg-gray-800/50 rounded-xl p-4 border border-gray-200 dark:border-gray-700">

              <div className="relative flex-shrink-0">

                <div className="w-6 h-6 flex items-center justify-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                </div>

              </div>

              <div className="flex-1 min-w-0">

                <h3 className="font-semibold text-base text-gray-900 dark:text-white">
                  Availability
                </h3>

                <p className="text-sm text-green-600 dark:text-green-400">
                  Open to full-time opportunities
                </p>

              </div>

            </div>

          </div>

          {/* ========================= */}
          {/* RIGHT COLUMN - FORM */}
          {/* ========================= */}

          <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800/30 dark:to-gray-900/50 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300">

            <div className="mb-6">

              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                Send a Message
              </h3>

              <p className="text-sm text-gray-600 dark:text-gray-400">
                Have an opportunity or project in mind? Let's connect.
              </p>

            </div>

            {/* ========================= */}
            {/* SUCCESS STATE */}
            {/* ========================= */}

            {isSubmitted ? (

              <div
                className="bg-gradient-to-b from-green-50 to-white dark:from-green-900/20 dark:to-gray-800/50 rounded-xl p-8 border border-green-200 dark:border-green-700 shadow-lg"
                role="status"
                aria-live="polite"
              >

                <div className="text-center space-y-6">

                  <div className="flex justify-center">

                    <div className="relative">

                      <CheckCircle className="w-16 h-16 text-green-500 animate-bounce" />

                      <div className="absolute inset-0 w-16 h-16 bg-green-400 rounded-full opacity-20 animate-ping" />

                    </div>

                  </div>

                  <div className="space-y-3">

                    <h3 className="text-2xl font-bold text-green-700 dark:text-green-400">
                      Message Sent Successfully! ✨
                    </h3>

                    <p className="text-gray-700 dark:text-gray-300 text-lg">
                      Thank you for reaching out. Your message has been
                      delivered successfully.
                    </p>

                    <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 dark:text-gray-400">

                      <CheckCircle className="w-4 h-4 text-green-500" />

                      <span>
                        I'll get back to you as soon as possible.
                      </span>

                    </div>

                  </div>

                  <div className="pt-4">

                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                    >

                      <RefreshCw className="w-4 h-4" />

                      <span>Send Another Message</span>

                    </button>

                  </div>

                </div>

              </div>

            ) : (

              /* ========================= */
              /* FORM */
              /* ========================= */

              <form
                className="space-y-4"
                onSubmit={handleSubmit}
                noValidate
              >

                {/* ========================= */}
                {/* ERROR MESSAGE */}
                {/* ========================= */}

                {submitError && (

                  <div
                    className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-xl p-4"
                    role="alert"
                    aria-live="assertive"
                  >

                    <div className="flex items-start space-x-2">

                      <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />

                      <p className="text-red-700 dark:text-red-400 text-sm font-medium break-words">
                        {submitError}
                      </p>

                    </div>

                  </div>

                )}

                {/* ========================= */}
                {/* NAME */}
                {/* ========================= */}

                <div>

                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-200"
                  >
                    Name *
                  </label>

                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    required
                    minLength={2}
                    maxLength={100}
                    autoComplete="name"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800/50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed hover:border-blue-300 dark:hover:border-blue-400 shadow-sm focus:shadow-md"
                    placeholder="Your full name"
                  />

                </div>

                {/* ========================= */}
                {/* EMAIL */}
                {/* ========================= */}

                <div>

                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-200"
                  >
                    Email *
                  </label>

                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    required
                    maxLength={150}
                    autoComplete="email"
                    className="w-full px-3 py-2.5 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800/50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed hover:border-blue-300 dark:hover:border-blue-400 shadow-sm focus:shadow-md"
                    placeholder="your.email@example.com"
                  />

                </div>

                {/* ========================= */}
                {/* MESSAGE */}
                {/* ========================= */}

                <div>

                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-200"
                  >
                    Message *
                  </label>

                  <textarea
                    id="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    required
                    minLength={10}
                    maxLength={2000}
                    className="w-full px-3 py-2.5 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800/50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed hover:border-blue-300 dark:hover:border-blue-400 shadow-sm focus:shadow-md resize-y"
                    placeholder="Tell me about your opportunity, project, or just say hello..."
                  />

                </div>

                {/* ========================= */}
                {/* SUBMIT BUTTON */}
                {/* ========================= */}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 dark:from-blue-500 dark:to-purple-500 dark:hover:from-blue-600 dark:hover:to-purple-600 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed transform hover:scale-[1.02] hover:shadow-lg shadow-md relative overflow-hidden"
                >

                  <div className="flex items-center justify-center space-x-2">

                    {isSubmitting ? (

                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />

                        <span>Sending...</span>
                      </>

                    ) : (

                      <>
                        <Send className="w-4 h-4" />

                        <span>Send Message</span>
                      </>

                    )}

                  </div>

                </button>

                <p className="text-xs text-center text-gray-500 dark:text-gray-500 mt-3">
                  Your message is securely delivered through EmailJS.
                </p>

              </form>

            )}

          </div>

        </div>

        {/* ========================= */}
        {/* BOTTOM CTA */}
        {/* ========================= */}

        <div className="max-w-4xl mx-auto mt-12">

          <div className="relative overflow-hidden rounded-2xl border border-blue-100 dark:border-gray-800 bg-gradient-to-r from-blue-50 via-purple-50 to-blue-50 dark:from-blue-950/20 dark:via-purple-950/20 dark:to-blue-950/20 p-6 md:p-8">

            <div className="absolute -top-20 -right-20 w-40 h-40 bg-purple-400/10 rounded-full blur-3xl" />

            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-blue-400/10 rounded-full blur-3xl" />

            <div className="relative text-center">

              <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base">
                Interested in working together or discussing an opportunity?
              </p>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 mt-3 font-semibold text-blue-600 dark:text-blue-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              >
                Let's start a conversation

                <ArrowUpRight className="w-4 h-4" />

              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}