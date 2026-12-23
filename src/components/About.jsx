import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FiMapPin,
  FiMail,
  FiPhone,
  FiBriefcase,
  FiCopy,
  FiCheck,
  FiAward,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiHome,
} from "react-icons/fi";
import { PROFILE } from "../data/portfolioData";

const About = () => {
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section id="about" className="relative min-h-[85vh] py-24 sm:py-28 px-4 sm:px-6 lg:px-8 flex items-center">
      <div className="max-w-[88rem] mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <p className="text-xs font-mono-tech uppercase tracking-[0.22em] text-orange-500 mb-2">
            01 / About
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Hardware-to-cloud engineer with a designer's eye.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Professional Blazer Portrait & Identity Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 surface-card rounded-3xl p-6 flex flex-col items-center justify-between text-center relative overflow-hidden"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-orange-500/12 to-transparent" />

            <div className="relative z-10 flex flex-col items-center w-full mt-2">
              <div className="relative mb-5">
                <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-orange-500/60 via-amber-400/40 to-transparent blur-md" />
                <img
                  src={PROFILE.profileImg}
                  alt={`${PROFILE.name} — Software Engineer`}
                  className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-full object-cover ring-4 ring-orange-500/30 shadow-2xl"
                />
              </div>

              <h3 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
                {PROFILE.name}
              </h3>
              <p className="text-xs font-mono-tech text-orange-600 dark:text-orange-400 mt-1">
                {PROFILE.roleTitle}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 inline-flex items-center gap-1">
                <FiHome className="w-3.5 h-3.5 text-orange-500" />
                From {PROFILE.hometown}
              </p>

              <div className="w-full h-px bg-slate-900/10 dark:bg-white/10 my-5" />

              <div className="grid grid-cols-2 gap-2.5 w-full text-left mb-5">
                <div className="rounded-xl p-2.5 bg-slate-900/[0.03] dark:bg-white/[0.04] border border-slate-900/8 dark:border-white/8">
                  <p className="text-[10px] font-mono-tech text-slate-500 uppercase">
                    Experience
                  </p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {PROFILE.experienceYears} Years
                  </p>
                </div>
                <div className="rounded-xl p-2.5 bg-slate-900/[0.03] dark:bg-white/[0.04] border border-slate-900/8 dark:border-white/8">
                  <p className="text-[10px] font-mono-tech text-slate-500 uppercase">
                    Degree
                  </p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    B.E. ECE '23
                  </p>
                </div>
              </div>
            </div>

            <div className="relative z-10 w-full flex flex-col gap-2.5">
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold transition-colors shadow-md shadow-orange-500/20"
              >
                <FiDownload size={14} /> Download Latest Resume
              </a>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-900/10 dark:border-white/10 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-orange-500/40 hover:text-orange-500 transition-colors"
                >
                  <FiLinkedin size={13} /> LinkedIn
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-900/10 dark:border-white/10 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-orange-500/40 hover:text-orange-500 transition-colors"
                >
                  <FiGithub size={13} /> GitHub
                </a>
              </div>
            </div>
          </motion.div>

          {/* Narrative + Quick Facts Bento */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="surface-card rounded-3xl p-6 sm:p-8 space-y-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 flex-1"
            >
              <p>
                I'm an{" "}
                <strong className="text-slate-900 dark:text-white font-semibold">
                  Associate Software Engineer
                </strong>{" "}
                with 2.6 years of experience shipping production web apps,
                backend APIs, and React Native mobile software. Originally from
                Ariyalur, Tamil Nadu, and currently based in Bengaluru, I
                graduated with a B.E. in Electronics &amp; Communication
                Engineering from University College of Engineering, Tindivanam
                (2023, CGPA 7.52).
              </p>
              <p>
                At{" "}
                <strong className="text-slate-900 dark:text-white font-semibold">
                  ClodPi Labs
                </strong>
                , I converted from a Trainee Engineer intern to full-time in 3
                months and have since built multi-tenant LoRaWAN consoles (100+
                devices / 50+ tenants), real-time WebSocket &amp; MQTT tracking
                platforms (TrackerHub), BLE OTA firmware updaters, AES-secured
                NFC meter tools, and a verify-before-credit GasConnect payment
                flow in Golang and Cashfree.
              </p>
              <p>
                Coming from a UI/UX &amp; Figma background (VPRS Solutions), I
                care deeply about turning complex technical workflows into calm,
                intuitive products — backed by clean component architecture,
                automated Jest/RTL tests, Docker, and GitHub Actions CI/CD.
              </p>

              <div className="pt-2 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20">
                  <FiAward className="w-3.5 h-3.5" />
                  TCS NQT: 75.34%
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                  micro1 Certified AI Interview (2026)
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20">
                  Embedded Systems Workshop — IIT Research Park, Chennai
                </span>
              </div>
            </motion.div>

            {/* Quick Facts Grid with Copy Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div className="surface-card rounded-2xl p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-orange-500/12 text-orange-500 flex items-center justify-center shrink-0">
                    <FiMail size={17} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider font-mono-tech text-slate-500">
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
                  aria-label="Copy email"
                  className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-orange-500 hover:bg-orange-500/10 transition-colors cursor-pointer shrink-0"
                >
                  {copiedField === "email" ? (
                    <FiCheck size={15} className="text-emerald-500" />
                  ) : (
                    <FiCopy size={15} />
                  )}
                </button>
              </div>

              <div className="surface-card rounded-2xl p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-orange-500/12 text-orange-500 flex items-center justify-center shrink-0">
                    <FiPhone size={17} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider font-mono-tech text-slate-500">
                      Phone
                    </p>
                    <a
                      href={PROFILE.phoneHref}
                      className="text-sm font-medium text-slate-900 dark:text-white hover:text-orange-500 block"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy("phone", PROFILE.phone)}
                  aria-label="Copy phone"
                  className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-orange-500 hover:bg-orange-500/10 transition-colors cursor-pointer shrink-0"
                >
                  {copiedField === "phone" ? (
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
                  <p className="text-[10px] uppercase tracking-wider font-mono-tech text-slate-500">
                    Base Location
                  </p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    {PROFILE.location}{" "}
                    <span className="text-xs text-slate-500">
                      ({PROFILE.relocation})
                    </span>
                  </p>
                </div>
              </div>

              <div className="surface-card rounded-2xl p-4 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-emerald-500/12 text-emerald-500 flex items-center justify-center shrink-0">
                  <FiBriefcase size={17} />
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-wider font-mono-tech text-slate-500">
                    Availability
                  </p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    Open · Full-Stack / SDE / RN
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
