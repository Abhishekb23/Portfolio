import React from "react";

const skills = [
  // Languages
  "C#",
  "Java",
  "TypeScript",
  "JavaScript",
  "SQL",
  "HTML",
  "CSS",

  // Frameworks & Libraries
  "Angular",
  "Bootstrap",
  "Material UI",
  ".NET Core",
  "Entity Framework Core",
  "Spring Boot (Basic)",

  // Databases
  "MySQL",
  "SQL Server",
  "PostgreSQL",

  // Tools
  "Git",
  "GitHub",
  "Postman",
  "VS Code",
  "Visual Studio",

  // Other
  "OOP",
  "DSA",
  "MVC",
  "Repository Pattern",
  "Agile",
  "Java JDBC",
  "REST APIs",
  "JWT Authentication"
];

export default function Skills() {
  return (
    <section id="skills" className="py-16 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-8">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="p-4 bg-gray-800 rounded-lg hover:scale-105 transition-transform"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
