import React from "react";
import { motion } from "framer-motion";

const skills = [
  "HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Node.js",
  "Express.js", "MongoDB", "MySQL", "Git & GitHub", "Tailwind CSS"
];

const Skills = () => {
  return (
    <section id="skills" className="max-w-5xl mx-auto py-20 px-6">
      <motion.h2
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-3xl font-bold mb-10 text-center"
      >
        Skills
      </motion.h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
        {skills.map((skill) => (
          <motion.div
            key={skill}
            whileHover={{ scale: 1.05 }}
            className="p-4 bg-white shadow-md rounded text-center font-medium text-gray-700 cursor-pointer"
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
