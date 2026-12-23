import React, { Suspense, useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiSend,
  FiCheckCircle,
  FiAlertCircle,
  FiCopy,
  FiCheck,
} from "react-icons/fi";
import { PROFILE } from "../data/portfolioData";

const MapWithNoSSR = React.lazy(() => import("../utils/MapComponent"));

const Contact = () => {
  const formRef = useRef(null);
  const [copied, setCopied] = useState(null);
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    subject: "",
    message: "",
  });

  const hasEmailJsConfig = Boolean(
    import.meta.env.VITE_EMAILJS_SERVICE_ID &&
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID &&
    import.meta.env.VITE_EMAILJS_USER_ID,
  );

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // ignore
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isValid = () => {
    const { from_name, from_email, subject, message } = formData;
    return (
      from_name.trim() &&
      subject.trim() &&
      message.trim() &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from_email)
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid()) {
      setStatus({
        type: "error",
        message: "Please fill out all fields with a valid email address.",
      });
      return;
    }

    if (!hasEmailJsConfig) {
      const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        formData.subject,
      )}&body=${encodeURIComponent(
        `Hi Ragul,\n\n${formData.message}\n\n— ${formData.from_name} (${formData.from_email})`,
      )}`;
      window.location.href = mailtoUrl;
      setStatus({
        type: "success",
        message: "Opening your email client with your message pre-filled.",
      });
      return;
    }

    setStatus({ type: "submitting", message: "" });
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_USER_ID,
      );
      setStatus({
        type: "success",
        message: "Message sent! I'll get back to you shortly.",
      });
      setFormData({ from_name: "", from_email: "", subject: "", message: "" });
      setTimeout(() => setStatus({ type: "idle", message: "" }), 5000);
    } catch {
      setStatus({
        type: "error",
        message: `Could not send automatically. Please email ${PROFILE.email} directly.`,
      });
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl text-sm bg-slate-900/[0.03] dark:bg-white/[0.04] border border-slate-900/15 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all";

  return (
    <section id="contact" className="relative min-h-[85vh] py-24 sm:py-28 px-4 sm:px-6 lg:px-8 flex items-center">
      <div className="max-w-[88rem] mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <p className="text-xs font-mono-tech uppercase tracking-[0.22em] text-orange-500 mb-2">
            06 / Contact
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Let's build something reliable together.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2 max-w-2xl">
            Open to Full-Stack, Frontend, Backend, Software Engineer, and React
            Native opportunities (on-site in Bengaluru / Chennai / open to
            relocate, or remote).
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Map + Direct Contact Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="surface-card rounded-3xl overflow-hidden h-64 sm:h-72 relative">
              <Suspense
                fallback={
                  <div className="w-full h-full flex items-center justify-center text-xs font-mono-tech text-slate-400">
                    Loading map...
                  </div>
                }
              >
                <MapWithNoSSR
                  latitude={12.9716}
                  longitude={77.5946}
                  zoom={10}
                  markerText="Ragul M — Bengaluru, India"
                />
              </Suspense>
            </div>

            <div className="surface-card rounded-2xl p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-xl bg-orange-500/12 text-orange-500 flex items-center justify-center shrink-0">
                  <FiMail size={17} />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-mono-tech uppercase tracking-wider text-slate-500">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-medium text-slate-900 dark:text-white hover:text-orange-500 truncate block"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                onClick={() => handleCopy("email", PROFILE.email)}
                aria-label="Copy email address"
                className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-orange-500 hover:bg-orange-500/10 cursor-pointer"
              >
                {copied === "email" ? (
                  <FiCheck size={15} className="text-emerald-500" />
                ) : (
                  <FiCopy size={15} />
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="surface-card rounded-2xl p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-orange-500/12 text-orange-500 flex items-center justify-center shrink-0">
                    <FiPhone size={17} />
                  </span>
                  <div>
                    <p className="text-[10px] font-mono-tech uppercase tracking-wider text-slate-500">
                      Phone
                    </p>
                    <a
                      href={PROFILE.phoneHref}
                      className="text-sm font-medium text-slate-900 dark:text-white hover:text-orange-500"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy("phone", PROFILE.phone)}
                  aria-label="Copy phone number"
                  className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-orange-500 hover:bg-orange-500/10 cursor-pointer"
                >
                  {copied === "phone" ? (
                    <FiCheck size={15} className="text-emerald-500" />
                  ) : (
                    <FiCopy size={15} />
                  )}
                </button>
              </div>

              <div className="surface-card rounded-2xl p-4 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-orange-500/12 text-orange-500 flex items-center justify-center shrink-0">
                  <FiMapPin size={17} />
                </span>
                <div>
                  <p className="text-[10px] font-mono-tech uppercase tracking-wider text-slate-500">
                    Base Location
                  </p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    {PROFILE.location} · {PROFILE.relocation}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 surface-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                Send a message
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                {hasEmailJsConfig
                  ? "Delivered directly to my inbox."
                  : "Submits via your default email app with everything pre-filled."}
              </p>

              {status.type === "success" && (
                <div className="mb-5 flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/12 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-sm">
                  <FiCheckCircle className="shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}
              {status.type === "error" && (
                <div className="mb-5 flex items-center gap-2 px-4 py-3 rounded-xl bg-rose-500/12 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-sm">
                  <FiAlertCircle className="shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="from_name"
                      className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="from_name"
                      name="from_name"
                      type="text"
                      required
                      value={formData.from_name}
                      onChange={handleChange}
                      placeholder="Recruiter / Hiring Manager"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="from_email"
                      className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="from_email"
                      name="from_email"
                      type="email"
                      required
                      value={formData.from_email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5"
                  >
                    Subject *
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Opportunity / Project discussion"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hi Ragul, I'd love to discuss..."
                    className={inputClass}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status.type === "submitting"}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white text-sm font-semibold transition-all shadow-lg shadow-orange-500/20 cursor-pointer"
                >
                  {status.type === "submitting" ? "Sending..." : "Send Message"}
                  <FiSend size={15} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
