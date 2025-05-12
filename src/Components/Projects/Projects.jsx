import React from "react";
import { FiGithub, FiExternalLink, FiDownload } from "react-icons/fi";
import { motion } from "framer-motion";
import Data from "../../utils/Data";

const Projects = () => {
  // Filter projects by category
  const webDesignProjects = Data.filter(
    (project) => project.Category === "webdesign"
  );
  const uiuxProjects = Data.filter(
    (project) => project.Category === "uiuxdesign"
  );
  const mobileProjects = Data.filter(
    (project) => project.Category === "mobileApp"
  );

  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  // Project categories with icons and colors
  const categoryStyles = {
    webdesign: {
      color: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-100",
      label: "Web Development",
      icon: "🌐",
    },
    uiuxdesign: {
      color: "text-purple-600",
      bg: "bg-purple-50",
      border: "border-purple-100",
      label: "UI/UX Design",
      icon: "🎨",
    },
    mobileApp: {
      color: "text-green-600",
      bg: "bg-green-50",
      border: "border-green-100",
      label: "Mobile App",
      icon: "📱",
    },
  };

  return (
    <section id="projects" className="py-24 px-4 sm:px-8 lg:px-16 bg-[#F5F3EB]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-50px" }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#f97316] mb-4">
            My Projects
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            A curated collection of my work across web development, mobile
            applications, and UI/UX design.
          </p>
        </motion.div>

        {/* Featured Projects Grid */}
        <div className="mb-28">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-2xl sm:text-3xl font-bold text-gray-900 mb-10 relative pl-8 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-6 before:h-1 before:bg-[#f97316]"
          >
            Featured Work
          </motion.h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Project 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#F5F3EB] to-[#f97316]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative h-full flex flex-col">
                <div className="p-8 flex-1">
                  <div className="flex justify-between items-start mb-6">
                    <span className="inline-flex items-center px-4 py-2 text-sm font-semibold text-[#f97316] bg-[#f97316]/10 rounded-full">
                      Academic Project
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                    Two-Factor Authentication System
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Secure e-voting system implementing two-factor
                    authentication to ensure vote validity and prevent fraud
                    with Python backend.
                  </p>
                  <div className="flex flex-wrap gap-3 mb-8">
                    <span className="text-sm px-4 py-2 bg-gray-100 rounded-full text-gray-700">
                      Python
                    </span>
                    <span className="text-sm px-4 py-2 bg-gray-100 rounded-full text-gray-700">
                      Authentication
                    </span>
                    <span className="text-sm px-4 py-2 bg-gray-100 rounded-full text-gray-700">
                      Security
                    </span>
                  </div>
                </div>
                <div className="px-8 py-6 bg-gray-50 border-t border-gray-100/50 flex justify-between items-center">
                  <span className="text-sm text-gray-500">
                    University Project
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Project 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#F5F3EB] to-[#f97316]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative h-full flex flex-col">
                <div className="p-8 flex-1">
                  <div className="flex justify-between items-start mb-6">
                    <span className="inline-flex items-center px-4 py-2 text-sm font-semibold text-green-600 bg-green-50 rounded-full">
                      Mobile Development
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                    BLE Reader & Writer
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Android-platform mobile app to scan, connect, and
                    communicate with BLE devices using React Native and
                    react-native-ble-plx.
                  </p>
                  <div className="flex flex-wrap gap-3 mb-8">
                    <span className="text-sm px-4 py-2 bg-gray-100 rounded-full text-gray-700">
                      React Native
                    </span>
                    <span className="text-sm px-4 py-2 bg-gray-100 rounded-full text-gray-700">
                      Bluetooth
                    </span>
                    <span className="text-sm px-4 py-2 bg-gray-100 rounded-full text-gray-700">
                      Mobile
                    </span>
                  </div>
                </div>
                <div className="px-8 py-6 bg-gray-50 border-t border-gray-100/50 flex justify-between items-center">
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href="https://github.com/RAGULMUTHUKUMAR/BleApp.git"
                    className="text-sm px-5 py-2.5 bg-gray-100 text-gray-700 rounded-xl hover:shadow-md transition-all font-medium"
                  >
                    View Code
                  </motion.a>
                  {/* <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href="#"
                      className="text-sm px-5 py-2.5 bg-[#f97316] text-white rounded-xl hover:shadow-md transition-all font-medium"
                    >
                      Live Demo
                    </motion.a> */}
                </div>
              </div>
            </motion.div>

            {/* AWS Landing Zone Project */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#F5F3EB] to-[#f97316]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative h-full flex flex-col">
                <div className="p-8 flex-1">
                  <div className="flex justify-between items-start mb-6">
                    <span className="inline-flex items-center px-4 py-2 text-sm font-semibold text-green-600 bg-green-50 rounded-full">
                      Cloud Infrastructure
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                    AWS Landing Zone Setup
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Configuring a secure AWS Landing Zone using AWS and
                    Terraform. Implementing IAM roles, guardrails, VPC
                    networking, and automating infrastructure provisioning with
                    CloudWatch integration.
                  </p>
                  <div className="flex flex-wrap gap-3 mb-8">
                    <span className="text-sm px-4 py-2 bg-gray-100 rounded-full text-gray-700">
                      AWS
                    </span>
                    <span className="text-sm px-4 py-2 bg-gray-100 rounded-full text-gray-700">
                      Terraform
                    </span>
                    <span className="text-sm px-4 py-2 bg-gray-100 rounded-full text-gray-700">
                      IAM
                    </span>
                  </div>
                </div>
                <div className="px-8 py-6 bg-gray-50 border-t border-gray-100/50 flex justify-between items-center">
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href="https://github.com/RAGULMUTHUKUMAR/AWS-Landing-Zone.git"
                    className="text-sm px-5 py-2.5 bg-gray-100 text-gray-700 rounded-xl hover:shadow-md transition-all font-medium"
                  >
                    View Code
                  </motion.a>
                  {/* <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href="#"
                    className="text-sm px-5 py-2.5 bg-[#f97316] text-white rounded-xl hover:shadow-md transition-all font-medium"
                  >
                    Live Demo
                  </motion.a> */}
                </div>
              </div>
            </motion.div>

            {/* VPRS Hoops Academy – Website */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#F5F3EB] to-[#f97316]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative h-full flex flex-col">
                <div className="p-8 flex-1">
                  <div className="flex justify-between items-start mb-6">
                    <span className="inline-flex items-center px-4 py-2 text-sm font-semibold text-green-600 bg-green-50 rounded-full">
                      Web Development
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                    VPRS Hoops Academy
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Designed and developed the official website using React.js
                    and Tailwind CSS. Created the full UI/UX in Figma, ensured
                    mobile responsiveness, integrated online registration, and
                    optimized performance.
                  </p>
                  <div className="flex flex-wrap gap-3 mb-8">
                    <span className="text-sm px-4 py-2 bg-gray-100 rounded-full text-gray-700">
                      React
                    </span>
                    <span className="text-sm px-4 py-2 bg-gray-100 rounded-full text-gray-700">
                      Tailwind CSS
                    </span>
                  </div>
                </div>
                <div className="px-8 py-6 bg-gray-50 border-t border-gray-100/50 flex justify-between items-center">
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href="https://github.com/RAGULMUTHUKUMAR/VPRS-Hoops-main.git"
                    className="text-sm px-5 py-2.5 bg-gray-100 text-gray-700 rounded-xl hover:shadow-md transition-all font-medium"
                  >
                    View Code
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href="https://vprs-hoops-main.vercel.app/"
                    className="text-sm px-5 py-2.5 bg-[#f97316] text-white rounded-xl hover:shadow-md transition-all font-medium"
                  >
                    Live Demo
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* All Projects Tabs */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, margin: "-50px" }}
            className="mb-12"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 relative pl-8 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-6 before:h-1 before:bg-[#f97316]">
              Explore My Work
            </h3>
            <p className="text-gray-600 max-w-3xl">
              Browse through my projects categorized by technology and design
              discipline.
            </p>
          </motion.div>

          {/* Web Development Projects */}
          <div className="mb-16">
            <motion.h4
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-xl font-bold text-gray-900 mb-8 flex items-center"
            >
              <span className="w-6 h-6 rounded-full bg-[#f97316]/10 text-[#f97316] flex items-center justify-center mr-3">
                🌐
              </span>
              Web Development
            </motion.h4>

            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {webDesignProjects.map((project) => (
                <motion.div
                  key={project.id}
                  variants={item}
                  className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100/50"
                >
                  <div className="h-56 overflow-hidden relative">
                    <img
                      src={project.Image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <div>
                        <span className="text-white text-sm font-medium mb-2 block">
                          {project.skills}
                        </span>
                        <motion.a
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-4 py-2 bg-[#f97316] text-white rounded-lg text-sm font-medium"
                        >
                          View Project
                          <FiExternalLink className="ml-2" size={14} />
                        </motion.a>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {project.description ||
                        "Modern web application with responsive design and optimized performance."}
                    </p>
                    <div className="flex justify-between items-center">
                      {project.git && (
                        <motion.a
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          href={project.git}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-[#f97316] transition-colors text-sm flex items-center"
                        >
                          <FiGithub className="mr-2" size={16} />
                          Code
                        </motion.a>
                      )}
                      <span className="text-xs px-3 py-1 bg-gray-100 rounded-full text-gray-700">
                        {categoryStyles[project.Category].label}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Mobile App Projects */}
          {mobileProjects.length > 0 && (
            <div className="mb-16">
              <motion.h4
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="text-xl font-bold text-gray-900 mb-8 flex items-center"
              >
                <span className="w-6 h-6 rounded-full bg-[#f97316]/10 text-[#f97316] flex items-center justify-center mr-3">
                  📱
                </span>
                Mobile Applications
              </motion.h4>

              <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {mobileProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    variants={item}
                    className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100/50"
                  >
                    <div className="h-56 overflow-hidden relative">
                      <img
                        src={project.Image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <div>
                          <span className="text-white text-sm font-medium mb-2 block">
                            {project.skills}
                          </span>
                          {project.apk ? (
                            <motion.a
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              href={project.apk}
                              download
                              className="inline-flex items-center px-4 py-2 bg-[#f97316] text-white rounded-lg text-sm font-medium"
                            >
                              Download APK
                              <FiDownload className="ml-2" size={14} />
                            </motion.a>
                          ) : (
                            <motion.a
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              href={project.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center px-4 py-2 bg-[#f97316] text-white rounded-lg text-sm font-medium"
                            >
                              View App
                              <FiExternalLink className="ml-2" size={14} />
                            </motion.a>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {project.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {project.description ||
                          "A front-end focused mobile app built with React Native, inspired by Swiggy and Zomato, created as a learning project to practice modern mobile UI development and state management."}
                      </p>
                      <div className="flex justify-between items-center">
                        {project.git && (
                          <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href={project.git}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-600 hover:text-[#f97316] transition-colors text-sm flex items-center"
                          >
                            <FiGithub className="mr-2" size={16} />
                            Code
                          </motion.a>
                        )}
                        <span className="text-xs px-3 py-1 bg-gray-100 rounded-full text-gray-700">
                          {categoryStyles[project.Category].label}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          )}

          {/* UI/UX Design Projects */}
          <div className="mb-12">
            <motion.h4
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-xl font-bold text-gray-900 mb-8 flex items-center"
            >
              <span className="w-6 h-6 rounded-full bg-[#f97316]/10 text-[#f97316] flex items-center justify-center mr-3">
                🎨
              </span>
              UI/UX Design
            </motion.h4>

            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {uiuxProjects.map((project) => (
                <motion.div
                  key={project.id}
                  variants={item}
                  className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100/50"
                >
                  <div className="h-56 overflow-hidden relative">
                    <img
                      src={project.Image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <div>
                        <span className="text-white text-sm font-medium mb-2 block">
                          Figma Design System
                        </span>
                        <motion.a
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-4 py-2 bg-[#f97316] text-white rounded-lg text-sm font-medium"
                        >
                          View Prototype
                          <FiExternalLink className="ml-2" size={14} />
                        </motion.a>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {project.description ||
                        "User-centered design with focus on accessibility and usability."}
                    </p>
                    <div className="flex justify-between items-center">
                      {project.git && (
                        <motion.a
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          href={project.git}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-[#f97316] transition-colors text-sm flex items-center"
                        >
                          <FiGithub className="mr-2" size={16} />
                          Design Files
                        </motion.a>
                      )}
                      <span className="text-xs px-3 py-1 bg-gray-100 rounded-full text-gray-700">
                        {categoryStyles[project.Category].label}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-50px" }}
          className="mt-28"
        >
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#F5F3EB] to-[#e8e5d8] shadow-2xl">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
            <div className="relative z-10 p-12 text-center">
              <h3 className="text-3xl md:text-4xl font-bold text-[#f97316] mb-6">
                Ready to bring your ideas to life?
              </h3>
              <p className="text-gray-500 mb-8 max-w-2xl mx-auto text-lg">
                Whether you need a stunning website, mobile app, or custom
                solution, I can help turn your vision into reality.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://github.com/RAGULMUTHUKUMAR"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-[#f97316]/10 text-[#f97316] rounded-xl hover:shadow-lg hover:border hover:border-[#f97316] transition-all font-bold"
                >
                  <FiGithub className="mr-3" size={20} />
                  View GitHub
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
