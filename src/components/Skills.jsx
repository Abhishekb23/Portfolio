import React from "react";
import { motion } from "framer-motion";

const skillCategories = {
  Languages: ["C#", "Java", "TypeScript", "JavaScript", "SQL", "HTML", "CSS"],
  "Frameworks & Libraries": [
    "Angular",
    "Bootstrap",
    "Material UI",
    ".NET Core",
    "Entity Framework Core",
    "Spring Boot (Basic)",
  ],
  Databases: ["MySQL", "SQL Server", "PostgreSQL"],
  "Advanced SQL & ORM": [
    "Stored Procedures",
    "Triggers",
    "Joins & Subqueries",
    "Views",
    "Transactions",
    "Indexes & Optimization",
    "Dapper ORM",
  ],
  Tools: ["Git", "GitHub", "Postman", "VS Code", "Visual Studio"],
  Others: [
    "OOP",
    "DSA",
    "MVC",
    "Repository Pattern",
    "Agile",
    "Java JDBC",
    "REST APIs",
    "JWT Authentication",
  ],
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/20 via-purple-500/20 to-pink-500/10 blur-3xl animate-pulse"></div>

      <div className="relative max-w-6xl mx-auto px-6 z-10">
        <motion.h2
          className="text-4xl font-extrabold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-500"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Skills & Technologies
        </motion.h2>

        <div className="space-y-12">
          {Object.entries(skillCategories).map(([category, skills], i) => (
            <motion.div
              key={category}
              className="mb-10"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <h3 className="text-2xl font-semibold mb-6 text-indigo-400 text-center">
                {category}
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
                {skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    className="p-4 bg-gray-800/80 rounded-xl shadow-md border border-gray-700 text-center text-gray-200 font-medium hover:text-white hover:border-indigo-400 transition-all duration-300 hover:shadow-indigo-500/30 hover:-translate-y-1"
                    whileHover={{ scale: 1.05, rotate: 1 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating glowing orbs */}
      <div className="absolute top-10 left-10 w-40 h-40 bg-indigo-500/10 blur-3xl rounded-full animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-52 h-52 bg-pink-500/10 blur-3xl rounded-full animate-pulse"></div>
    </section>
  );
}
