import React from "react";
import { motion } from "framer-motion";
import { FaDownload, FaCode, FaLaptopCode, FaDatabase } from "react-icons/fa";
import { usePortfolio } from "../context/PortfolioContext";
import profile from "../assets/profile.jpg";

const About = () => {
  const { data, loading } = usePortfolio();

  const name = data?.name || "Mayant";
  const about = data?.about || "Hello! I'm Mayant, a driven web developer based in India. My journey began with a curiosity for how websites work, which quickly turned into a passion for coding. I love bridging the gap between design and technology.";

  const stats = [
    { label: "Years Experience", value: data?.experience?.length ? `${data.experience.length}+` : "1+", icon: <FaLaptopCode /> },
    { label: "Projects", value: data?.projects?.length ? `${data.projects.length}+` : "10+", icon: <FaCode /> },
    { label: "Technologies", value: data?.skills?.length ? `${data.skills.length}+` : "8+", icon: <FaDatabase /> },
  ];

  return (
    <section className="min-h-screen bg-slate-50 py-24 px-6 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">

        {/* Left Interactive Image Area */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center lg:justify-start"
        >
          <div className="relative w-80 h-96 sm:w-96 sm:h-[450px]">
            {/* Back layered card */}
            <div className="absolute inset-0 bg-blue-600 rounded-3xl rotate-6 opacity-20 transform translate-x-4 translate-y-4"></div>

            {/* Main Image Card */}
            <div className="absolute inset-0 bg-white rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src={profile}
                alt={`${name} Profile`}
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-6 bottom-10 bg-white px-6 py-3 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3"
            >
              <div className="p-2 bg-blue-100 text-blue-600 rounded-full">
                <FaCode size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-semibold">Focus</p>
                <p className="text-sm font-bold text-slate-800">React & Modern UI</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Content Area */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8"
        >
          <div className="space-y-4 text-center lg:text-left">
            <h3 className="text-blue-600 font-bold tracking-wide uppercase text-sm">About Me</h3>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 leading-tight">
              Passionate & Creative <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Frontend Developer</span>
            </h2>
          </div>

          <p className="text-slate-600 text-lg leading-relaxed text-left">
            {about}
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4 border-t border-slate-200 pt-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center lg:text-left space-y-1">
                <div className="text-blue-600 text-2xl mb-2">{stat.icon}</div>
                <h4 className="text-3xl font-bold text-slate-800">{stat.value}</h4>
                <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
            <button className="flex items-center justify-center gap-2 px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold shadow-lg shadow-blue-500/30 transition-all active:scale-95">
              <FaDownload /> Download Resume
            </button>
            <button className="px-8 py-3.5 bg-white text-slate-700 border border-slate-200 hover:border-blue-300 hover:text-blue-600 rounded-full font-semibold transition-all active:scale-95 shadow-sm">
              More About Me
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
