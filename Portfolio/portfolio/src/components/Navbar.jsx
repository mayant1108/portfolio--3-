import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  FaHome,
  FaUser,
  FaServicestack,
  FaTools,
  FaFileAlt,
  FaProjectDiagram,
  FaCertificate,
  FaEnvelope,
  FaBars,
  FaTimes,
  FaCog,
} from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { to: "/", icon: <FaHome />, label: "Home" },
    { to: "/about", icon: <FaUser />, label: "About" },
    { to: "/services", icon: <FaServicestack />, label: "Services" },
    { to: "/skills", icon: <FaTools />, label: "Skills" },
    { to: "/resume", icon: <FaFileAlt />, label: "Resume" },
    { to: "/projects", icon: <FaProjectDiagram />, label: "Projects" },
    { to: "/certificate", icon: <FaCertificate />, label: "Certificate" },
    { to: "/contact", icon: <FaEnvelope />, label: "Contact" },
    { to: "/admin", icon: <FaCog />, label: "Admin" },
  ];

  const navClass = scrolled
    ? "bg-white/90 backdrop-blur-md shadow-lg py-3"
    : "bg-transparent py-5";

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${navClass}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <NavLink to="/" className="flex items-center gap-2 text-3xl font-extrabold tracking-tighter group" onClick={closeMenu}>
          <div className="bg-blue-600 text-white p-2 rounded-xl transform transition-transform group-hover:rotate-12 group-hover:scale-110 shadow-lg">
            <FaCog />
          </div>
          <span className="bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent group-hover:from-blue-600 group-hover:to-blue-400 transition-all">
            Mayant
          </span>
        </NavLink>

        <ul className="hidden xl:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-2 text-base font-medium transition-all duration-300 relative py-2 ${
                    isActive ? "text-blue-600" : "text-slate-600 hover:text-blue-500"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="text-lg">{link.icon}</span>
                    {link.label}
                    <span
                      className={`absolute bottom-0 left-0 h-[2.5px] bg-blue-600 rounded-full transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    ></span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="xl:hidden z-50">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-3xl text-slate-800 hover:text-blue-600 transition-colors focus:outline-none"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        <div
          className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 xl:hidden ${
            menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
          onClick={closeMenu}
        ></div>

        <div
          className={`fixed top-0 right-0 h-full w-[280px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-out xl:hidden flex flex-col pt-24 px-6 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="absolute top-6 left-6">
            <div className="flex items-center gap-2 text-2xl font-bold">
              <span className="bg-blue-600 text-white p-1.5 rounded-lg"><FaCog /></span>
              <span className="text-slate-800">Mayant</span>
            </div>
          </div>

          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `flex items-center gap-4 text-lg font-medium px-4 py-3 rounded-xl transition-all ${
                      isActive ? "bg-blue-50 text-blue-600 shadow-sm" : "text-slate-600 hover:bg-slate-50 hover:text-blue-500"
                    }`
                  }
                >
                  <span className="text-xl">{link.icon}</span>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-auto mb-8 text-center text-slate-400 text-sm">
            &copy; 2026 Mayant Portfolio
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
