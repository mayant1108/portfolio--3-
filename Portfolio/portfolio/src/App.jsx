import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import { PortfolioProvider } from "./context/PortfolioContext";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Skills from "./pages/Skills";
import Resume from "./pages/Resume";
import Projects from "./pages/Projects";
import Certificate from "./pages/Certificate";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";

const App = () => {
  return (
    <PortfolioProvider>
      <BrowserRouter>

        <Navbar />

        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/certificate" element={<Certificate />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />

        </Routes>

      </BrowserRouter>
    </PortfolioProvider>
  );
};

export default App;
