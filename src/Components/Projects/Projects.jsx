import React, { useState } from "react";
import { FiGithub, FiExternalLink, FiDownload, FiLock } from "react-icons/fi";
import {
  HiBuildingOffice2,
  HiSparkles,
  HiDevicePhoneMobile,
  HiGlobeAlt,
  HiPencilSquare,
  HiSquares2X2,
} from "react-icons/hi2";
import { motion, AnimatePresence } from "framer-motion";
import Data, { EnterpriseProjects } from "../../utils/Data";

// ── Animation variants ────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

// ── Category badge color map ──────────────────────────────────────────────────
const colorMap = {
  blue: {
    badge: "bg-blue-100 text-blue-700",
    dot: "bg-blue-500",
    border: "border-blue-200",
    glow: "hover:shadow-blue-100",
  },
  green: {
    badge: "bg-emerald-100 text-emerald-700",
    dot: "bg-emerald-500",
    border: "border-emerald-200",
    glow: "hover:shadow-emerald-100",
  },
  purple: {
    badge: "bg-violet-100 text-violet-700",
    dot: "bg-violet-500",
    border: "border-violet-200",
    glow: "hover:shadow-violet-100",
  },
};

// ── Enterprise project card ───────────────────────────────────────────────────
const EnterpriseCard = ({ project, index }) => {
  const c = colorMap[project.categoryColor] || colorMap.blue;
  const ProjectIcon = project.icon;

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={index * 80}
      data-aos-duration="800"
      className={`group relative bg-white rounded-3xl border ${c.border} shadow-lg hover:shadow-2xl ${c.glow} transition-all duration-400 overflow-hidden flex flex-col`}
    >
      {/* Top colour bar */}
      <div className="h-1.5 w-full" style={{ background: project.color }} />

      {/* Card image / placeholder (image blurred for internal/prod screenshots) */}
      <div
        className="h-48 sm:h-52 relative overflow-hidden rounded-t-3xl"
        style={{ background: `${project.color}12` }}
      >
        {project.image ? (
          <div className="relative w-full h-full">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />

            {/* Semi-opaque overlay with lock label to indicate internal tool */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex items-center gap-2 bg-black/40 text-white px-3 py-2 rounded-md">
                <FiLock className="w-4 h-4" />
                <span className="text-sm font-semibold">Internal Tool</span>
              </div>
            </div>
          </div>
        ) : ProjectIcon ? (
          <div className="h-full w-full flex items-center justify-center text-6xl">
            <ProjectIcon className="w-20 h-20 text-white/90" />
          </div>
        ) : (
          <div className="h-full w-full flex items-center justify-center text-5xl text-white/90">
            •
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-3 right-3">
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${c.badge}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
            Production
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col flex-1">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
          {project.category}
        </p>
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 leading-snug">
          {project.title}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-5 flex-1">
          {project.description}
        </p>

        {/* Highlights */}
        <ul className="space-y-1.5 mb-5">
          {project.highlights.map((h, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-sm text-gray-600"
            >
              <span
                className="mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: project.color }}
              />
              {h}
            </li>
          ))}
        </ul>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-xs px-2.5 py-1 bg-gray-100 text-gray-600 rounded-lg font-medium"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 mt-auto">
          {project.github ? (
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium transition-colors"
            >
              <FiGithub size={15} /> View Code
            </motion.a>
          ) : (
            <span className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-50 text-gray-400 text-sm font-medium cursor-default select-none border border-dashed border-gray-200">
              <FiLock size={13} /> Private Repo
            </span>
          )}
          {project.live ? (
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium transition-colors"
              style={{ background: project.color }}
            >
              <FiExternalLink size={15} /> Live Demo
            </motion.a>
          ) : null}
        </div>
      </div>
    </div>
  );
};

// ── Small project card (web / mobile / uiux) ──────────────────────────────────
const SmallCard = ({ project, index }) => {
  const hasGitUrl = project.git && /^https?:\/\//.test(project.git);

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={index * 60}
      data-aos-duration="700"
      className="group relative overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col"
    >
      {/* Image */}
      <div className="h-48 overflow-hidden relative flex-shrink-0">
        <img
          src={project.Image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={project.url || project.apk || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#f97316] text-white rounded-lg text-xs font-semibold"
          >
            {project.apk ? (
              <>
                <FiDownload size={12} /> Download APK
              </>
            ) : project.url?.includes("figma") ? (
              <>
                <FiExternalLink size={12} /> View Design
              </>
            ) : (
              <>
                <FiExternalLink size={12} /> Live Site
              </>
            )}
          </motion.a>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <span className="text-xs text-gray-400 font-medium mb-1">
          {project.skills}
        </span>
        <h4 className="text-base font-bold text-gray-900 mb-2 leading-snug">
          {project.title}
        </h4>
        <p className="text-xs text-gray-500 leading-relaxed line-clamp-3 flex-1">
          {project.description}
        </p>

        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100">
          {hasGitUrl ? (
            <a
              href={project.git}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-[#f97316] transition-colors font-medium"
            >
              <FiGithub size={14} />
              {project.Category === "uiuxdesign" ? "Design File" : "Code"}
            </a>
          ) : project.git ? (
            <span className="flex items-center gap-1.5 text-xs text-gray-400 font-medium">
              <FiLock size={14} /> Private Repo
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
};

// ── Section heading ───────────────────────────────────────────────────────────
const SectionLabel = ({ icon: Icon, label }) => (
  <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
    <span className="text-2xl text-orange-500">
      {Icon ? <Icon className="w-7 h-7" /> : null}
    </span>
    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">{label}</h3>
    <div className="flex-1 h-px bg-gray-200 ml-2" />
  </motion.div>
);

// ── TABS ─────────────────────────────────────────────────────────────────────
const TABS = [
  { key: "all", label: "All", icon: HiSquares2X2 },
  { key: "webdesign", label: "Web Dev", icon: HiGlobeAlt },
  { key: "mobileApp", label: "Mobile", icon: HiDevicePhoneMobile },
  { key: "uiuxdesign", label: "UI/UX", icon: HiPencilSquare },
];

// ── Main component ────────────────────────────────────────────────────────────
const Projects = () => {
  const [activeTab, setActiveTab] = useState("all");

  const filteredProjects =
    activeTab === "all" ? Data : Data.filter((p) => p.Category === activeTab);

  return (
    <section
      id="projects"
      data-aos="fade-up"
      data-aos-duration="1000"
      className="pb-14 px-4 sm:px-8 lg:px-16 bg-[#F5F3EB]"
    >
      <div className="max-w-7xl mx-auto">
        {/* ── Page header ── */}
        <motion.div
          initial="hidden"
          whileInView="show"
          variants={stagger}
          viewport={{ once: true, margin: "-60px" }}
          className="mb-16 text-center"
        >
          <motion.p
            variants={fadeUp}
            className="text-sm font-semibold tracking-widest text-[#f97316] uppercase mb-3"
          >
            My Work
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-4xl sm:text-5xl font-bold text-[#f97316] mb-4"
            data-aos="fade-up"
            data-aos-delay="120"
          >
            Projects & Experience
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-gray-500 text-lg max-w-2xl mx-auto"
          >
            From enterprise IoT platforms to mobile apps and UI/UX designs —
            here's what I've built.
          </motion.p>
        </motion.div>

        {/* ══════════════════════════════════════════════════════
            SECTION 1 — ENTERPRISE PRODUCTION PROJECTS
        ══════════════════════════════════════════════════════ */}
        <motion.div
          initial="hidden"
          whileInView="show"
          variants={stagger}
          viewport={{ once: true, margin: "-60px" }}
          className="mb-24"
        >
          <SectionLabel
            icon={HiBuildingOffice2}
            label="Professional Work — ClodPi Labs"
          />

          <motion.div
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7"
          >
            {EnterpriseProjects.map((project, i) => (
              <EnterpriseCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>

          {/* Note about private repos */}
          <motion.p
            variants={fadeUp}
            className="mt-6 text-center text-sm text-gray-400 italic"
          >
            <HiBuildingOffice2 className="inline-block w-4 h-4 mr-1 text-orange-500" />
            These are production projects built at ClodPi Labs. Source code is
            private (NDA), but full details available on request.
          </motion.p>
        </motion.div>

        {/* ══════════════════════════════════════════════════════
            SECTION 2 — PERSONAL PROJECTS (tabbed)
        ══════════════════════════════════════════════════════ */}
        <div
          data-aos="fade-up"
          data-aos-duration="900"
          data-aos-delay={100}
          className="mb-20"
        >
          <SectionLabel icon={HiSparkles} label="Personal Projects" />

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {TABS.map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                    activeTab === tab.key
                      ? "bg-[#f97316] text-white shadow-md shadow-orange-200"
                      : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                  }`}
                >
                  {TabIcon ? <TabIcon className="w-4 h-4" /> : null}
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                variants={stagger}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredProjects.map((project, i) => (
                  <SmallCard key={project.id} project={project} index={i} />
                ))}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* CTA Section (AOS-driven) */}
        <div
          data-aos="fade-up"
          data-aos-duration="700"
          data-aos-delay={120}
          className="mt-28"
        >
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#F5F3EB] to-[#e8e5d8] shadow-2xl">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
            <div className="relative z-10 p-12 text-center">
              <h3
                data-aos="fade-up"
                data-aos-delay={160}
                className="text-3xl md:text-4xl font-bold text-[#f97316] mb-6"
              >
                Ready to bring your ideas to life?
              </h3>
              <p
                data-aos="fade-up"
                data-aos-delay={200}
                className="text-gray-500 mb-8 max-w-2xl mx-auto text-lg"
              >
                Whether you need a stunning website, mobile app, or custom
                solution, I can help turn your vision into reality.
              </p>
              <div
                data-aos="fade-up"
                data-aos-delay={260}
                className="flex flex-col sm:flex-row justify-center gap-4"
              >
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://github.com/RAGULMUTHUKUMAR"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-[#f97316]/10 text-[#f97316] rounded-xl hover:shadow-lg hover:border hover:border-[#f97316] transition-all font-bold"
                >
                  <FiGithub className="mr-3" size={20} />
                  View GitHub
                </motion.a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
