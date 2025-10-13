import React from "react";
import { motion } from "framer-motion";

const highlights = [
  "Full Stack Development",
  ".NET Core & Angular",
  "Java & SQL",
  "REST APIs with JWT Auth",
  "OOP & DSA",
  "MVC & Repository Pattern",
  "Agile Workflow"
];

export default function About() {
  return (
    <section id="about" className="relative py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden">
      {/* Subtle animated background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.1),transparent_70%)] animate-pulse" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Animated Heading */}
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold text-center mb-8 text-blue-400"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          About Me
        </motion.h2>

        {/* Glass Card */}
        <motion.div
          className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-lg md:text-xl leading-8 text-gray-300 text-center mb-6">
            I am a Full Stack Developer experienced in building responsive web applications 
            using <span className="text-blue-400 font-semibold">.NET Core, Angular, Java, and SQL</span>. 
            Skilled in converting Figma designs into responsive interfaces and developing 
            REST APIs with JWT authentication. I have strong knowledge of OOP, Data Structures & Algorithms, 
            MVC architecture, and Repository Patterns, with hands-on experience in Agile environments 
            to deliver scalable and maintainable code.
          </p>

          {/* Skill Highlights */}
          <div className="flex flex-wrap justify-center gap-3 mt-4">
            {highlights.map((skill, i) => (
              <motion.span
                key={i}
                className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-sm md:text-base font-medium hover:bg-blue-500/40 transition"
                whileHover={{ scale: 1.1 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
