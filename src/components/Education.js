import React from "react";
import { motion } from "framer-motion";

const education = [
  { year: "2019–2025", degree: "B.Sc. in Computer Science and Engineering", school: "Sylhet Engineering College (Affiliated with SUST)" },
  { year: "2019", degree: "HSC, Science", school: "MC College, Sylhet" },
  { year: "2017", degree: "SSC, Science", school: "Pilot High School, Sylhet" },
];

const Education = () => {
  return (
    <section id="education" className="max-w-5xl mx-auto py-20 px-6">
      <motion.h2
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-3xl font-bold mb-10 text-center"
      >
        Education
      </motion.h2>
      <div className="space-y-6">
        {education.map((edu) => (
          <motion.div
            key={edu.year}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="border-l-2 border-blue-500 pl-6 relative"
          >
            <span className="absolute -left-3 top-0 w-6 h-6 bg-blue-500 rounded-full"></span>
            <p className="font-semibold">{edu.degree}</p>
            <p className="text-gray-600">{edu.school}</p>
            <p className="text-gray-500">{edu.year}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
