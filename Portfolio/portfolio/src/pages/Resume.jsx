import React from "react";
import { motion } from "framer-motion";
import { FaGraduationCap, FaBriefcase, FaDownload, FaCalendarAlt } from "react-icons/fa";
import { usePortfolio } from "../context/PortfolioContext";

const defaultEducation = [
  {
    year: "2024 - 2027",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Manipal University, Jaipur",
    description: "Specializing in Software Development, Web Technologies, and Computer Science fundamentals. Active member of the coding club.",
    icon: <FaGraduationCap />
  },
  {
    year: "2022 - 2024",
    degree: "Higher Secondary (12th Grade)",
    institution: "Achievers School",
    description: "Completed with a focus on Computer Science and Mathematics. Developed early interest in programming.",
    icon: <FaGraduationCap />
  }
];

const defaultExperience = [
  {
    year: "2024 - Present",
    role: "Frontend Developer Intern",
    company: "Tech Solutions",
    description: "Developing responsive web applications using ReactJS. Collaborating with senior developers to optimize website performance and ensure cross-browser compatibility.",
    icon: <FaBriefcase />
  },
  {
    year: "2023 - 2024",
    role: "Freelance Web Developer",
    company: "Self-Employed",
    description: "Designed and built custom portfolios and landing pages for local clients. Ensured mobile responsiveness and implemented SEO best practices.",
    icon: <FaBriefcase />
  }
];

const Resume = () => {
  const { data } = usePortfolio();
  
  const educationData = data?.education?.map(edu => ({
    year: `${new Date(edu.from).getFullYear()} - ${new Date(edu.to).getFullYear()}`,
    degree: edu.degree,
    institution: edu.instutution,
    description: `CGPA: ${edu.cgpa}`,
    icon: <FaGraduationCap />
  })) || defaultEducation;

  const experienceData = data?.experience?.map(exp => ({
    year: `${new Date(exp.from).getFullYear()} - ${new Date(exp.to).getFullYear()}`,
    role: exp.title,
    company: exp.company,
    description: exp.details?.join(", ") || "",
    icon: <FaBriefcase />
  })) || defaultExperience;

  return (
    <section className="min-h-screen bg-slate-50 py-24 px-6 relative overflow-hidden">
     
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-4">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Resume</span>
          </h1>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            A timeline of my educational background and professional experience.
          </p>

          <motion.a
            href="/resume.pdf"
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold shadow-lg shadow-blue-500/30 transition-all"
          >
            <FaDownload /> Download CV
          </motion.a>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Education Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-3">
              <span className="p-3 bg-blue-100 text-blue-600 rounded-xl"><FaGraduationCap /></span>
              Education
            </h2>

            <div className="relative border-l-2 border-blue-200 ml-4 space-y-12">
              {educationData.map((item, index) => (
                <div key={index} className="relative pl-8">
                  {/* Dot */}
                  <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow-md"></span>

                  <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-slate-100">
                    <span className="inline-flex items-center gap-2 text-sm text-blue-600 font-bold mb-2">
                      <FaCalendarAlt /> {item.year}
                    </span>
                    <h3 className="text-xl font-bold text-slate-800 mb-1">{item.degree}</h3>
                    <h4 className="text-md font-medium text-slate-500 mb-4">{item.institution}</h4>
                    <p className="text-slate-600 leading-relaxed text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Experience Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-3">
              <span className="p-3 bg-purple-100 text-purple-600 rounded-xl"><FaBriefcase /></span>
              Experience
            </h2>

            <div className="relative border-l-2 border-purple-200 ml-4 space-y-12">
              {experienceData.map((item, index) => (
                <div key={index} className="relative pl-8">
                  {/* Dot */}
                  <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-purple-600 border-4 border-white shadow-md"></span>

                  <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-slate-100">
                    <span className="inline-flex items-center gap-2 text-sm text-purple-600 font-bold mb-2">
                      <FaCalendarAlt /> {item.year}
                    </span>
                    <h3 className="text-xl font-bold text-slate-800 mb-1">{item.role}</h3>
                    <h4 className="text-md font-medium text-slate-500 mb-4">{item.company}</h4>
                    <p className="text-slate-600 leading-relaxed text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Resume;
