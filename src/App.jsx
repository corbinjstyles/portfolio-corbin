import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Technologies from "./components/Technologies";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footnotes from "./components/Footnotes";
import { Element } from "react-scroll";
import { motion } from "framer-motion";

const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <React.Fragment>
      <div
        className={`overflow-x-hidden overflow-y-hidden antialiased selection:bg-white-300 selection:text-white-900
          ${isDarkMode ? "text-neutral-900 bg-black" : "text-black bg-white"}`} // Apply theme classes
      >
        <div className="fixed top-0 -z-10 h-full w-full">
          <div
            className={`absolute top-0 z-[-2] h-screen w-screen ${
              isDarkMode
                ? "bg-[#000000] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px]"
                : "bg-[#ffffff] bg-[radial-gradient(#00000033_1px,#ffffff1d_1px)] bg-[size:20px_20px]"
            }`}
          />
        </div>
        <Navbar
          toggleSidebar={toggleSidebar}
          sidebarOpen={sidebarOpen}
          toggleTheme={toggleTheme}
          isDarkMode={isDarkMode}
        />
        {sidebarOpen && (
          <motion.button
            type="button"
            aria-label="Close sidebar"
            onClick={toggleSidebar}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-y-0 right-0 left-44 z-[55] cursor-default bg-black/50"
          />
        )}
        <div className="container mx-auto px-4">
          <Hero isDarkMode={isDarkMode} />
          <About isDarkMode={isDarkMode} />

          <div className="">
            <Experience isDarkMode={isDarkMode} />
            {/* <Projects isDarkMode={isDarkMode}/> */}
          </div>
          <Contact isDarkMode={isDarkMode} />
        </div>
        <Footnotes isDarkMode={isDarkMode} />
      </div>
    </React.Fragment>
  );
};

export default App;
