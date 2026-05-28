import React from "react";
import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";
import { FiDownload, FiArrowRight } from "react-icons/fi";
import Resume from "../../assets/Resume/M RAGUL_Full-StackDeveloper.pdf";
import { useParticles } from "../Hooks/useParticles";

const Home = () => {
  const handleDownload = () => {
    window.open(Resume, "_blank");
  };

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
      className="relative w-full min-h-screen flex items-center justify-center px-4 sm:px-8 overflow-hidden bg-gradient-to-br from-[#f5f3ebee] to-[#e8e5d8ee]"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* === Main Content === */}
      <div className="max-w-6xl mx-auto relative z-10 text-center px-4">
        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 sm:mb-8"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-800 mb-3 sm:mb-4">
            Hello, I'm{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-600">
              Ragul M
            </span>
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-orange-400 to-amber-500 mx-auto rounded-full" />
        </motion.div>

        {/* Typewriter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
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
        </motion.div>

        {/* Description — updated to reflect real experience */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="max-w-2xl mx-auto mb-8 sm:mb-10"
        >
          <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed">
            2+ years building production-grade web & mobile apps — enterprise
            IoT platforms, BLE firmware tools, NFC meter apps, and scalable
            React.js dashboards. I turn complex requirements into clean, fast,
            and reliable software.
          </p>
        </motion.div>

        {/* Stat pills */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.75 }}
          className="flex flex-wrap justify-center gap-3 mb-8"
        >
          {[
            { label: "Years Experience", value: "2+" },
            { label: "Production Apps", value: "3" },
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
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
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
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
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
      </motion.div>
    </section>
  );
};

export default Home;
