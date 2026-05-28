// Education.jsx - Animations trigger on every scroll with smooth slow motion
import React from "react";
import { motion } from "framer-motion";

const Education = () => {
  const educationData = [
    {
      id: 1,
      degree: "UNDERGRADUATE B.E - ECE",
      institution: "University College Of Engineering Tindivanam",
      details: "Graduated in 2023 with an Aggregate CGPA of 7.56",
      year: "2019 - 2023",
      icon: "🎓",
    },
    {
      id: 2,
      degree: "HSC",
      institution: "Raja Vignesh Hr. Sec. School, Melamathur",
      details: "Completed HSC (Biology math group) with 63.16%",
      year: "2018 - 2019",
      icon: "📚",
    },
    {
      id: 3,
      degree: "SSLC",
      institution: "ST. Philominal Hr. Sec. School, Kulumur",
      details: "Completed SSLC with 83.6%",
      year: "2016 - 2017",
      icon: "🏫",
    },
  ];

  return (
    <section className="relative py-16 px-4 sm:px-6 lg:px-8">
      <div className="relative max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-[#f97316]"
        >
          <span className="relative inline-block">Education</span>
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 top-0 h-full w-0.5 bg-[#241F21]/20 transform -translate-x-1/2" />

          <div className="space-y-12 md:space-y-16">
            {educationData.map((item, index) => (
              <div
                key={item.id}
                className={`relative flex flex-col md:flex-row items-center justify-center w-full group`}
              >
                {/* Timeline dot with animation - triggers every time */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false, margin: "-100px" }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                    ease: "easeOut",
                  }}
                  className="hidden md:flex absolute left-1/2 w-4 h-4 bg-[#f97316] rounded-full z-10 transform -translate-x-1/2 -translate-y-3 border-2 border-white/10 shadow"
                />

                {/* Left side cards (index 0,2,4...) - slide from LEFT every time */}
                {index % 2 === 0 && (
                  <motion.div
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{
                      duration: 0.9,
                      delay: index * 0.1,
                      ease: [0.25, 0.46, 0.45, 0.94],
                      type: "spring",
                      stiffness: 100,
                      damping: 20,
                    }}
                    className="w-full md:w-5/12 p-6 rounded-xl backdrop-blur-sm bg-white/40 border border-white/30 shadow transition-all duration-300 hover:shadow-md hover:bg-white/60 md:mr-auto md:pr-12"
                  >
                    <div className="flex items-start space-x-4">
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        viewport={{ once: false }}
                        transition={{
                          duration: 0.7,
                          delay: index * 0.1 + 0.2,
                          ease: "easeOut",
                        }}
                        className="flex-shrink-0 w-12 h-12 rounded-full bg-[#241F21] flex items-center justify-center text-2xl text-[#F5F3EB] shadow"
                      >
                        {item.icon}
                      </motion.div>
                      <div>
                        <motion.h3
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: false }}
                          transition={{
                            duration: 0.6,
                            delay: index * 0.1 + 0.3,
                            ease: "easeOut",
                          }}
                          className="text-xl font-bold text-[#241F21] mb-1"
                        >
                          {item.degree}
                        </motion.h3>
                        <motion.p
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: false }}
                          transition={{
                            duration: 0.6,
                            delay: index * 0.1 + 0.4,
                            ease: "easeOut",
                          }}
                          className="text-[#241F21]/80 mb-2 font-medium"
                        >
                          {item.institution}
                        </motion.p>
                        <motion.p
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: false }}
                          transition={{
                            duration: 0.6,
                            delay: index * 0.1 + 0.5,
                            ease: "easeOut",
                          }}
                          className="text-[#241F21]/70 text-sm mb-3"
                        >
                          {item.details}
                        </motion.p>
                        <motion.span
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: false }}
                          transition={{
                            duration: 0.6,
                            delay: index * 0.1 + 0.6,
                            ease: "easeOut",
                          }}
                          className="inline-block px-3 py-1 text-xs font-semibold bg-[#f97316] text-[#F5F3EB] rounded-full"
                        >
                          {item.year}
                        </motion.span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Right side cards (index 1,3,5...) - slide from RIGHT every time */}
                {index % 2 !== 0 && (
                  <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{
                      duration: 0.9,
                      delay: index * 0.1,
                      ease: [0.25, 0.46, 0.45, 0.94],
                      type: "spring",
                      stiffness: 100,
                      damping: 20,
                    }}
                    className="w-full md:w-5/12 p-6 rounded-xl backdrop-blur-sm bg-white/40 border border-white/30 shadow transition-all duration-300 hover:shadow-md hover:bg-white/60 md:ml-auto md:pl-12"
                  >
                    <div className="flex items-start space-x-4">
                      <motion.div
                        initial={{ scale: 0, rotate: 180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        viewport={{ once: false }}
                        transition={{
                          duration: 0.7,
                          delay: index * 0.1 + 0.2,
                          ease: "easeOut",
                        }}
                        className="flex-shrink-0 w-12 h-12 rounded-full bg-[#241F21] flex items-center justify-center text-2xl text-[#F5F3EB] shadow"
                      >
                        {item.icon}
                      </motion.div>
                      <div>
                        <motion.h3
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: false }}
                          transition={{
                            duration: 0.6,
                            delay: index * 0.1 + 0.3,
                            ease: "easeOut",
                          }}
                          className="text-xl font-bold text-[#241F21] mb-1"
                        >
                          {item.degree}
                        </motion.h3>
                        <motion.p
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: false }}
                          transition={{
                            duration: 0.6,
                            delay: index * 0.1 + 0.4,
                            ease: "easeOut",
                          }}
                          className="text-[#241F21]/80 mb-2 font-medium"
                        >
                          {item.institution}
                        </motion.p>
                        <motion.p
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: false }}
                          transition={{
                            duration: 0.6,
                            delay: index * 0.1 + 0.5,
                            ease: "easeOut",
                          }}
                          className="text-[#241F21]/70 text-sm mb-3"
                        >
                          {item.details}
                        </motion.p>
                        <motion.span
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: false }}
                          transition={{
                            duration: 0.6,
                            delay: index * 0.1 + 0.6,
                            ease: "easeOut",
                          }}
                          className="inline-block px-3 py-1 text-xs font-semibold bg-[#f97316] text-[#F5F3EB] rounded-full"
                        >
                          {item.year}
                        </motion.span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
