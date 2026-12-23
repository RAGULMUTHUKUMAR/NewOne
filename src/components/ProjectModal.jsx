import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiX,
  FiExternalLink,
  FiGithub,
  FiLock,
  FiDownload,
  FiCheckCircle,
  FiLayers,
} from "react-icons/fi";
import ProjectPreview from "./ProjectPreview";

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-sm overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl surface-card shadow-2xl shadow-black/50"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close case study"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-slate-950/75 hover:bg-orange-500 text-white flex items-center justify-center transition-colors cursor-pointer backdrop-blur-md border border-white/15"
            >
              <FiX size={18} />
            </button>

            {/* Preview Banner */}
            <ProjectPreview project={project} className="h-56 sm:h-64" />

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-[11px] font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full bg-orange-500/12 text-orange-600 dark:text-orange-400 border border-orange-500/25">
                    {project.status}
                  </span>
                  <span className="text-xs font-mono-tech text-slate-500 dark:text-slate-400">
                    {project.company} · {project.role}
                  </span>
                </div>
                <h3
                  id="case-study-title"
                  className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight"
                >
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  {project.summary}
                </p>
              </div>

              {/* Key Metrics */}
              {project.metrics?.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl p-3.5 bg-slate-900/[0.03] dark:bg-white/[0.03] border border-slate-900/10 dark:border-white/10"
                    >
                      <p className="text-[10px] uppercase tracking-wider font-mono-tech text-slate-500">
                        {m.label}
                      </p>
                      <p className="text-base font-bold font-display text-slate-900 dark:text-white mt-0.5">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Problem */}
              {project.problem && (
                <div>
                  <h4 className="text-xs uppercase tracking-[0.18em] font-mono-tech text-orange-500 mb-2">
                    Problem &amp; Context
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.problem}
                  </p>
                </div>
              )}

              {/* Architecture */}
              {project.architecture?.length > 0 && (
                <div>
                  <h4 className="text-xs uppercase tracking-[0.18em] font-mono-tech text-orange-500 mb-3 flex items-center gap-1.5">
                    <FiLayers size={13} /> System Architecture &amp; Flow
                  </h4>
                  <div className="grid grid-cols-1 gap-2">
                    {project.architecture.map((line, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 px-3.5 py-2.5 rounded-xl bg-slate-900/[0.03] dark:bg-white/[0.03] border border-slate-900/8 dark:border-white/8 text-sm text-slate-700 dark:text-slate-200"
                      >
                        <span className="font-mono-tech text-[11px] text-orange-500 mt-0.5 shrink-0">
                          0{i + 1}
                        </span>
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Engineering Highlights */}
              {project.highlights?.length > 0 && (
                <div>
                  <h4 className="text-xs uppercase tracking-[0.18em] font-mono-tech text-orange-500 mb-3">
                    Key Contributions
                  </h4>
                  <ul className="space-y-2">
                    {project.highlights.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                      >
                        <FiCheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tech Stack */}
              <div>
                <h4 className="text-xs uppercase tracking-[0.18em] font-mono-tech text-slate-500 mb-2.5">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono-tech bg-slate-900/5 dark:bg-white/5 border border-slate-900/10 dark:border-white/10 text-slate-700 dark:text-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Links */}
              <div className="pt-4 border-t border-slate-900/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold transition-colors"
                    >
                      <FiExternalLink size={15} />
                      {project.linkLabel || "Live Site"}
                    </a>
                  )}
                  {project.apk && (
                    <a
                      href={project.apk}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold transition-colors"
                    >
                      <FiDownload size={15} />
                      Download APK
                    </a>
                  )}
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-900/15 dark:border-white/15 text-slate-800 dark:text-white hover:border-orange-500/50 text-sm font-semibold transition-colors"
                    >
                      <FiGithub size={15} />
                      {project.categories?.includes("archive")
                        ? "Design File"
                        : "Source Code"}
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-mono-tech">
                      <FiLock size={13} /> Private Repository
                    </span>
                  )}
                </div>

                {project.privateNote && (
                  <p className="text-[11px] text-slate-500 italic max-w-sm">
                    {project.privateNote}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
