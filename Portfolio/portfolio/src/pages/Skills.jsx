import React from "react";
import { motion } from "framer-motion";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt, FaFigma, FaLaptopCode, FaServer, FaTools, FaCode } from "react-icons/fa";
import { SiMongodb, SiExpress, SiTailwindcss, SiPostman, SiVite } from "react-icons/si";
import { usePortfolio } from "../context/PortfolioContext";

const iconMap = {
  HTML5: <FaHtml5 className="text-orange-500" />,
  CSS3: <FaCss3Alt className="text-blue-500" />,
  JavaScript: <FaJs className="text-yellow-400" />,
  React: <FaReact className="text-cyan-400" />,
  "React.js": <FaReact className="text-cyan-400" />,
  "Tailwind CSS": <SiTailwindcss className="text-teal-400" />,
  "Node.js": <FaNodeJs className="text-green-500" />,
  "Express.js": <SiExpress className="text-slate-600" />,
  MongoDB: <SiMongodb className="text-green-500" />,
  "Git & GitHub": <FaGitAlt className="text-orange-600" />,
  "VS Code": <FaLaptopCode className="text-blue-500" />,
  Postman: <SiPostman className="text-orange-500" />,
  Vite: <SiVite className="text-purple-500" />,
  Figma: <FaFigma className="text-pink-500" />
};

const defaultSkills = [
  {
    title: "Frontend",
    icon: <FaLaptopCode />,
    color: "text-blue-600",
    skills: [
      { name: "HTML5", percentage: 95, icon: <FaHtml5 className="text-orange-500" /> },
      { name: "CSS3", percentage: 85, icon: <FaCss3Alt className="text-blue-500" /> },
      { name: "JavaScript", percentage: 80, icon: <FaJs className="text-yellow-400" /> },
      { name: "React.js", percentage: 75, icon: <FaReact className="text-cyan-400" /> },
      { name: "Tailwind CSS", percentage: 90, icon: <SiTailwindcss className="text-teal-400" /> },
    ],
  },
  {
    title: "Backend",
    icon: <FaServer />,
    color: "text-green-600",
    skills: [
      { name: "Node.js", percentage: 70, icon: <FaNodeJs className="text-green-500" /> },
      { name: "Express.js", percentage: 65, icon: <SiExpress className="text-slate-600" /> },
      { name: "MongoDB", percentage: 60, icon: <SiMongodb className="text-green-500" /> },
    ],
  },
  {
    title: "Tools & Others",
    icon: <FaTools />,
    color: "text-purple-600",
    skills: [
      { name: "Git & GitHub", percentage: 80, icon: <FaGitAlt className="text-orange-600" /> },
      { name: "VS Code", percentage: 95, icon: <FaLaptopCode className="text-blue-500" /> },
      { name: "Postman", percentage: 70, icon: <SiPostman className="text-orange-500" /> },
      { name: "Vite", percentage: 85, icon: <SiVite className="text-purple-500" /> },
      { name: "Figma", percentage: 60, icon: <FaFigma className="text-pink-500" /> },
    ],
  },
];

const categoryIcons = [<FaLaptopCode />, <FaServer />, <FaTools />];
const categoryColors = ["text-blue-600", "text-green-600", "text-purple-600"];

const Skills = () => {
  const { data } = usePortfolio();
  
  let skillsCategories = defaultSkills;
  
  if (data?.skills && data.skills.length > 0) {
    skillsCategories = data.skills.map((category, index) => ({
      title: category.name,
      icon: categoryIcons[index % categoryIcons.length],
      color: categoryColors[index % categoryColors.length],
      skills: category.skill.map((skillName, skillIndex) => ({
        name: skillName,
        percentage: 80 - (skillIndex * 5),
        icon: iconMap[skillName] || <FaCode className="text-gray-500" />
      }))
    }));
  }

  return (
    <section className="min-h-screen bg-slate-50 py-24 px-6 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-20 left-20 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-4">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Skills</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A showcase of the technologies and tools I use to bring ideas to life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200 border border-slate-50 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className={`p-4 rounded-xl bg-slate-50 text-2xl ${category.color}`}>
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-800">{category.title}</h3>
              </div>

              <div className="space-y-6">
                {category.skills.map((skill, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{skill.icon}</span>
                        <span className="font-semibold text-slate-700">{skill.name}</span>
                      </div>
                      <span className="text-sm font-bold text-slate-500">{skill.percentage}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
                        className={`h-2.5 rounded-full bg-gradient-to-r ${index === 0 ? "from-blue-500 to-cyan-400" :
                            index === 1 ? "from-green-500 to-emerald-400" :
                              "from-purple-500 to-pink-400"
                          }`}
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
