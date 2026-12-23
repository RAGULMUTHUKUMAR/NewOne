import React from "react";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiArrowUp,
  FiFileText,
} from "react-icons/fi";
import { PROFILE } from "../data/portfolioData";

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-slate-900/10 dark:border-white/10 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[88rem] mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center sm:items-start gap-1">
          <p className="font-display font-bold text-slate-900 dark:text-white tracking-tight">
            {PROFILE.name}
            <span className="text-orange-500">.</span>
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} {PROFILE.name} · Full-Stack, React
            Native &amp; Software Engineer
          </p>
        </div>

        <div className="flex items-center gap-2">
          {[
            { icon: FiGithub, href: PROFILE.github, label: "GitHub" },
            { icon: FiLinkedin, href: PROFILE.linkedin, label: "LinkedIn" },
            { icon: FiMail, href: `mailto:${PROFILE.email}`, label: "Email" },
            { icon: FiFileText, href: PROFILE.resume, label: "Resume" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={
                  item.href.startsWith("mailto:")
                    ? undefined
                    : "noopener noreferrer"
                }
                aria-label={item.label}
                className="w-9 h-9 rounded-xl surface-card flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-orange-500 hover:border-orange-500/40 transition-colors"
              >
                <Icon size={16} />
              </a>
            );
          })}

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-2 w-9 h-9 rounded-xl bg-orange-500/12 border border-orange-500/25 text-orange-500 hover:bg-orange-500 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <FiArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
