import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaCode } from "react-icons/fa";
import { usePortfolio } from "../context/PortfolioContext";

const defaultProjects = [
  {
    title: "Portfolio Website",
    description: "A fully responsive personal portfolio built with React and Tailwind CSS. Features dynamic animations and a modern UI.",
    tags: ["React", "Tailwind CSS", "Framer Motion"],
    liveLink: "#",
    githubLink: "#",
    color: "from-blue-500 to-indigo-500",
  },
  {
    title: "Weather Dashboard",
    description: "Real-time weather application using OpenWeather API. Displays current forecast, humidity, and wind speed details.",
    tags: ["JavaScript", "API Integration", "CSS3"],
    liveLink: "#",
    githubLink: "#",
    color: "from-sky-400 to-blue-500",
  },
  {
    title: "Task Master (Todo App)",
    description: "A productivity app with task management features like drag-and-drop, category filtering, and local storage persistence.",
    tags: ["React", "LocalStorage", "Drag & Drop"],
    liveLink: "#",
    githubLink: "https://github.com/mayant1108/vivek.git",
    color: "from-purple-500 to-pink-500",
  },
];

const colors = [
  "from-blue-500 to-indigo-500",
  "from-sky-400 to-blue-500",
  "from-purple-500 to-pink-500",
  "from-green-500 to-teal-500",
  "from-orange-500 to-red-500",
  "from-pink-500 to-rose-500"
];

const Projects = () => {
  const { data } = usePortfolio();
  
  const projects = data?.projects?.map((project, index) => ({
    title: project.name,
    description: project.desc,
    tags: project.tech,
    liveLink: project.links?.find(l => l.name.toLowerCase() === "live")?.url || "#",
    githubLink: project.links?.find(l => l.name.toLowerCase() === "github")?.url || "#",
    color: colors[index % colors.length]
  })) || defaultProjects;

  return (
    <section className="min-h-screen bg-slate-50 py-24 px-6 relative overflow-hidden">
      {/* Background Decors */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Projects</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A small selection of projects I've worked on recently.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 group"
            >
              {/* Fake Browser Header */}
              <div className={`h-32 bg-gradient-to-br ${project.color} relative p-4 flex items-start justify-end`}>
                <div className="absolute top-4 left-4 flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-white/30"></div>
                  <div className="w-3 h-3 rounded-full bg-white/30"></div>
                </div>
                <div className="text-white/20">
                  <FaCode size={80} />
                </div>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600 mb-6 leading-relaxed text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-xs font-semibold px-3 py-1 bg-slate-100 text-slate-600 rounded-full border border-slate-200">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                  <a href={project.githubLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-slate-600 hover:text-blue-600 font-semibold transition-colors">
                    <FaGithub size={18} /> Code
                  </a>
                  <a href={project.liveLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-slate-600 hover:text-blue-600 font-semibold transition-colors">
                    <FaExternalLinkAlt size={16} /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
