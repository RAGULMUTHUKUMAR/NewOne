import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCalendar,
  FiMapPin,
  FiChevronRight,
  FiCheckCircle,
} from "react-icons/fi";
import { EXPERIENCES } from "../data/portfolioData";

const Experience = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = EXPERIENCES[activeIndex];

  return (
    <section id="experience" className="relative min-h-[85vh] py-24 sm:py-28 px-4 sm:px-6 lg:px-8 flex items-center">
      <div className="max-w-[88rem] mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <p className="text-xs font-mono-tech uppercase tracking-[0.22em] text-orange-500 mb-2">
            04 / Career Journey
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Experience &amp; progression.
          </h2>
        </motion.div>

        <div className="space-y-6">
          {/* Career Timeline */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {EXPERIENCES.map((exp, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={exp.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative text-left rounded-2xl p-4 min-h-[132px] transition-all cursor-pointer border ${
                    isActive
                      ? "bg-orange-500/10 border-orange-500/40 text-slate-900 dark:text-white shadow-lg shadow-orange-500/10"
                      : "surface-card text-slate-600 dark:text-slate-300 hover:border-orange-500/25"
                  }`}
                >
                  {isActive && (
                    <span className="absolute left-4 right-4 -bottom-px h-[2px] bg-orange-500 rounded-full" />
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold">{exp.company}</span>
                    {isActive && (
                      <FiChevronRight className="text-orange-500 shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 min-h-8">
                    {exp.role}
                  </p>
                  <p className="text-[11px] font-mono-tech text-orange-600 dark:text-orange-400 mt-2">
                    {exp.period}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Detail Card */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="surface-card rounded-3xl p-6 sm:p-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-900/10 dark:border-white/10">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech bg-orange-500/12 text-orange-600 dark:text-orange-400 border border-orange-500/25">
                        {current.type}
                      </span>
                      <span className="text-xs font-mono-tech text-emerald-600 dark:text-emerald-400">
                        {current.duration}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                      {current.role}
                    </h3>
                    <p className="text-sm font-semibold text-orange-600 dark:text-orange-400 mt-0.5">
                      {current.company}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-mono-tech shrink-0">
                    <span className="inline-flex items-center gap-1.5">
                      <FiCalendar className="text-orange-500" />
                      {current.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FiMapPin className="text-orange-500" />
                      {current.location}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3 my-6">
                  {current.highlights.map((bullet, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                      <FiCheckCircle className="w-4 h-4 text-orange-500 mt-1 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {current.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono-tech bg-slate-900/5 dark:bg-white/[0.05] border border-slate-900/10 dark:border-white/10 text-slate-700 dark:text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
