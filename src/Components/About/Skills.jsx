import React from "react";
import { motion } from "framer-motion";
import reactLogo from "../../assets/images/reactjs.png";
import tailwindLogo from "../../assets/images/tailwind.png";
import javascriptLogo from "../../assets/images/javascript.jpg";
import htmlLogo from "../../assets/images/html5.png";
import cssLogo from "../../assets/images/css-3.png";
import nodeLogo from "../../assets/images/nodejs.png";
import mongodbLogo from "../../assets/images/mongodb.png";
import gitLogo from "../../assets/images/git.png";
import figmaLogo from "../../assets/images/figma1.png";

const skills = [
  {
    title: "Frontend",
    items: ["React.js", "Tailwind CSS", "JavaScript", "HTML", "CSS"],
  },
  {
    title: "Mobile & IoT",
    items: ["React Native", "BLE", "NFC", "Android", "Expo"],
  },
  {
    title: "Backend & APIs",
    items: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Docker"],
  },
  {
    title: "Design & Tools",
    items: ["Figma", "UI/UX", "Git", "Swagger", "Postman"],
  },
];

const iconMap = {
  "React.js": reactLogo,
  "Tailwind CSS": tailwindLogo,
  JavaScript: javascriptLogo,
  HTML: htmlLogo,
  CSS: cssLogo,
  "Node.js": nodeLogo,
  MongoDB: mongodbLogo,
  Git: gitLogo,
  Figma: figmaLogo,
};

const Skills = () => {
  return (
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
          Skills & Expertise
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skills.map((skill) => (
          <motion.div
            key={skill.title}
            whileHover={{ y: -4 }}
            className="rounded-3xl bg-white/80 backdrop-blur-lg border border-orange-100 shadow-lg p-6"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {skill.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {skill.items.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center text-xs font-medium bg-[#f97316]/10 text-[#c2410c] px-3 py-2 rounded-full"
                >
                  {iconMap[item] && (
                    <img
                      src={iconMap[item]}
                      alt={`${item} logo`}
                      className="w-4 h-4 mr-2 rounded-sm object-contain"
                    />
                  )}
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Skills;
