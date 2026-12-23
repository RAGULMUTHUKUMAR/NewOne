import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Credentials from "./components/Credentials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => {
  const [activeLensId, setActiveLensId] = useState("fullstack");
  const [projectTab, setProjectTab] = useState("featured");

  const handleExploreProjects = (targetTab) => {
    setProjectTab(targetTab);
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Hero
              activeLensId={activeLensId}
              onSelectLens={setActiveLensId}
              onExploreProjects={handleExploreProjects}
            />
            <About />
            <Skills />
            <Projects activeTab={projectTab} onTabChange={setProjectTab} />
            <Experience />
            <Credentials />
            <Contact />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
};

export default App;
