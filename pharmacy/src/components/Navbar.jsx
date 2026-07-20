import { useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = ({ darkMode, setDarkMode }) => {
    const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav 
        // className="fixed w-full bg-white shadow z-50"
        className={
          darkMode
            ? "border-b border-gray-700 shadow-md fixed w-full bg-gray-800 text-white"
            : "border-b border-gray-200 shadow-md fixed w-full bg-white text-black"
        }
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center p-5">
        <h1 className="text-2xl font-bold">
          Martin
        </h1>

        <div className="hidden md:flex gap-6">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>

          <button
            className="cursor-pointer"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>

        <button
          className="md:hidden cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiX size={30} /> : <HiMenu size={30} />}
        </button>
      </div>

      
        <div 
          // className="md:hidden flex flex-col p-4 gap-4 bg-white dark:bg-gray-800"
          className={`md:hidden flex flex-col px-6 rounded-b-lg gap-4 text-white bg-white dark:bg-gray-800 overflow-hidden transition-all duration-500 ${
            menuOpen ? "max-h-60 py-8" : "max-h-0"
          }`}
        >
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
    </nav>
  );
};

export default Navbar;