// ✅ FIXED — Logos scattered naturally EVERYWHERE including center
import React, { useState } from "react";
import { Typewriter } from "react-simple-typewriter";
import { motion, AnimatePresence } from "framer-motion";
import { FiDownload, FiArrowRight } from "react-icons/fi";
import Resume from "../../assets/Resume/RAGUL_M.pdf";
import { useParticles } from "../Hooks/useParticles";

import reactLogo from "../../assets/images/reactjs.png";
import tailwindLogo from "../../assets/images/tailwind.png";
import javascriptLogo from "../../assets/images/javascript.jpg";
import htmlLogo from "../../assets/images/html5.png";
import cssLogo from "../../assets/images/css-3.png";
import nodeLogo from "../../assets/images/nodejs.png";
import mongodbLogo from "../../assets/images/mongodb.png";
import gitLogo from "../../assets/images/git.png";
import figmaLogo from "../../assets/images/figma1.png";
import DockerLogo from "../../assets/images/Docker.png";
import swaggerLogo from "../../assets/images/swagger.png";
import ReactNativeLogo from "../../assets/images/ReactNtive.png";
import BLELogo from "../../assets/images/Ble.jpeg";
import NFCLogo from "../../assets/images/nfc.jpeg";
import GolangLogo from "../../assets/images/golang.png";
import androidLogo from "../../assets/images/android.png";
import RestApiLogo from "../../assets/images/RestApi.png";
import ExpressLogo from "../../assets/images/express-js.png";

const skillBubbles = [
  { name: "React.js", logo: reactLogo, size: 52 },
  { name: "React Native", logo: ReactNativeLogo, size: 52 },
  { name: "JavaScript", logo: javascriptLogo, size: 52 },
  { name: "Node.js", logo: nodeLogo, size: 48 },
  { name: "Tailwind CSS", logo: tailwindLogo, size: 44 },
  { name: "MongoDB", logo: mongodbLogo, size: 69 },
  { name: "Figma", logo: figmaLogo, size: 42 },
  { name: "Git", logo: gitLogo, size: 50 },
  { name: "Docker", logo: DockerLogo, size: 69 },
  { name: "BLE", logo: BLELogo, size: 70 },
  { name: "NFC", logo: NFCLogo, size: 38 },
  { name: "Golang", logo: GolangLogo, size: 60 },
  { name: "HTML", logo: htmlLogo, size: 38 },
  { name: "CSS", logo: cssLogo, size: 38 },
  { name: "REST APIs", logo: RestApiLogo, size: 70 },
  { name: "Express.js", logo: ExpressLogo, size: 40 },
  { name: "Swagger", logo: swaggerLogo, size: 69 },
  { name: "Android", logo: androidLogo, size: 60 },
];

// ── Naturally scattered across FULL page — like stars ────────────────────────
// No strict zones — just spread nicely so nothing clusters together
const positions = [
  { top: "5%", left: "8%" }, //  1 React.js       — top left
  { top: "8%", left: "38%" }, //  2 React Native   — top center-left
  { top: "4%", left: "62%" }, //  3 JavaScript     — top center-right
  { top: "6%", left: "88%" }, //  4 Node.js        — top right
  { top: "18%", left: "22%" }, //  5 Tailwind CSS   — upper left-center
  { top: "15%", left: "75%" }, //  6 MongoDB        — upper right-center
  { top: "28%", left: "5%" }, //  7 Figma          — mid left
  { top: "32%", left: "48%" }, //  8 Git            — mid center
  { top: "25%", left: "90%" }, //  9 Docker         — mid right
  { top: "45%", left: "14%" }, // 10 BLE            — center left
  { top: "42%", left: "82%" }, // 11 NFC            — center right
  { top: "55%", left: "30%" }, // 12 Golang         — center-low left
  { top: "58%", left: "65%" }, // 13 HTML           — center-low right
  { top: "65%", left: "6%" }, // 14 CSS            — lower left
  { top: "62%", left: "92%" }, // 15 REST APIs      — lower right
  { top: "72%", left: "42%" }, // 16 Express.js     — lower center
  { top: "80%", left: "18%" }, // 17 Swagger        — bottom left-center
  { top: "82%", left: "72%" }, // 18 Android        — bottom right-center
];

// ── Single bubble ─────────────────────────────────────────────────────────────
const SkillBubble = ({ skill, pos, index }) => {
  const [hovered, setHovered] = useState(false);

  const yAmp = 10 + (index % 12);
  const xAmp = 8 + (index % 9);
  const yDur = 3.5 + (index % 5);
  const xDur = 4.5 + (index % 4);
  const delay = index * 0.2;

  return (
    <motion.div
      className="absolute pointer-events-auto"
      style={{
        top: pos.top,
        left: pos.left,
        transform: "translate(-50%, -50%)",
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -yAmp, 0, yAmp, 0],
        x: [0, xAmp, 0, -xAmp, 0],
      }}
      transition={{
        opacity: { duration: 0.6, delay },
        scale: { duration: 0.6, delay, type: "spring", stiffness: 180 },
        y: {
          duration: yDur,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
          repeatType: "loop",
        },
        x: {
          duration: xDur,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
          repeatType: "loop",
        },
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        whileHover={{ scale: 1.3 }}
        transition={{ type: "spring", stiffness: 300, damping: 18 }}
        className="relative cursor-pointer"
      >
        {/* Orange glow */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(249,115,22,0.4) 0%, transparent 70%)",
          }}
          animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1.8 : 0.8 }}
          transition={{ duration: 0.25 }}
        />

        {/* Bubble */}
        <div
          className="rounded-full flex items-center justify-center"
          style={{
            width: skill.size,
            height: skill.size,
            background: "rgba(255,255,255,0.55)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            border: hovered
              ? "1.5px solid rgba(249,115,22,0.55)"
              : "1.5px solid rgba(255,255,255,0.5)",
            boxShadow: hovered
              ? "0 0 18px rgba(249,115,22,0.35), 0 4px 16px rgba(0,0,0,0.08)"
              : "0 4px 14px rgba(0,0,0,0.06)",
            transition: "box-shadow 0.25s, border 0.25s",
          }}
        >
          <img
            src={skill.logo}
            alt={skill.name}
            className="object-contain rounded-sm"
            style={{ width: skill.size * 0.52, height: skill.size * 0.52 }}
          />
        </div>

        {/* Tooltip */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, y: 4, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.85 }}
              transition={{ duration: 0.16 }}
              className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap pointer-events-none z-50"
            >
              <span className="text-[10px] font-semibold text-gray-700 bg-white/95 px-2 py-0.5 rounded-full shadow border border-orange-100">
                {skill.name}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

// ── MAIN ─────────────────────────────────────────────────────────────────────
const Home = () => {
  const handleDownload = () => window.open(Resume, "_blank");

  const particleConfig = {
    count: window.innerWidth < 768 ? 50 : 70,
    size: 3,
    speed: 1,
    opacity: 0.5,
    color: "#f97316",
  };
  const canvasRef = useParticles(particleConfig);

  return (
    <section
      id="home"
      data-aos="fade-up"
      data-aos-duration="1100"
      className="relative w-full min-h-screen flex items-center justify-center px-4 sm:px-8 overflow-hidden bg-gradient-to-br from-[#f5f3ebee] to-[#e8e5d8ee]"
    >
      {/* LAYER 1 — orange dot particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 1 }}
      />

      {/* LAYER 2 — skill logos scattered everywhere */}
      <div className="absolute inset-0 w-full h-full" style={{ zIndex: 2 }}>
        {skillBubbles.map((skill, index) => (
          <SkillBubble
            key={skill.name}
            skill={skill}
            pos={positions[index]}
            index={index}
          />
        ))}
      </div>

      {/* LAYER 3 — stronger center vignette so text is always readable */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 3,
          background: [
            // Strong cream fog in center — text area clear
            "radial-gradient(ellipse 50% 48% at 50% 50%, rgba(245,243,235,0.82) 0%, rgba(245,243,235,0.4) 55%, transparent 100%)",
          ].join(", "),
        }}
      />

      {/* LAYER 4 — main content */}
      <div
        className="max-w-6xl mx-auto relative text-center px-4"
        style={{ zIndex: 4 }}
        data-aos="zoom-in"
        data-aos-duration="1100"
      >
        <div data-aos="fade-up" data-aos-delay="120" className="mb-6 sm:mb-8">
          <h1
            data-aos="fade-up"
            data-aos-delay="120"
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-800 mb-3 sm:mb-4"
          >
            Hello, I'm{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-600">
              Ragul M
            </span>
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-orange-400 to-amber-500 mx-auto rounded-full" />
        </div>

        <div
          data-aos="fade-up"
          data-aos-delay="220"
          className="inline-block backdrop-blur-sm bg-white/30 rounded-xl px-4 py-2 sm:px-6 sm:py-3 mb-6 sm:mb-8 border border-orange-100/20 shadow-lg"
        >
          <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-gray-700">
            <Typewriter
              words={[
                "Full-Stack Developer",
                "React Native Developer",
                "IoT & BLE Specialist",
                "React.js Developer",
                "UI/UX Designer",
              ]}
              loop={true}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={2000}
            />
          </h2>
        </div>

        <div
          data-aos="fade-up"
          data-aos-delay="320"
          className="max-w-2xl mx-auto mb-8 sm:mb-10"
        >
          <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed">
            I specialize in building responsive, high-performance web
            applications with modern tech stacks, focusing on clean code and
            intuitive user experiences.
          </p>
        </div>

        <div
          data-aos="fade-up"
          data-aos-delay="420"
          className="flex flex-wrap justify-center gap-3 mb-8"
        >
          {[
            { label: "Years Experience", value: "2+" },
            { label: "Production Apps", value: "3" },
            { label: "Technologies", value: "18" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-2 bg-white/60 backdrop-blur-sm border border-orange-100 rounded-full px-4 py-2 shadow-sm"
            >
              <span className="text-base font-bold text-orange-500">
                {stat.value}
              </span>
              <span className="text-xs text-gray-500">{stat.label}</span>
            </div>
          ))}
        </div>

        <div
          data-aos="fade-up"
          data-aos-delay="520"
          className="flex flex-wrap justify-center gap-3 sm:gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 sm:px-6 sm:py-3 bg-gradient-to-r from-orange-500 to-amber-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all text-sm sm:text-base"
          >
            <FiDownload className="w-4 h-4 sm:w-5 sm:h-5" />
            Download Resume
          </motion.button>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#projects"
            className="flex items-center gap-2 px-4 py-2 sm:px-6 sm:py-3 text-orange-500 font-semibold rounded-lg border-2 border-orange-500 hover:bg-orange-50/50 transition-all text-sm sm:text-base"
          >
            View Projects
            <FiArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </motion.a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        data-aos="fade-up"
        data-aos-delay="700"
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        style={{ zIndex: 4 }}
      >
        <div className="animate-bounce flex flex-col items-center">
          <span className="text-xs text-gray-500 mb-1">Scroll Down</span>
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-gray-400 rounded-full mt-1"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
