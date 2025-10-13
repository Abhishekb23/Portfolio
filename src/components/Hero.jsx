import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Hero() {
  const roles = [
    "Full Stack Developer",
    "Java Enthusiast",
    ".NET Developer",
    "Angular Developer",
  ];
  const [currentRole, setCurrentRole] = useState("");
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  // Typewriter effect
  useEffect(() => {
    if (index === roles.length) return;
    if (subIndex === roles[index].length + 1 && !deleting) {
      setTimeout(() => setDeleting(true), 1500);
      return;
    }
    if (subIndex === 0 && deleting) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (deleting ? -1 : 1));
    }, deleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting]);

  useEffect(() => {
    setCurrentRole(roles[index].substring(0, subIndex));
  }, [subIndex, index]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center text-center text-white px-4 overflow-hidden bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900"
    >
      {/* Background glow animation */}
      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/20 via-purple-500/10 to-pink-500/20 blur-3xl animate-pulse"></div>

      <motion.h1
        className="text-5xl md:text-7xl font-bold z-10"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Abhishek Barman
      </motion.h1>

      <motion.h2
        className="text-2xl md:text-3xl mt-4 text-indigo-300 font-medium z-10 h-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        {currentRole}
        <span className="border-r-2 border-indigo-400 ml-1 animate-pulse"></span>
      </motion.h2>

      <motion.p
        className="max-w-2xl mt-6 text-gray-300 text-lg z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        Passionate about building modern, responsive, and dynamic web
        applications with clean UI and efficient backend systems.
      </motion.p>

      <motion.a
        href="#projects"
        className="mt-10 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 rounded-full text-lg font-semibold shadow-lg hover:shadow-indigo-500/40 transition-transform transform hover:-translate-y-1 hover:scale-105 z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        View Projects
      </motion.a>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <div className="w-5 h-8 border-2 border-gray-400 rounded-full flex justify-center items-start p-1">
          <motion.div
            className="w-1 h-2 bg-gray-400 rounded-full"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
        <span className="text-gray-400 mt-2 text-sm">Scroll Down</span>
      </motion.div>
    </section>
  );
}      <motion.a
        href="#projects"
        className="mt-8 px-6 py-3 bg-indigo-500 hover:bg-indigo-600 rounded-full text-lg font-medium transition-colors"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        View Projects
      </motion.a>
    </section>
  );
}
