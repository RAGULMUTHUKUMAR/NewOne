// About.jsx - Added more natural circles
import React from "react";
import Education from "./Education";
import Experience from "./Experience";
import { motion } from "framer-motion";
import {
  FiMapPin,
  FiMail,
  FiPhone,
  FiBriefcase,
  FiCalendar,
  FiUser,
} from "react-icons/fi";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

const About = () => {
  const quickFacts = [
    {
      icon: <FiMapPin size={18} />,
      label: "Location",
      value: "Bangalore, Karnataka",
    },
    { icon: <FiCalendar size={18} />, label: "Batch", value: "2023 — BE ECE" },
    { icon: <FiBriefcase size={18} />, label: "Experience", value: "2+ Years" },
    {
      icon: <FiMail size={18} />,
      label: "Email",
      value: "ragullugar4@gmail.com",
      href: "mailto:ragullugar4@gmail.com",
    },
    {
      icon: <FiPhone size={18} />,
      label: "Phone",
      value: "+91 9360787705",
      href: "tel:+919360787705",
    },
    {
      icon: <FiUser size={18} />,
      label: "Status",
      value: "Open to opportunities",
      highlight: true,
    },
  ];

  // UNIFIED BACKGROUND ELEMENTS - Natural floating blobs (9 elements for better distribution)
  const unifiedBgElements = [
    // Large background elements
    {
      size: 350,
      top: "-8%",
      left: "-12%",
      duration: 28,
      delay: 0,
      opacity: 0.2,
    },
    {
      size: 320,
      bottom: "-5%",
      right: "-10%",
      duration: 25,
      delay: 3,
      opacity: 0.18,
    },

    // Medium elements spreading naturally
    {
      size: 250,
      top: "15%",
      right: "-5%",
      duration: 22,
      delay: 1.5,
      opacity: 0.22,
    },
    {
      size: 220,
      bottom: "20%",
      left: "-8%",
      duration: 20,
      delay: 4,
      opacity: 0.2,
    },
    {
      size: 200,
      top: "40%",
      left: "10%",
      duration: 18,
      delay: 2,
      opacity: 0.15,
    },
    {
      size: 180,
      bottom: "45%",
      right: "5%",
      duration: 19,
      delay: 3.5,
      opacity: 0.17,
    },

    // Smaller accent elements
    {
      size: 140,
      top: "65%",
      left: "25%",
      duration: 16,
      delay: 5,
      opacity: 0.12,
    },
    {
      size: 130,
      top: "25%",
      left: "60%",
      duration: 17,
      delay: 2.5,
      opacity: 0.14,
    },
    {
      size: 120,
      bottom: "15%",
      right: "30%",
      duration: 15,
      delay: 4.5,
      opacity: 0.13,
    },
    {
      size: 100,
      top: "80%",
      left: "45%",
      duration: 14,
      delay: 1,
      opacity: 0.1,
    },
    {
      size: 90,
      bottom: "60%",
      left: "75%",
      duration: 13,
      delay: 5.5,
      opacity: 0.11,
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
    hover: {
      scale: 1.02,
      transition: { duration: 0.3, ease: "easeInOut" },
    },
  };

  const factItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
    },
    hover: {
      x: 8,
      transition: { duration: 0.2, ease: "easeInOut" },
    },
  };

  const iconVariants = {
    hover: {
      rotate: [0, -10, 10, -5, 5, 0],
      scale: 1.2,
      transition: { duration: 0.5, ease: "easeInOut" },
    },
  };

  return (
    <div
      id="about"
      data-aos="fade-up"
      data-aos-duration="1000"
      className="w-full py-12 md:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      style={{ backgroundColor: "#F5F3EB" }}
    >
      {/* UNIFIED ANIMATED BACKGROUND - Natural organic circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {unifiedBgElements.map((el, index) => (
          <motion.div
            key={index}
            className="absolute rounded-full bg-gradient-to-br from-[#f97316] to-[#f97316]/30"
            style={{
              width: `${el.size}px`,
              height: `${el.size}px`,
              top: el.top,
              left: el.left,
              right: el.right,
              bottom: el.bottom,
              opacity: el.opacity,
            }}
            animate={{
              x: [0, 35, -25, 20, 0],
              y: [0, -25, 30, -20, 0],
              scale: [1, 1.12, 0.92, 1.08, 1],
              rotate: [0, 6, -4, 5, 0],
            }}
            transition={{
              duration: el.duration,
              delay: el.delay,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div
          className="text-center mb-12 md:mb-10"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <p className="text-xs font-bold tracking-[0.25em] uppercase text-[#f97316] mb-3">
            Get to know me
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#f97316]"
            data-aos="fade-up"
            data-aos-delay="180"
          >
            About Me
          </h2>
        </div>

        {/* About Me Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {/* Bio Section */}
          <motion.div
            variants={fadeUp}
            custom={0}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-2"
          >
            <div className="rounded-2xl p-6 md:p-8 h-full">
              <div className="space-y-5">
                <p className="text-lg text-gray-700 leading-relaxed">
                  I'm{" "}
                  <span className="font-semibold text-gray-900">Ragul M</span>,
                  a Full Stack Developer from Ariyalur, Tamil Nadu, currently
                  based in Bangalore. I graduated with a B.E. in Electronics &
                  Communication Engineering from University College of
                  Engineering, Tindivanam (2023).
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Over the past 2+ years I've shipped production apps in
                  enterprise IoT environments — building a LoRaWAN network
                  server console, a BLE OTA firmware updater, and an NFC meter
                  reading app. I love the challenge of turning complex hardware
                  requirements into clean, reliable mobile and web interfaces.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Before going full-stack, I cleared the{" "}
                  <span className="font-medium text-gray-800">
                    TCS NQT at 75.34%
                  </span>{" "}
                  and attended an Embedded Systems workshop at{" "}
                  <span className="font-medium text-gray-800">
                    IIT Research Park, Chennai
                  </span>{" "}
                  — which sparked my interest in IoT development.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Right now I'm actively looking for my next role — SDE / React
                  Native / Full Stack — targeting high-impact product teams.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Quick Facts Card */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-1"
          >
            <motion.div className="rounded-2xl p-6 md:p-8 h-full shadow-2xl">
              <motion.div
                className="flex items-center mb-6"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div
                  className="w-8 h-8 rounded-full bg-[#f97316]/20 flex items-center justify-center mr-3"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                  <FiUser className="text-[#f97316]" size={16} />
                </motion.div>
                <h3 className="text-xl font-bold text-gray-800">Quick Facts</h3>
              </motion.div>

              <div className="space-y-5">
                {quickFacts.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    variants={factItemVariants}
                    custom={idx}
                    whileHover="hover"
                    className="flex items-start gap-3 group cursor-pointer"
                  >
                    <motion.span
                      variants={iconVariants}
                      whileHover="hover"
                      className="text-[#f97316] mt-0.5 inline-block"
                    >
                      {item.icon}
                    </motion.span>
                    <div>
                      <p className="text-xs text-gray-500 font-medium uppercase tracking-wide leading-none mb-1">
                        {item.label}
                      </p>
                      {item.href ? (
                        <motion.a
                          href={item.href}
                          className="text-sm text-gray-700 font-medium hover:text-[#f97316] transition-colors inline-block"
                          whileHover={{ x: 5 }}
                          transition={{ duration: 0.2 }}
                        >
                          {item.value}
                        </motion.a>
                      ) : (
                        <motion.p
                          className={`text-sm font-medium ${item.highlight ? "text-green-600" : "text-gray-700"}`}
                          whileHover={{ x: 5 }}
                          transition={{ duration: 0.2 }}
                        >
                          {item.value}
                        </motion.p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Education Component */}
        <Education />

        {/* Experience Component */}
        <Experience />
      </div>
    </div>
  );
};

export default About;
