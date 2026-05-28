import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AWS from "../../assets/CertificatesPDF/AWS-Certificate.pdf";
import MERN from "../../assets/CertificatesPDF/MERN-STACK.pdf";

const Certificate = () => {
  const certificates = [
    {
      id: 1,
      title: "AWS Certified Developer",
      issuer: "Udemy",
      description:
        "Demonstrated expertise in developing and maintaining applications on AWS.",
      imageUrl: AWS,
      date: "March 2025",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="#f97316"
          className="w-8 h-8"
        >
          <path d="M5.566 4.657A4.505 4.505 0 016.75 4.5h10.5c.41 0 .806.055 1.183.157a3 3 0 00-.995-.293l-.22-.01a15.5 15.5 0 00-.575 0l-.22.01a3 3 0 00-.995.293zM2.25 6a3 3 0 013-3h13.5a3 3 0 013 3v12a3 3 0 01-3 3H5.25a3 3 0 01-3-3V6zm13.5 4.125a.75.75 0 00-.75.75v6.75c0 .414.336.75.75.75h3a.75.75 0 00.75-.75v-6.75a.75.75 0 00-.75-.75h-3z" />
        </svg>
      ),
    },
    {
      id: 2,
      title: "MERN Stack Developer",
      issuer: "Error Makes Clever Academy",
      description:
        "Certified in building full-stack applications with MongoDB, Express, React, and Node.js.",
      imageUrl: MERN,
      date: "June 2023",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="#f97316"
          className="w-8 h-8"
        >
          <path
            fillRule="evenodd"
            d="M14.447 3.027a.75.75 0 01.527.92l-4.5 16.5a.75.75 0 01-1.448-.394l4.5-16.5a.75.75 0 01.921-.526zM16.72 6.22a.75.75 0 011.06 0l5.25 5.25a.75.75 0 010 1.06l-5.25 5.25a.75.75 0 11-1.06-1.06L21.44 12l-4.72-4.72a.75.75 0 010-1.06zm-9.44 0a.75.75 0 010 1.06L2.56 12l4.72 4.72a.75.75 0 11-1.06 1.06L.97 12.53a.75.75 0 010-1.06l5.25-5.25a.75.75 0 011.06 0z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for forward, -1 for backward

  // Auto-rotate certificates every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prevIndex) =>
        prevIndex === certificates.length - 1 ? 0 : prevIndex + 1,
      );
    }, 5000);
    return () => clearInterval(interval);
  }, [certificates.length]);

  const nextCertificate = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) =>
      prevIndex === certificates.length - 1 ? 0 : prevIndex + 1,
    );
  };

  const prevCertificate = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? certificates.length - 1 : prevIndex - 1,
    );
  };

  const goToCertificate = (index) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      position: "absolute",
    }),
    center: {
      x: 0,
      opacity: 1,
      position: "relative",
    },
    exit: (direction) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      position: "absolute",
    }),
  };

  return (
    <section
      data-aos="fade-up"
      data-aos-duration="1000"
      className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F5F3EB]"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <h2
            className="text-4xl md:text-5xl font-bold text-[#f97316] mb-4"
            data-aos="fade-up"
            data-aos-delay="160"
          >
            My Certifications
          </h2>
        </motion.div>

        <div className="relative max-w-4xl mx-auto h-[auto] md:h-[500px] ">
          <div className="relative h-full overflow-hidden ">
            <AnimatePresence custom={direction} initial={false} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.3 },
                }}
                className="absolute w-full top-0 left-0"
              >
                <div className="bg-white/30 backdrop-blur-lg rounded-3xl overflow-hidden shadow-lg border border-white/10 p-6 md:p-8 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex flex-col lg:flex-row gap-8">
                    {/* Certificate Preview */}
                    <div className="lg:w-1/2 relative">
                      <div className="absolute -top-4 -left-4 z-10 bg-[#f9741641] text-white p-3 rounded-lg shadow-lg">
                        {certificates[currentIndex].icon}
                      </div>
                      <div className="relative h-64 md:h-80 lg:h-96 rounded-xl overflow-hidden shadow-lg border-2 border-white/10">
                        <div className="absolute inset-0 bg-gradient-to-r from-[#F5F3EB] to-[#e8e1d8] flex items-center justify-center">
                          <div className="text-center p-6">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill="#f97316"
                              className="w-16 h-16 mx-auto mb-4"
                            >
                              <path
                                fillRule="evenodd"
                                d="M18.97 3.659a2.25 2.25 0 00-3.182 0l-10.94 10.94a3.75 3.75 0 105.304 5.303l7.693-7.693a.75.75 0 011.06 1.06l-7.693 7.693a5.25 5.25 0 11-7.424-7.424l10.939-10.94a3.75 3.75 0 115.303 5.304L9.097 18.835l-.008.008-.007.007-.002.002-.003.002A2.25 2.25 0 015.91 15.66l7.81-7.81a.75.75 0 011.061 1.06l-7.81 7.81a.75.75 0 001.054 1.068L18.97 6.84a2.25 2.25 0 000-3.182z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <p className="text-[#f97316] font-semibold">
                              PDF Certificate
                            </p>
                            <p className="text-sm text-[#f97316]/80 mt-1">
                              Click "View" to see full certificate
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Certificate Details */}
                    <div className="lg:w-1/2 flex flex-col justify-center">
                      <h3 className="text-2xl md:text-3xl font-bold text-[#f97316] mb-3">
                        {certificates[currentIndex].title}
                      </h3>
                      <div className="flex items-center gap-2 mb-4">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="#f97316"
                          className="w-5 h-5"
                        >
                          <path
                            fillRule="evenodd"
                            d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <p className="text-gray-700 font-medium">
                          Issued by:{" "}
                          <span className="text-gray-800">
                            {certificates[currentIndex].issuer}
                          </span>
                        </p>
                      </div>
                      <div className="flex items-center gap-2 mb-4">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="#f97316"
                          className="w-5 h-5"
                        >
                          <path
                            fillRule="evenodd"
                            d="M6.75 2.25A.75.75 0 017.5 3v1.5h9V3A.75.75 0 0118 3v1.5h.75a3 3 0 013 3v11.25a3 3 0 01-3 3H5.25a3 3 0 01-3-3V7.5a3 3 0 013-3H6V3a.75.75 0 01.75-.75zm13.5 9a1.5 1.5 0 00-1.5-1.5H5.25a1.5 1.5 0 00-1.5 1.5v7.5a1.5 1.5 0 001.5 1.5h13.5a1.5 1.5 0 001.5-1.5v-7.5z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <p className="text-gray-600">
                          {certificates[currentIndex].date}
                        </p>
                      </div>
                      <p className="text-gray-800 mb-6 leading-relaxed">
                        {certificates[currentIndex].description}
                      </p>
                      <div className="flex gap-4">
                        <a
                          href={certificates[currentIndex].imageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-6 py-3 bg-[#f97316] text-white rounded-lg hover:bg-[#e05d0a] transition-all duration-300 shadow-md hover:shadow-lg"
                        >
                          View Certificate
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="w-5 h-5 ml-2"
                          >
                            <path
                              fillRule="evenodd"
                              d="M15.75 2.25H21a.75.75 0 01.75.75v5.25a.75.75 0 01-1.5 0V4.81L8.03 17.03a.75.75 0 01-1.06-1.06L19.19 3.75h-3.44a.75.75 0 010-1.5zm-10.5 4.5a1.5 1.5 0 00-1.5 1.5v10.5a1.5 1.5 0 001.5 1.5h10.5a1.5 1.5 0 001.5-1.5V10.5a.75.75 0 011.5 0v8.25a3 3 0 01-3 3H5.25a3 3 0 01-3-3V8.25a3 3 0 013-3h8.25a.75.75 0 010 1.5H5.25z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation buttons */}
            <button
              onClick={prevCertificate}
              className="absolute left-10 top-1/3 - md:-translate-x-8  backdrop-blur-sm p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10"
              aria-label="Previous certificate"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-[#f97316]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={nextCertificate}
              className="absolute right-10 top-1/3  md:translate-x-8  backdrop-blur-sm p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10"
              aria-label="Next certificate"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-[#f97316]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-3">
          {certificates.map((_, index) => (
            <button
              key={index}
              onClick={() => goToCertificate(index)}
              className={`relative w-3 h-3 rounded-full transition-all duration-300 ${
                currentIndex === index ? "bg-[#f97316]" : "bg-[#f97316]/30"
              }`}
              aria-label={`Go to certificate ${index + 1}`}
            >
              {currentIndex === index && (
                <motion.span
                  layoutId="indicator"
                  className="absolute inset-0 rounded-full bg-[#f97316]"
                  initial={false}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificate;
