import React, { useEffect, useRef } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";
import { FiSend } from "react-icons/fi";
import {
  motion,
  useAnimation,
  useInView,
  animate,
  stagger,
} from "framer-motion";
import { useParticles } from "../Hooks/useParticles";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const controls = useAnimation();
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: false, amount: 0.1 });

  // Initialize particles
  const particleCanvasRef = useParticles({
    count: 30,
    color: "#F97316", // 241F21
    speed: 0.5,
    size: 2,
    opacity: 0.5,
  });

  // Floating shapes animation
  useEffect(() => {
    if (isInView) {
      animate(
        ".footer-shape",
        { y: [0, -15, 0], opacity: [0.7, 1, 0.7] },
        { duration: 8, repeat: Infinity, ease: "easeInOut" },
      );

      animate(
        ".footer-element",
        { y: [20, 0], opacity: [0, 1] },
        { delay: stagger(0.1), duration: 0.8 },
      );
    }
  }, [isInView]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const socialLinks = [
    {
      icon: <FaGithub size={24} />,
      href: "https://github.com/RAGULMUTHUKUMAR",
      color: "#333",
    },
    {
      icon: <FaLinkedin size={24} />,
      href: "https://www.linkedin.com/in/ragul9360/",
      color: "#0077B5",
    },
    {
      icon: <FaTwitter size={24} />,
      href: "https://twitter.com",
      color: "#1DA1F2",
    },
    {
      icon: <FaEnvelope size={24} />,
      href: "mailto:ragullugar4@gmail.com",
      color: "#241F21",
    },
  ];

  return (
    <footer
      data-aos="fade-up"
      data-aos-duration="1000"
      ref={footerRef}
      className="relative bg-gradient-to-br from-[#f5f3ebee] to-[#e8e5d8ee] text-[#241F21] py-5 px-4 md:px-8 overflow-hidden border-t border-white/10"
      style={{
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      {/* Particle background */}
      <canvas
        ref={particleCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Floating decorative shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="footer-shape absolute top-1/4 left-10 w-40 h-40 rounded-full bg-[#F97316]/10 blur-xl opacity-70"></div>
        <div className="footer-shape absolute bottom-1/3 right-20 w-48 h-48 rounded-full bg-[#241F21]/05 blur-xl opacity-70"></div>
        <div className="footer-shape absolute top-1/2 left-1/4 w-32 h-32 rounded-lg bg-[#F97316]/15 blur-lg opacity-70 rotate-45"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand section */}
          <motion.div
            className="footer-element space-y-6"
            initial={{ y: 20, opacity: 0 }}
            animate={controls}
          >
            <motion.h2
              className="text-3xl font-bold"
              whileHover={{ x: 5 }}
              data-aos="fade-up"
              data-aos-delay="120"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] to-[#FF9A3E]">
                Portfolio
              </span>
            </motion.h2>

            <motion.p
              className="text-[#241F21]/90 text-lg"
              whileHover={{ scale: 1.02 }}
            >
              Crafting digital experiences that matter. Let's build something
              amazing together.
            </motion.p>

            <div className="flex space-x-5">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-all duration-300"
                  whileHover={{
                    y: -5,
                    scale: 1.1,
                    backgroundColor: `${social.color}20`,
                    boxShadow: `0 5px 15px ${social.color}40`,
                  }}
                  whileTap={{ scale: 0.9 }}
                  style={{ color: social.color }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            className="footer-element"
            initial={{ y: 20, opacity: 0 }}
            animate={controls}
          >
            <h3 className="text-xl font-semibold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] to-[#FF9A3E]">
              Explore
            </h3>
            <ul className="space-y-4">
              {["Home", "About", "Projects", "Contact"].map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{
                    x: 10,
                    transition: { type: "spring", stiffness: 300 },
                  }}
                >
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-[#241F21]/90 hover:text-[#F97316] text-lg transition-colors duration-300 flex items-center gap-2"
                  >
                    <motion.span
                      className="inline-block w-2 h-2 rounded-full bg-[#F97316]"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                    />
                    {link}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            className="footer-element"
            initial={{ y: 20, opacity: 0 }}
            animate={controls}
          >
            <h3 className="text-xl font-semibold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] to-[#FF9A3E]">
              Contact
            </h3>
            <div className="space-y-4">
              <motion.div
                className="flex items-start gap-3"
                whileHover={{ y: -3 }}
              >
                <div className="mt-3 w-2 h-2 rounded-full bg-[#F97316] flex-shrink-0"></div>
                <p className="text-[#241F21]/90 text-lg">
                  ragullugar4@gmail.com
                </p>
              </motion.div>
              <motion.div
                className="flex items-start gap-3"
                whileHover={{ y: -3 }}
              >
                <div className="mt-3 w-2 h-2 rounded-full bg-[#F97316] flex-shrink-0"></div>
                <p className="text-[#241F21]/90 text-lg">(+91) 9360787705</p>
              </motion.div>
              <motion.div
                className="flex items-start gap-3"
                whileHover={{ y: -3 }}
              >
                <div className="mt-3 w-2 h-2 rounded-full bg-[#F97316] flex-shrink-0"></div>
                <p className="text-[#241F21]/90 text-lg">
                  Bengaluru, Karnataka
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            className="footer-element"
            initial={{ y: 20, opacity: 0 }}
            animate={controls}
          >
            <h3 className="text-xl font-semibold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] to-[#FF9A3E]">
              Newsletter
            </h3>
            <p className="text-[#241F21]/90 text-lg mb-4">
              Subscribe to get updates on my latest work
            </p>
            <motion.form
              className="space-y-4"
              whileInView={{
                opacity: 1,
                transition: { delay: 0.3 },
              }}
              initial={{ opacity: 0 }}
            >
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-3 rounded-lg bg-white/30 backdrop-blur-sm border border-white/20 focus:border-[#F97316]/50 focus:ring-2 focus:ring-[#F97316]/30 outline-none transition-all duration-300"
              />
              <motion.button
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#F97316] to-[#FF9A3E] text-white px-6 py-3 rounded-lg hover:shadow-lg hover:shadow-[#F97316]/30 transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Subscribe <FiSend />
              </motion.button>
            </motion.form>
          </motion.div>
        </div>

        {/* Copyright section */}
        <motion.div
          className="border-t border-[#241F21]/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-[#241F21]/70 text-center md:text-left">
            © {currentYear} My Portfolio. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-[#241F21]/70 hover:text-[#F97316] transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-[#241F21]/70 hover:text-[#F97316] transition-colors duration-300"
            >
              Terms of Service
            </a>
            <motion.button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-[#241F21]/70 hover:text-[#F97316] transition-colors duration-300 p-2 rounded-full hover:bg-white/20"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaArrowUp />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
