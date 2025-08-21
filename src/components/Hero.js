import React from "react";
import { Link } from "react-scroll";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-center px-6"
    >
      <motion.h1 
        initial={{ y: -50, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ duration: 1 }}
        className="text-5xl font-bold mb-4"
      >
        Promit Purkayastha
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="text-xl mb-6"
      >
        CSE Graduate | Junior Web Developer
      </motion.p>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="flex space-x-4"
      >
        <Link
          to="projects"
          smooth={true}
          duration={500}
          className="px-6 py-3 bg-white text-blue-600 font-semibold rounded hover:bg-blue-50 cursor-pointer"
        >
          View Projects
        </Link>
        <Link
          to="contact"
          smooth={true}
          duration={500}
          className="px-6 py-3 border border-white rounded hover:bg-white hover:text-blue-600 cursor-pointer"
        >
          Contact Me
        </Link>
      </motion.div>
    </section>
  );
};

export default Hero;
