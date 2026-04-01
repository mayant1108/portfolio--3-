import React from "react";
import { motion } from "framer-motion";
import { FaCode, FaPaintBrush, FaMobileAlt, FaSearch, FaServer, FaRocket } from "react-icons/fa";
import { usePortfolio } from "../context/PortfolioContext";

const defaultServices = [
  {
    icon: <FaCode />,
    title: "Web Development",
    description: "Building fast, scalable, and secure websites using modern technologies like React, Tailwind CSS, and Node.js.",
    color: "from-blue-500 to-cyan-400"
  },
  {
    icon: <FaPaintBrush />,
    title: "UI/UX Design",
    description: "Crafting intuitive and visually appealing user interfaces that provide seamless user experiences across all devices.",
    color: "from-purple-500 to-pink-400"
  },
  {
    icon: <FaMobileAlt />,
    title: "Responsive Design",
    description: "Ensuring your website looks amazing and functions perfectly on desktops, tablets, and mobile phones.",
    color: "from-emerald-500 to-teal-400"
  },
  {
    icon: <FaSearch />,
    title: "SEO Optimization",
    description: "Optimizing your website to rank higher on search engines and attract more organic traffic to your business.",
    color: "from-orange-500 to-amber-400"
  },
  {
    icon: <FaServer />,
    title: "Backend Development",
    description: "Creating robust server-side applications and APIs to power your web applications and manage data efficiently.",
    color: "from-red-500 to-rose-400"
  },
  {
    icon: <FaRocket />,
    title: "Performance Tuning",
    description: "Analyzing and improving website performance to ensure fast load times and a smooth user experience.",
    color: "from-indigo-500 to-violet-400"
  }
];

const iconComponents = [FaCode, FaPaintBrush, FaMobileAlt, FaSearch, FaServer, FaRocket];
const colors = ["from-blue-500 to-cyan-400", "from-purple-500 to-pink-400", "from-emerald-500 to-teal-400", "from-orange-500 to-amber-400", "from-red-500 to-rose-400", "from-indigo-500 to-violet-400"];

const Services = () => {
  const { data } = usePortfolio();
  const services = data?.services?.map((service, index) => ({
    title: service,
    description: "Professional service provided with expertise and attention to detail.",
    icon: iconComponents[index % iconComponents.length](),
    color: colors[index % colors.length]
  })) || defaultServices;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <section className="min-h-screen bg-slate-50 py-24 px-6 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-4">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Services</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            I offer a wide range of services to help you build your digital presence, from design to development and optimization.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 group relative overflow-hidden"
            >
              {/* Top Gradient Line */}
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${service.color} transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>

              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white text-2xl mb-6 shadow-md shadow-blue-500/20 group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>

              <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors">
                {service.title}
              </h3>

              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
