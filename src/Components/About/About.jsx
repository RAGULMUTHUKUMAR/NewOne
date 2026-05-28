import React from "react";
import Education from "./Education";
import Experience from "./Experience";
import Skills from "./Skills";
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
  // Quick facts data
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

  // Animation variants for the entire card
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
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  // Animation variants for individual fact items
  const factItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    hover: {
      x: 8,
      transition: {
        duration: 0.2,
        ease: "easeInOut",
      },
    },
  };

  // Icon animation variants
  const iconVariants = {
    hover: {
      rotate: [0, -10, 10, -5, 5, 0],
      scale: 1.2,
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div
      id="about"
      className="w-full py-12 md:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      style={{ backgroundColor: "#F5F3EB" }}
    >
      {/* Decorative elements - matching Experience component */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
          className="absolute top-1/4 -left-20 w-64 h-64 rounded-full opacity-10 blur-xl"
          style={{ backgroundColor: "#f97316" }}
        />
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
          className="absolute bottom-1/3 -right-20 w-72 h-72 rounded-full opacity-10 blur-xl"
          style={{ backgroundColor: "#f97316" }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header - exactly matching Experience component style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-12 md:mb-10"
        >
          <p className="text-xs font-bold tracking-[0.25em] uppercase text-[#f97316] mb-3">
            Get to know me
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#f97316]">
            About Me
          </h2>
        </motion.div>

        {/* About Me Content Grid - Bio + Quick Facts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {/* Bio Section - with glass effect */}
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

          {/* Quick Facts Card - with professional animations */}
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
                  className="w-8 h-8 rounded-full bg-[#f97316]/10 flex items-center justify-center mr-3"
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

        {/* Skills, Education, Experience Components */}
        <div className="space-y-8">
          <Skills />
          <Education />
          <Experience />
        </div>
      </div>
    </div>
  );
};

export default About;
