import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowUpRight,
  FiGithub,
  FiExternalLink,
  FiLock,
  FiDownload,
} from "react-icons/fi";
import { PROJECTS, PROJECT_TABS } from "../data/portfolioData";
import ProjectPreview from "./ProjectPreview";
import ProjectModal from "./ProjectModal";

const STATUS_BADGE = {
  emerald: "bg-slate-950/85 text-emerald-300 border-emerald-400/40",
  amber: "bg-slate-950/85 text-amber-300 border-amber-400/40",
  sky: "bg-slate-950/85 text-sky-300 border-sky-400/40",
  violet: "bg-slate-950/85 text-violet-300 border-violet-400/40",
  slate: "bg-slate-950/85 text-slate-200 border-slate-400/35",
};

const Projects = ({ activeTab, onTabChange }) => {
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects = PROJECTS.filter((p) =>
    p.categories.includes(activeTab),
  );
  const isArchive = activeTab === "archive";

  return (
    <section id="projects" className="relative min-h-[85vh] py-24 sm:py-28 px-4 sm:px-6 lg:px-8 flex items-center">
      <div className="max-w-[88rem] mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <p className="text-xs font-mono-tech uppercase tracking-[0.22em] text-orange-500 mb-2">
            03 / Selected Work
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                Major systems &amp; shipped products.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2 max-w-2xl">
                Production IoT consoles, payment-verified mobile flows,
                full-stack platforms, and earlier UI/UX explorations. Click any
                engineering card for the full architecture case study.
              </p>
            </div>
            <a
              href="https://github.com/RAGULMUTHUKUMAR"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono-tech text-orange-600 dark:text-orange-400 hover:underline shrink-0"
            >
              <FiGithub size={14} /> github.com/RAGULMUTHUKUMAR
            </a>
          </div>
        </motion.div>

        {/* Filter Tabs */}
        <div
          className="flex flex-wrap gap-2 mb-10"
          role="tablist"
          aria-label="Project categories"
        >
          {PROJECT_TABS.map((tab) => {
            const count = PROJECTS.filter((p) =>
              p.categories.includes(tab.id),
            ).length;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.id)}
                className={`relative isolate px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-2 ${
                  isActive
                    ? "text-white"
                    : "surface-card text-slate-700 dark:text-slate-300 hover:text-orange-600 dark:hover:text-orange-400"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projects-tab-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-orange-500 shadow-md shadow-orange-500/25 z-0"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  {tab.label}
                  <span
                    className={`text-[10px] font-mono-tech px-1.5 py-0.5 rounded-md ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-slate-900/5 dark:bg-white/10 text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    {count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
            className={`grid grid-cols-1 md:grid-cols-2 ${
              isArchive ? "lg:grid-cols-3 gap-5" : "gap-6"
            }`}
          >
            {visibleProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index * 0.05, 0.25),
                }}
                onClick={() => !isArchive && setSelectedProject(project)}
                className={`group surface-card rounded-3xl overflow-hidden flex flex-col ${
                  !isArchive
                    ? "cursor-pointer hover:-translate-y-1 hover:shadow-xl hover:shadow-black/10 dark:hover:shadow-black/40 transition-all duration-300"
                    : "hover:shadow-lg transition-shadow"
                }`}
              >
                {/* Visual Preview */}
                <div className="relative overflow-hidden border-b border-slate-900/8 dark:border-white/8">
                  <ProjectPreview
                    project={project}
                    className={isArchive ? "h-44" : "h-52 sm:h-56"}
                  />
                  <div className="absolute top-3 right-3">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-mono-tech font-medium border backdrop-blur-md ${
                        STATUS_BADGE[project.statusTone] || STATUS_BADGE.slate
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div
                  className={`${isArchive ? "p-5" : "p-6"} flex flex-col flex-1`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-mono-tech text-slate-500 dark:text-slate-400">
                      {project.company}
                    </span>
                    {!isArchive && (
                      <span className="text-[11px] font-mono-tech text-orange-500 opacity-80 group-hover:opacity-100 inline-flex items-center gap-0.5">
                        Case Study <FiArrowUpRight size={13} />
                      </span>
                    )}
                  </div>

                  <h3
                    className={`${
                      isArchive ? "text-base" : "text-xl"
                    } font-bold text-slate-900 dark:text-white tracking-tight mb-1`}
                  >
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-orange-600/90 dark:text-orange-400/90 mb-3">
                    {project.subtitle}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4 flex-1 line-clamp-3">
                    {project.summary}
                  </p>

                  {/* Metrics strip (engineering cards only) */}
                  {!isArchive && project.metrics?.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="px-2.5 py-1 rounded-lg bg-slate-900/[0.03] dark:bg-white/[0.04] border border-slate-900/8 dark:border-white/8 text-[11px]"
                        >
                          <span className="text-slate-500 mr-1.5">
                            {m.label}:
                          </span>
                          <span className="font-mono-tech font-semibold text-slate-800 dark:text-slate-100">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.slice(0, isArchive ? 3 : 6).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md text-[11px] font-mono-tech bg-slate-900/5 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > (isArchive ? 3 : 6) && (
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-mono-tech text-slate-500 dark:text-slate-400">
                        +{project.tech.length - (isArchive ? 3 : 6)}
                      </span>
                    )}
                  </div>

                  {/* Footer Actions */}
                  <div
                    className="pt-3.5 border-t border-slate-900/8 dark:border-white/8 flex items-center justify-between gap-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center gap-3">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600 dark:text-orange-400 hover:underline"
                        >
                          <FiExternalLink size={13} />
                          {project.linkLabel || "Live"}
                        </a>
                      )}
                      {project.apk && (
                        <a
                          href={project.apk}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600 dark:text-orange-400 hover:underline"
                        >
                          <FiDownload size={13} />
                          APK
                        </a>
                      )}
                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-orange-500"
                        >
                          <FiGithub size={13} />
                          {isArchive ? "File" : "Code"}
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono-tech text-slate-500 dark:text-slate-400">
                          <FiLock size={12} /> Private
                        </span>
                      )}
                    </div>

                    {!isArchive && (
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-orange-500 transition-colors cursor-pointer"
                      >
                        Details →
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Interactive Case-Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Projects;
