import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiChevronRight, FiChevronDown } from "react-icons/fi";

const Experience = () => {
  const [activeTab, setActiveTab] = useState(0);

  const experiences = [
    {
      company: "ClodPi Labs",
      role: "Associate Software Engineer",
      period: "Jul 2024 - Present · 11 mos",
      location: "Bengaluru, Karnataka, India · On-site",
      description: [
        "Front-End Development using modern JavaScript frameworks",
        "Building scalable web applications with React ecosystem",
        "Collaborating with cross-functional teams to deliver high-quality products",
      ],
      skills: [
        "JavaScript",
        "React",
        "React Native",
        "Go",
        "REST APIs",
        "UI/UX",
        "Git",
      ],
      type: "Full-time",
    },
    {
      company: "VPRS SOLUTIONS",
      role: "UI/UX Designer",
      period: "Feb 2024 - Jun 2024 · 5 mos",
      location: "India · On-site",
      description: [
        "Specialized in Figma to create intuitive and visually appealing designs",
        "Conducted user research, wireframing, and prototyping",
        "Tested designs to ensure optimal usability and user experience",
      ],
      skills: [
        "Figma",
        "UI/UX",
        "Color Theory",
        "Prototyping",
        "User Research",
      ],
      type: "Full-time",
    },
    {
      company: "Error Makes Clever",
      role: "MERN Stack Training",
      period: "Jul 2023 - Oct 2023 · 4 mos",
      location: "On-site",
      description: [
        "Built full-stack applications using MongoDB, Express, React, and Node.js",
        "Developed expertise in RESTful API integration and authentication",
        "Learned deployment strategies for modern web applications",
      ],
      skills: ["MongoDB", "Express.js", "React", "Node.js", "REST APIs"],
      type: "Training Course",
    },
    {
      company: "Self Employed",
      role: "Freelance Web Developer",
      period: "May 2023 - Jul 2023 · 3 mos",
      location: "Remote",
      description: [
        "Designed and developed websites using HTML, CSS, and Tailwind CSS",
        "Created responsive, user-friendly interfaces",
        "Delivered projects tailored to client needs and specifications",
      ],
      skills: ["HTML", "CSS", "Tailwind CSS", "Responsive Design"],
      type: "Part-time",
    },
  ];

  return (
    <section
      className="w-full py-12 md:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden mt-10"
      style={{
        backgroundColor: "#F5F3EB",
      }}
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
          className="absolute top-1/4 -left-20 w-64 h-64 rounded-full opacity-10 blur-xl"
          style={{ backgroundColor: "#f97316" }}
        ></motion.div>
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
          className="absolute bottom-1/3 -right-20 w-72 h-72 rounded-full opacity-10 blur-xl"
          style={{ backgroundColor: "#f97316" }}
        ></motion.div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-[#f97316]">
            Professional Journey
          </h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg max-w-2xl mx-auto text-gray-700"
          >
            My work experience and education background
          </motion.p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Mobile dropdown */}
          <div className="lg:hidden relative w-full">
            <motion.div whileTap={{ scale: 0.98 }} className="relative">
              <select
                onChange={(e) => setActiveTab(Number(e.target.value))}
                value={activeTab}
                className="w-full p-4 pl-5 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-[#f97316]/50 text-gray-800 bg-white/80 backdrop-blur-sm border border-white/30 shadow-sm"
              >
                {experiences.map((exp, index) => (
                  <option key={index} value={index}>
                    {exp.company}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <FiChevronDown className="text-gray-700" size={20} />
              </div>
            </motion.div>
          </div>

          {/* Desktop tabs */}
          <div className="hidden lg:flex lg:flex-col lg:w-1/4 xl:w-1/3 justify-between">
            {experiences.map((exp, index) => (
              <motion.button
                key={index}
                whileHover={{
                  scale: 1.02,
                  backgroundColor: "rgba(255, 255, 255, 0.5)",
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(index)}
                className={`px-5 py-3 text-left rounded-xl transition-all duration-300 border-l-4 font-medium ${
                  activeTab === index
                    ? "bg-white/60 border-[#f97316] text-gray-900"
                    : "bg-white/30 border-transparent text-gray-700"
                }`}
                style={{
                  backdropFilter: "blur(8px)",
                  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span>{exp.company}</span>
                  {activeTab === index && <FiChevronRight className="ml-2" />}
                </div>
                <div className="text-sm font-normal mt-1">{exp.role}</div>
              </motion.button>
            ))}
          </div>

          {/* Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full lg:w-2/3 xl:w-3/4 rounded-2xl p-6 md:p-8"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.6)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.4)",
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
            }}
          >
            <div className="flex flex-col md:flex-row justify-between gap-6 mb-8">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-3 text-gray-900">
                  {experiences[activeTab].role}
                </h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <motion.span
                    whileHover={{ scale: 1.05 }}
                    className="px-3 py-1 rounded-full text-sm font-medium bg-[#f97316] text-white"
                  >
                    {experiences[activeTab].company}
                  </motion.span>
                  <span className="text-sm text-gray-600">
                    {experiences[activeTab].type}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <motion.div className="flex items-center" whileHover={{ x: 5 }}>
                  <svg
                    className="w-5 h-5 mr-2 text-[#f97316]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span className="text-sm text-gray-600">
                    {experiences[activeTab].period}
                  </span>
                </motion.div>
                <motion.div className="flex items-center" whileHover={{ x: 5 }}>
                  <svg
                    className="w-5 h-5 mr-2 text-[#f97316]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span className="text-sm text-gray-600">
                    {experiences[activeTab].location}
                  </span>
                </motion.div>
              </div>
            </div>

            <div className="mb-10">
              <h4 className="text-xl font-bold mb-5 flex items-center text-gray-800">
                <span className="inline-block mr-2 text-[#f97316]">▸</span>
                Responsibilities
              </h4>
              <ul className="space-y-3">
                {experiences[activeTab].description.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start"
                  >
                    <span className="mr-3 mt-1 text-xs text-[#f97316]">▸</span>
                    <span className="text-base leading-relaxed text-gray-700">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-5 text-gray-800">
                Skills & Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {experiences[activeTab].skills.map((skill, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{
                      y: -3,
                      backgroundColor: "#f97316",
                      color: "white",
                    }}
                    className="px-3 py-1.5 rounded-lg text-sm font-medium bg-white/70 text-gray-700 border border-white/50 shadow-sm"
                    style={{
                      backdropFilter: "blur(4px)",
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
