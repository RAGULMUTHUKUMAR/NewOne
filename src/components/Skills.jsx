import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiLayout,
  FiServer,
  FiSmartphone,
  FiDatabase,
  FiTool,
  FiPenTool,
  FiLayers,
} from "react-icons/fi";
import { SKILL_CATEGORIES, SKILLS } from "../data/portfolioData";

const CATEGORY_ICONS = {
  all: FiLayers,
  frontend: FiLayout,
  backend: FiServer,
  mobile: FiSmartphone,
  data: FiDatabase,
  devops: FiTool,
  design: FiPenTool,
};

const LEVEL_STYLES = {
  Core: "bg-orange-500/12 text-orange-600 dark:text-orange-400 border-orange-500/25",
  Working: "bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25",
  Foundational:
    "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20",
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  const groupedCategories = SKILL_CATEGORIES.filter((c) => c.id !== "all");

  return (
    <section id="skills" className="relative min-h-[85vh] py-24 sm:py-28 px-4 sm:px-6 lg:px-8 flex items-center">
      <div className="max-w-[88rem] mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <p className="text-xs font-mono-tech uppercase tracking-[0.22em] text-orange-500 mb-2">
              02 / Technical Stack
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Tools &amp; engineering capabilities.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-tech">
            <span className="px-2.5 py-1 rounded-full border bg-orange-500/12 text-orange-600 dark:text-orange-400 border-orange-500/25">
              Core
            </span>
            <span className="px-2.5 py-1 rounded-full border bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25">
              Working
            </span>
            <span className="px-2.5 py-1 rounded-full border bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20">
              Foundational
            </span>
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {SKILL_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id];
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative isolate inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "text-white"
                    : "surface-card text-slate-700 dark:text-slate-300 hover:text-orange-600 dark:hover:text-orange-400"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-tab-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-orange-500 shadow-md shadow-orange-500/25 z-0"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <Icon className="w-3.5 h-3.5" />
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Display: Bento Cards when "all", crisp flat grid when filtered */}
        <AnimatePresence mode="wait">
          {activeCategory === "all" ? (
            <motion.div
              key="all-grid"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {groupedCategories.map((cat) => {
                const Icon = CATEGORY_ICONS[cat.id];
                const items = SKILLS.filter((s) => s.category === cat.id);
                return (
                  <div
                    key={cat.id}
                    className="surface-card rounded-3xl p-6 flex flex-col gap-4"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-xl bg-orange-500/12 text-orange-500 flex items-center justify-center">
                          <Icon size={17} />
                        </span>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
                          {cat.label}
                        </h3>
                      </div>
                      <span className="text-[11px] font-mono-tech text-slate-500 dark:text-slate-400">
                        {items.length}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {items.map((skill) => (
                        <span
                          key={skill.name}
                          className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium border ${LEVEL_STYLES[skill.level]}`}
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5"
            >
              {filtered.map((skill) => (
                <div
                  key={skill.name}
                  className="surface-card rounded-2xl p-4 flex items-center justify-between gap-3"
                >
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">
                    {skill.name}
                  </span>
                  <span
                    className={`text-[10px] font-mono-tech px-2 py-0.5 rounded-full border shrink-0 ${LEVEL_STYLES[skill.level]}`}
                  >
                    {skill.level}
                  </span>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Skills;
