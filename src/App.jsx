import React, { useEffect } from "react";
import Home from "./Components/Home/Home";
import Sidebar from "./Components/Navbar/Sidebar";
import Bottombar from "./Components/Navbar/Bottombar";
import "./App.css";
import About from "./Components/About/About";
import ContactUs from "./Components/Contacts/ContactUs";
import Projects from "./Components/Projects/Projects";
import Footer from "./Components/Footer/Footer";
import Certificate from "./Components/Certificate/Certificate";
import AOS from "aos";
import "aos/dist/aos.css";

const App = () => {
  useEffect(() => {
    AOS.init({
      once: false,
      mirror: true,
      duration: 900,
      easing: "ease-in-out",
      offset: 100,
    });
    AOS.refresh();
  }, []);
  return (
    <div className="app-container">
      {/* Sidebar - visible on desktop */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Main content */}
      <div className="main-content">
        <Home />
        <About />
        <Projects />
        <ContactUs />
        <Certificate />
        <Footer />
      </div>

      {/* Bottombar - visible on mobile/tablet */}
      <div className="lg:hidden">
        <Bottombar />
      </div>
    </div>
  );
};

export default App;
