import React from "react";
import { motion } from "framer-motion";
import {
  FiAward,
  FiBookOpen,
  FiExternalLink,
  FiCalendar,
} from "react-icons/fi";
import { EDUCATION, CERTIFICATIONS } from "../data/portfolioData";

const Credentials = () => {
  return (
    <section id="credentials" className="relative min-h-[85vh] py-24 sm:py-28 px-4 sm:px-6 lg:px-8 flex items-center">
      <div className="max-w-[88rem] mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <p className="text-xs font-mono-tech uppercase tracking-[0.22em] text-orange-500 mb-2">
            05 / Credentials
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Education &amp; certifications.
          </h2>
        </motion.div>

        <div className="space-y-10">
          <div>
            <h3 className="text-sm font-mono-tech uppercase tracking-wider text-slate-500 flex items-center gap-2 mb-4">
              <FiBookOpen className="text-orange-500" /> Education
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
              {EDUCATION.map((item, idx) => (
                <motion.div
                  key={item.degree}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="surface-card rounded-2xl p-5 min-h-[190px] flex flex-col"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono-tech text-orange-600 dark:text-orange-400">
                      {item.period}
                    </span>
                    <span className="text-[11px] font-mono-tech px-2 py-0.5 rounded-full bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                      {item.score}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {item.degree}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    {item.institution}
                  </p>
                  {item.note && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-auto pt-4 border-t border-slate-900/8 dark:border-white/8">
                      {item.note}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-mono-tech uppercase tracking-wider text-slate-500 flex items-center gap-2 mb-4">
              <FiAward className="text-orange-500" /> Verified Certifications
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="surface-card rounded-2xl p-5 sm:p-6 min-h-[220px] flex flex-col"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-mono-tech uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-orange-500/12 text-orange-600 dark:text-orange-400 border border-orange-500/25">
                        {cert.tag}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-mono-tech text-slate-500">
                        <FiCalendar size={12} /> {cert.date}
                      </span>
                    </div>
                    {cert.previewImg && (
                      <a
                        href={cert.file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 w-20 h-14 rounded-lg overflow-hidden border border-slate-900/10 dark:border-white/10 bg-black"
                      >
                        <img
                          src={cert.previewImg}
                          alt={cert.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </a>
                    )}
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                    {cert.title}
                  </h4>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">
                    Issued by {cert.issuer}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-3 flex-1">
                    {cert.description}
                  </p>
                  <a
                    href={cert.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-orange-500/30 bg-orange-500/10 hover:bg-orange-500 text-orange-600 dark:text-orange-300 hover:text-white text-xs font-semibold transition-all"
                  >
                    {cert.actionLabel || "View PDF"} <FiExternalLink size={14} />
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Credentials;
