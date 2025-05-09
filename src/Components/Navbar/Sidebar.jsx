import React from "react";
import profileImg from "../../assets/images/LUGAR.jpg";
import {
  FaHome,
  FaFolderOpen,
  FaUserAlt,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { motion } from "framer-motion";

const Sidebar = () => {
  const navItems = [
    { icon: <FaHome />, text: "Home", href: "#home" },
    { icon: <FaFolderOpen />, text: "Projects", href: "#projects" },
    { icon: <FaUserAlt />, text: "About", href: "#about" },
    { icon: <FaEnvelope />, text: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    {
      icon: <FaGithub />,
      href: "https://github.com/RAGULMUTHUKUMAR",
      name: "GitHub",
    },
    {
      icon: <FaLinkedin />,
      href: "https://www.linkedin.com/in/ragul9360/",
      name: "LinkedIn",
    },
    { icon: <SiGmail />, href: "mailto:ragullugar4@gmail.com", name: "Email" },
  ];

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed h-full w-[20%] min-w-[250px] bg-[#241F21] rounded-r-[80px] p-6 flex flex-col items-center text-center shadow-2xl"
    >
      {/* Profile Section */}
      <motion.div whileHover={{ scale: 1.05 }} className="group relative mb-8">
        <img
          className="border-8 object-cover h-[150px] border-[#4d2d29] rounded-full w-[150px] mb-2 transition-all duration-300 group-hover:border-orange-500 group-hover:shadow-lg"
          src={profileImg}
          alt="profile"
        />
        <div className="absolute inset-0 bg-orange-500 opacity-0 rounded-full group-hover:opacity-20 transition-opacity duration-300"></div>
      </motion.div>

      <h1 className="text-3xl font-bold text-orange-600 mb-2 tracking-wide">
        RAGUL M
      </h1>
      <div className="w-16 h-1 bg-orange-500 mb-4 mx-auto rounded-full"></div>
      <p className="text-sm text-gray-300 mb-8 leading-relaxed max-w-[300px]">
        I'm a passionate UI/UX Developer with a knack for crafting seamless
        digital experiences.
      </p>

      {/* Enhanced Navigation links */}
      <nav className="w-full mb-8">
        <ul className="space-y-4">
          {navItems.map((item, index) => (
            <motion.li
              key={index}
              whileHover={{
                x: 5,
                transition: { type: "spring", stiffness: 300 },
              }}
              whileTap={{ scale: 0.95 }}
              className="relative"
            >
              <a
                href={item.href}
                className="flex items-center justify-center text-white hover:text-orange-500 px-4 py-3 rounded-lg transition-all duration-300 hover:bg-[#2e282a] group"
              >
                <motion.span
                  className="text-orange-500 mr-3 group-hover:scale-110 transition-transform duration-300"
                  whileHover={{ rotate: 10 }}
                >
                  {item.icon}
                </motion.span>
                <span className="font-medium tracking-wide relative">
                  {item.text}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
                </span>
              </a>
            </motion.li>
          ))}
        </ul>
      </nav>

      {/* Social Links */}
      <div className="mt-auto w-full">
        <div className="flex justify-center space-x-4 mb-6">
          {socialLinks.map((social, index) => (
            <motion.a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{
                y: -3,
                scale: 1.1,
                color: "#f97316", // orange-500
              }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-400 text-xl transition-all duration-300 p-2 rounded-full hover:bg-[#2e282a]"
              aria-label={social.name}
            >
              {social.icon}
            </motion.a>
          ))}
        </div>

        {/* Copyright */}
        <div className="text-xs text-gray-500 border-t border-gray-700 pt-4">
          <p>© {new Date().getFullYear()} Ragul M</p>
          <p className="mt-1">All rights reserved</p>
        </div>
      </div>
    </motion.div>
  );
};

export default Sidebar;
