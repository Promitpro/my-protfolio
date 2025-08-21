import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="max-w-4xl mx-auto py-20 px-6">
      <motion.h2
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-3xl font-bold mb-6 text-center"
      >
        About Me
      </motion.h2>
      <p className="text-lg text-gray-700 text-center">
        I am a Computer Science and Engineering graduate from Sylhet Engineering College (affiliated with Shahjalal University of Science and Technology). Passionate about web development and problem-solving, I specialize in building responsive websites and full-stack applications using modern technologies.
      </p>
    </section>
  );
};

export default About;
