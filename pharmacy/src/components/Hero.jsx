import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

const Hero = () => {
  return (
    <section
      id="home"
      className="h-screen flex flex-col items-center justify-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center"
      >
        <h1 className="text-6xl font-bold">
          Hi, I'm Martin
        </h1>

        <p className="text-xl mt-4">
          Full Stack Developer
        </p>
      </motion.div>

      <div className="flex justify-center gap-6 mt-4">

        <a
            href="https://github.com/mar4444"
            target="_blank"
        >
            <FaGithub size={35} />
        </a>

        <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
        >
            <FaLinkedin className="bg-blue-500" size={35} />
        </a>

      </div>
      
    </section>
  );
};

export default Hero;