import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { FiSun, FiMoon, FiDownload, FiMenu, FiX } from "react-icons/fi";
import { useTheme } from "../context/useTheme";
import { PROFILE } from "../data/portfolioData";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    NAV_LINKS.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 pointer-events-none">
        <div
            className={`max-w-[88rem] mx-auto pointer-events-auto rounded-2xl transition-all duration-300 glass-nav ${
            scrolled ? "shadow-lg shadow-black/10 dark:shadow-black/40" : ""
          }`}
        >
          <div className="flex items-center justify-between h-14 px-4 sm:px-5">
            {/* Brand */}
            <a
              href="#home"
              className="flex items-center gap-2.5 font-display font-bold tracking-tight text-slate-900 dark:text-white"
            >
              <img
                src={PROFILE.profileImg}
                alt={PROFILE.name}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-orange-500/60 shadow-sm"
              />
              <span className="hidden sm:inline text-sm font-semibold">
                {PROFILE.name}
                <span className="text-orange-500">.</span>
              </span>
            </a>

            {/* Desktop Nav Links with Scroll-Spy Pill */}
            <nav
              className="hidden lg:flex items-center gap-1"
              aria-label="Primary"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    className={`relative isolate px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      isActive
                        ? "text-orange-600 dark:text-orange-400"
                        : "text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-lg bg-orange-500/12 dark:bg-orange-500/15 border border-orange-500/25 z-0"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </a>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                aria-label="Toggle color theme"
                className="w-9 h-9 rounded-xl flex items-center justify-center border border-slate-900/10 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:border-orange-500/40 hover:text-orange-500 transition-colors cursor-pointer"
              >
                {theme === "dark" ? <FiSun size={16} /> : <FiMoon size={16} />}
              </button>

              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold transition-colors shadow-sm shadow-orange-500/25"
              >
                <FiDownload size={13} />
                Resume
              </a>

              <button
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle menu"
                className="lg:hidden w-9 h-9 rounded-xl flex items-center justify-center border border-slate-900/10 dark:border-white/10 text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                {mobileOpen ? <FiX size={18} /> : <FiMenu size={18} />}
              </button>
            </div>
          </div>

          {/* Scroll Progress Bar */}
          <motion.div
            style={{ scaleX }}
            className="h-[2px] origin-left bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600 rounded-b-2xl"
          />
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden max-w-[88rem] mx-auto mt-2 p-3 rounded-2xl glass-nav pointer-events-auto shadow-xl"
            >
              <nav className="grid grid-cols-2 gap-1.5">
                {NAV_LINKS.map((link) => {
                  const isActive = activeId === link.id;
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={handleLinkClick}
                      className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-orange-500/15 text-orange-500"
                          : "text-slate-700 dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/5"
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </nav>
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="mt-2.5 flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-orange-500 text-white text-sm font-semibold"
              >
                <FiDownload size={15} />
                Download Resume
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Navbar;
