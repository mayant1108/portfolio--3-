import React from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { usePortfolio } from "../context/PortfolioContext";
import profile from "../assets/profile.jpg";

const Home = () => {
  const { data, loading } = usePortfolio();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600"></div>
      </div>
    );
  }

  const name = data?.name || "Mayant";
  const titles = data?.titles || ['Web Developer', 'React Enthusiast', 'Frontend Creator', 'UI/UX Learner'];
  const about = data?.about || "I am a passionate web developer crafting modern, responsive, and user-friendly web experiences.";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 px-6 pt-20 md:pt-0">
      <div className="max-w-7xl mx-auto w-full flex flex-col-reverse md:flex-row items-center gap-12 md:gap-20">

        {/* Left Side - Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 text-center md:text-left space-y-6"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight">
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              {name}
            </span>
            <span className="inline-block animate-bounce">👋</span>
          </h1>

          <div className="text-2xl md:text-3xl font-bold text-blue-600 h-[40px]">
            <Typewriter
              words={titles}
              loop={0}
              cursor
              cursorStyle='|'
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1000}
            />
          </div>

          <p className="text-lg text-slate-600 leading-relaxed max-w-lg mx-auto md:mx-0">
            {about}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold shadow-lg shadow-blue-500/30 transition-all border-2 border-transparent"
            >
              Contact Me
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3.5 bg-white text-blue-600 border-2 border-blue-100 hover:border-blue-200 hover:bg-blue-50 rounded-full font-semibold shadow-sm transition-all"
            >
              View Projects
            </motion.button>
          </div>
        </motion.div>

        {/* Right Side - Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="flex-1 flex justify-center md:justify-end relative"
        >
          {/* Blob Background */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-tr from-blue-200 to-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
          <div className="absolute -bottom-8 -left-8 w-[300px] h-[300px] bg-gradient-to-tr from-indigo-200 to-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>

          <motion.div
            initial={{ scale: 0.8, rotate: -5 }}
            animate={{ scale: 1, rotate: 0 }}
            whileHover={{ scale: 1.02, rotate: 2 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="relative z-10"
          >
            <div className="w-[300px] h-[300px] md:w-[450px] md:h-[450px] rounded-[2rem] overflow-hidden border-[6px] border-white shadow-2xl shadow-blue-500/10">
              <img
                src={profile}
                alt={`${name} Profile`}
                className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
              />
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3"
            >
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="font-semibold text-slate-700 text-sm">Open to Work</span>
            </motion.div>
          </motion.div>
        </motion.div>

      </div>
    </div>
  );
};

export default Home;
