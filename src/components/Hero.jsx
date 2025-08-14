// src/components/Hero.jsx
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center items-center text-center bg-gray-900 text-white px-4"
    >
      <motion.h1
        className="text-5xl md:text-6xl font-bold"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Abhishek Barman
      </motion.h1>

      <motion.h2
        className="text-xl md:text-2xl mt-3 text-gray-300"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        Full Stack Developer | Java | .NET | Angular
      </motion.h2>

      <motion.p
        className="max-w-xl mt-5 text-gray-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        Passionate about building modern, responsive, and dynamic web
        applications with clean UI and efficient backend systems.
      </motion.p>

      <motion.a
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
