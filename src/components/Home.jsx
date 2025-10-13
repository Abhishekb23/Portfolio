import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const roles = [
    "Full Stack Developer",
    "Java Developer",
    ".NET Developer",
    "Angular Enthusiast",
  ];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [blink, setBlink] = useState(true);

  // Typewriter logic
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

  // Blinking cursor
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <section className="relative h-screen flex flex-col justify-center items-center text-center text-white overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      {/* Animated gradient glow background */}
      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/20 via-purple-500/20 to-pink-500/20 blur-3xl animate-pulse"></div>

      {/* Floating particles (blurred light dots) */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-indigo-400/10 blur-xl"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 80 + 20}px`,
              height: `${Math.random() * 80 + 20}px`,
              animation: `float ${10 + Math.random() * 10}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      {/* Heading */}
      <motion.h1
        className="text-5xl md:text-7xl font-bold mb-6 z-10"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Hi, I'm <span className="text-indigo-400">Abhishek Barman</span>
      </motion.h1>

      {/* Typewriter Profession */}
      <motion.h2
        className="text-xl md:text-3xl text-gray-300 mb-4 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 1 }}
      >
        {roles[index].substring(0, subIndex)}
        <span className={`border-r-2 border-indigo-400 ml-1 ${blink ? "opacity-100" : "opacity-0"}`}></span>
      </motion.h2>

      {/* Call to Action */}
      <motion.a
        href="#projects"
        className="mt-8 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 rounded-full text-lg font-semibold shadow-lg hover:shadow-indigo-500/40 transform hover:-translate-y-1 transition-all duration-300 z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        View My Work
      </motion.a>

      {/* Floating animation keyframes */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(-20px) translateX(10px);
          }
        }
      `}</style>
    </section>
  );
}
