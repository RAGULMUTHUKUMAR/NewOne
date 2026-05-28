import React from "react";
import Education from "./Education";
import Experience from "./Experience";
import Skills from "./Skills";
import { motion } from "framer-motion";

const About = () => {

  return (
    <div
      id="about"
      className="w-full py-12 md:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      style={{ backgroundColor: "#F5F3EB" }}
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* About Me Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-1 text-[#f97316] flex ">
              About Me
            </h2>
          </motion.div>

          <p className="text-xl text-gray-500 leading-relaxed p-2 text-justify">
            Iam Ragul, and I hail from Ariyalur. I pursued my Bachelor's degree
            in Electronics and Communication Engineering (BE-ECE) from the
            prestigious University College of Engineering, Tindivanam. As part
            of my college project, I successfully implemented a system for using
            Two-Factor Authentication in E-Voting, showcasing my passion for
            security and technology. After graduation, I decided to challenge
            myself and took the TCS NQT Exam, where I achieved an impressive
            result of 75.34%. Additionally, I had the opportunity to enhance my
            skills further by participating in a workshop on Embedded System
            design at the esteemed IIT Research Park, Chennai. Now, I am eagerly
            delving into the exciting world of full-stack development, pursuing
            a comprehensive course to hone my skills and knowledge in this
            domain. My journey so far has been filled with dedication,
            enthusiasm, and a drive to excel in the ever-evolving tech
            landscape. I am excited to see where this path leads me and to
            contribute my expertise to meaningful and innovative projects in the
            future.
          </p>
        </motion.section>

        {/* Personal Info Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16 md:mb-24"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-[#f97316]">
              Personal Info
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className=" backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-orange-100">
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm uppercase font-medium mb-3 text-[#f97316] tracking-wider">
                    Address
                  </h3>
                  <div className="flex items-start">
                    <div className="bg-orange-100/100 p-2 rounded-lg mr-4">
                      <svg
                        className="w-5 h-5 text-[#f97316]"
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
                    </div>
                    <p className="text-lg text-gray-700 leading-relaxed mt-1">
                      Ariyalur, Tamil Nadu
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm uppercase font-medium mb-3 text-[#f97316] tracking-wider">
                    Graduation Year
                  </h3>
                  <div className="flex items-start">
                    <div className="bg-orange-100/100 p-2 rounded-lg mr-4">
                      <svg
                        className="w-5 h-5 text-[#f97316]"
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
                    </div>
                    <p className="text-lg text-gray-700 leading-relaxed mt-1">
                      2023 Batch
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className=" backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-orange-100">
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm uppercase font-medium mb-3 text-[#f97316] tracking-wider">
                    E-mail
                  </h3>
                  <div className="flex items-start">
                    <div className="bg-orange-100/100 p-2 rounded-lg mr-4">
                      <svg
                        className="w-5 h-5 text-[#f97316]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <a
                      href="mailto:ragullugar4@gmail.com"
                      className="text-lg text-gray-700 leading-relaxed mt-1 hover:text-[#f97316] transition duration-300"
                    >
                      ragullugar4@gmail.com
                    </a>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm uppercase font-medium mb-3 text-[#f97316] tracking-wider">
                    Phone
                  </h3>
                  <div className="flex items-start">
                    <div className="bg-orange-100/100 p-2 rounded-lg mr-4">
                      <svg
                        className="w-5 h-5 text-[#f97316]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <a
                      href="tel:+919360787705"
                      className="text-lg text-gray-700 leading-relaxed mt-1 hover:text-[#f97316] transition duration-300"
                    >
                      +91 9360787705
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        <Skills />

        <Education />
        <Experience />
      </div>
    </div>
  );
};

export default About;
