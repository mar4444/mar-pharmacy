import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  console.log(darkMode);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div 
        // className="bg-white dark:bg-gray-900 dark:text-white min-h-screen transition-all duration-300"
        className={
          darkMode
            ? "bg-gray-900 text-gray-500 min-h-screen"
            : "bg-blue-50 text-gray-500 min-h-screen"
        }
      >
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </div>
    </div>
  )
}

export default App
