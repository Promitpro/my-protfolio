import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    name: "Portfolio Website",
    link: "https://portfolio-elf-e738c6.netlify.app/"
  },
  {
    name: "Movie downloading App",
    link: "https://movie-downloading-project.netlify.app/"
  },
  {
    name: "E-Commerce App",
    link: "https://ema-jhon-simple-31b85.web.app/"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="max-w-5xl mx-auto py-20 px-6">
      <motion.h2
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-3xl font-bold mb-10 text-center"
      >
        Projects
      </motion.h2>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <motion.a
            key={project.name}
            href={project.link}
            target="_blank"
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-white rounded shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-bold mb-2">{project.name}</h3>
            <p className="text-blue-500 underline">View Project</p>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default Projects;
