import React from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  FiArrowRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiCheck,
} from "react-icons/fi";
import { PROFILE, ROLE_LENSES, METRICS } from "../data/portfolioData";

const Hero = ({ activeLensId, onSelectLens, onExploreProjects }) => {
  const activeLens =
    ROLE_LENSES.find((r) => r.id === activeLensId) || ROLE_LENSES[0];
  const { scrollYProgress } = useScroll();
  const copyY = useTransform(scrollYProgress, [0, 0.15], [0, -28]);
  const portraitY = useTransform(scrollYProgress, [0, 0.15], [0, 52]);

  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-12 sm:pt-28 sm:pb-14 px-4 sm:px-6 lg:px-8 flex flex-col justify-center overflow-hidden bg-grid-pattern"
    >
      {/* Ambient Radial Glows */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-orange-500/12 dark:bg-orange-500/14 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 right-[8%] w-[320px] h-[320px] rounded-full bg-sky-500/8 dark:bg-sky-500/10 blur-[110px]" />

      <div className="max-w-[88rem] mx-auto w-full relative z-10">
        {/* Top status row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-center gap-3 mb-7"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            {PROFILE.availability}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-slate-500 dark:text-slate-400">
            <FiMapPin className="text-orange-500" />
            {PROFILE.location} · {PROFILE.relocation}
          </span>
        </motion.div>

        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-center">
          {/* Left Copy */}
          <motion.div
            style={{ y: copyY }}
            className="lg:col-span-7 xl:col-span-8"
          >
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="text-sm sm:text-base font-mono-tech text-orange-600 dark:text-orange-400 mb-3"
            >
              Hi, I'm {PROFILE.name} — {PROFILE.roleTitle}
            </motion.p>

            {/* Interactive Role Lens Switcher */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-900/5 dark:bg-white/5 border border-slate-900/10 dark:border-white/10 mb-6"
              role="tablist"
              aria-label="Filter portfolio focus by role"
            >
              <span className="hidden sm:inline px-2.5 text-[10px] uppercase tracking-wider font-mono-tech text-slate-500">
                View as:
              </span>
              {ROLE_LENSES.map((lens) => {
                const isActive = lens.id === activeLens.id;
                return (
                  <button
                    key={lens.id}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectLens(lens.id)}
                    className={`relative isolate px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? "text-white"
                        : "text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="hero-lens-pill"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-lg bg-orange-500 shadow-sm shadow-orange-500/30 z-0"
                      />
                    )}
                    <span className="relative z-10">{lens.label}</span>
                  </button>
                );
              })}
            </motion.div>

            {/* Dynamic Headline & Summary */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLens.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.16, ease: "easeOut" }}
              >
                <h1 className="max-w-4xl text-4xl sm:text-5xl xl:text-[4.25rem] font-bold tracking-tight leading-[1.02] text-slate-900 dark:text-white mb-5">
                  {activeLens.headline}
                </h1>

                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mb-6">
                  {activeLens.summary}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {activeLens.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono-tech bg-white dark:bg-white/[0.04] border border-slate-900/10 dark:border-white/10 text-slate-700 dark:text-slate-200"
                    >
                      <FiCheck className="text-orange-500 w-3.5 h-3.5" />
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* CTAs & Social Icons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="flex flex-wrap items-center gap-3"
            >
              <button
                onClick={() => onExploreProjects(activeLens.projectTab)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold transition-all shadow-lg shadow-orange-500/25 cursor-pointer group"
              >
                Explore {activeLens.label} Projects
                <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-900/15 dark:border-white/15 bg-white/70 dark:bg-white/[0.04] hover:border-orange-500/50 text-slate-800 dark:text-white text-sm font-semibold transition-colors"
              >
                <FiDownload className="w-4 h-4 text-orange-500" />
                Download Resume
              </a>

              <div className="flex items-center gap-2 ml-1">
                {[
                  { icon: FiGithub, href: PROFILE.github, label: "GitHub" },
                  {
                    icon: FiLinkedin,
                    href: PROFILE.linkedin,
                    label: "LinkedIn",
                  },
                  {
                    icon: FiMail,
                    href: `mailto:${PROFILE.email}`,
                    label: "Email",
                  },
                ].map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target={
                        social.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        social.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      aria-label={social.label}
                      className="w-11 h-11 rounded-xl flex items-center justify-center border border-slate-900/10 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 hover:text-orange-500 hover:border-orange-500/40 transition-colors"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Executive Engineer Portrait + Config Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            style={{ y: portraitY }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="lg:col-span-5 xl:col-span-4 lg:max-w-[420px] lg:justify-self-end w-full"
          >
            <div className="surface-card rounded-3xl p-6 shadow-2xl shadow-black/10 dark:shadow-black/50 relative overflow-hidden">
              {/* Subtle top ambient accent */}
              <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-orange-500/18 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-16 w-44 h-44 rounded-full bg-sky-500/10 blur-3xl" />

              {/* Portrait Header */}
              <div className="relative flex flex-col items-center text-center mb-5">
                <div className="relative mb-4">
                  <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-orange-500 via-amber-400 to-orange-600 opacity-85 blur-[2px]" />
                  <img
                    src={PROFILE.profileImg}
                    alt={`${PROFILE.name} — Professional Portrait`}
                    className="relative w-36 h-36 sm:w-40 sm:h-40 rounded-full object-cover ring-4 ring-white dark:ring-[#11151c] shadow-xl"
                  />
                  <span
                    title="Open to opportunities"
                    className="absolute bottom-2 right-2 w-5 h-5 rounded-full bg-emerald-500 ring-4 ring-white dark:ring-[#11151c] flex items-center justify-center"
                  >
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  </span>
                </div>

                <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white tracking-tight">
                  {PROFILE.name}
                </h2>
                <p className="text-xs font-mono-tech text-orange-600 dark:text-orange-400 mt-0.5">
                  {PROFILE.roleTitle} · {PROFILE.experienceYears} Yrs
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  ClodPi Labs · Bengaluru, India
                </p>

                <div className="flex flex-wrap justify-center gap-1.5 mt-3.5">
                  {["Full-Stack", "Frontend", "Backend", "React Native"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md text-[10px] font-mono-tech bg-orange-500/10 text-orange-700 dark:text-orange-300 border border-orange-500/20"
                      >
                        {tag}
                      </span>
                    ),
                  )}
                </div>
              </div>

              {/* Compact Engineer Code Snippet */}
              <div className="relative rounded-2xl bg-slate-900/[0.04] dark:bg-black/35 border border-slate-900/10 dark:border-white/10 p-3.5">
                <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-900/8 dark:border-white/8">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-rose-400/80" />
                    <span className="w-2 h-2 rounded-full bg-amber-400/80" />
                    <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="text-[10px] font-mono-tech text-slate-500">
                    ragul.config.ts
                  </span>
                </div>
                <pre className="font-mono-tech text-[11px] leading-relaxed text-slate-700 dark:text-slate-300 overflow-x-auto">
                  <code>
                    <span className="text-orange-500">stack</span>: [
                    <span className="text-emerald-600 dark:text-emerald-400">
                      "React"
                    </span>
                    ,{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">
                      "Node"
                    </span>
                    ,{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">
                      "Go"
                    </span>
                    ,{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">
                      "RN"
                    </span>
                    ],{"\n"}
                    <span className="text-orange-500">iot</span>: [
                    <span className="text-sky-600 dark:text-sky-400">
                      "LoRaWAN"
                    </span>
                    ,{" "}
                    <span className="text-sky-600 dark:text-sky-400">
                      "BLE"
                    </span>
                    ,{" "}
                    <span className="text-sky-600 dark:text-sky-400">
                      "NFC"
                    </span>
                    ],{"\n"}
                    <span className="text-orange-500">data</span>: [
                    <span className="text-violet-600 dark:text-violet-400">
                      "MongoDB"
                    </span>
                    ,{" "}
                    <span className="text-violet-600 dark:text-violet-400">
                      "PostgreSQL"
                    </span>
                    ],{"\n"}
                    <span className="text-orange-500">cloud</span>: [
                    <span className="text-amber-600 dark:text-amber-400">
                      "AWS"
                    </span>
                    ,{" "}
                    <span className="text-amber-600 dark:text-amber-400">
                      "Docker"
                    </span>
                    ],{"\n"}
                    <span className="text-orange-500">status</span>:{" "}
                    <span className="text-amber-600 dark:text-amber-300">
                      "ready_to_ship"
                    </span>
                  </code>
                </pre>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Impact Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {METRICS.map((metric) => (
            <div
              key={metric.label}
              className="surface-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between"
            >
              <span className="text-2xl sm:text-3xl font-bold font-display text-slate-900 dark:text-white tracking-tight">
                {metric.value}
              </span>
              <div className="mt-1">
                <p className="text-xs sm:text-sm font-semibold text-orange-600 dark:text-orange-400">
                  {metric.label}
                </p>
                <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
                  {metric.detail}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
