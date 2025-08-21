import React from "react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section id="contact" className="max-w-3xl mx-auto py-20 px-6 text-center">
      <motion.h2
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-3xl font-bold mb-6"
      >
        Contact Me
      </motion.h2>
      <p className="text-lg mb-4">Email: <a href="mailto:promitpurkayastha2022@gmail.com" className="text-blue-500 underline">promitpurkayastha2022@gmail.com</a></p>
      <p className="text-lg">GitHub: <a href="https://github.com/Promitpro" target="_blank" className="text-blue-500 underline">github.com/Promitpro</a></p>
    </section>
  );
};

export default Contact;
