import React from "react";
import { motion } from "framer-motion";
import { FaAward, FaExternalLinkAlt } from "react-icons/fa";
import { usePortfolio } from "../context/PortfolioContext";
import cert1 from "../assets/Certificate 1.png";
import cert2 from "../assets/Certificate 2.png";
import cert3 from "../assets/Certificate 3.png";

const defaultCertificates = [
  {
    title: "Web Development Bootcamp",
    issuer: "Udemy",
    date: "2023",
    image: cert1,
    link: "#",
    description: "Completed a comprehensive full-stack web development bootcamp covering HTML, CSS, JS, Node causing React.",
  },
  {
    title: "JavaScript Algorithms",
    issuer: "FreeCodeCamp",
    date: "2023",
    image: cert2,
    link: "#",
    description: "Mastered advanced JavaScript algorithms and data structures through rigorous problem-solving exercises.",
  },
  {
    title: "React Specialist",
    issuer: "Coursera",
    date: "2024",
    image: cert3,
    link: "#",
    description: "Specialized training in modern React patterns, hooks, and state management techniques.",
  }
];

const Certificates = () => {
  const { data } = usePortfolio();
  
  const certificates = data?.certifications?.map((cert, index) => ({
    title: cert.name,
    issuer: cert.issuer,
    date: new Date(cert.date).getFullYear().toString(),
    image: [cert1, cert2, cert3][index % 3],
    link: cert.link,
    description: "Certification obtained through rigorous training and assessment."
  })) || defaultCertificates;

  return (
    <section className="min-h-screen bg-slate-50 py-24 px-6 relative overflow-hidden">
      {/* Background Decors */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-4">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Certifications</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Validating my skills and commitment to continuous learning.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100"
            >
              <div className="relative h-48 overflow-hidden group">
                <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-blue-900/0 transition-colors z-10"></div>
                <img src={cert.image} alt={cert.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-md uppercase tracking-wider">{cert.issuer}</span>
                  <span className="text-xs font-bold text-slate-400">{cert.date}</span>
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-2">{cert.title}</h3>
                <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                  {cert.description}
                </p>

                <a href={cert.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors">
                  View Credential <FaExternalLinkAlt size={12} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
