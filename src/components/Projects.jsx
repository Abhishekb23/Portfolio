import React from "react";

const projects = [
  { 
    name: "Weather Forecast Website", 
    desc: "Responsive weather app displaying real-time data using OpenWeather API. Features a clean UI with Tailwind CSS and supports search by city name.",
    tech: "React, API, Tailwind CSS" 
  },
  { 
    name: "Employee Management System", 
    desc: "Full-stack application with secure login, role-based access, CRUD operations, search/filter/pagination, dynamic dashboards, and notification system. Built for managing employees, departments, and payroll.",
    tech: ".NET Core Web API, EF Core, JWT Auth, Angular, Bootstrap, Angular Material, SQL Server" 
  },
  { 
    name: "University Management System", 
    desc: "Java Swing desktop application to manage students, teachers, departments, and courses. Includes CRUD operations, student enrollment, course assignment, timetable management, and reporting modules.",
    tech: "Java, Swing, JDBC, MySQL" 
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-16 bg-gray-100 text-gray-900">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-8">Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <div 
              key={i} 
              className="bg-white p-6 shadow-lg rounded-lg hover:scale-105 transition-transform"
            >
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className="mt-2">{p.desc}</p>
              <span className="mt-4 inline-block text-sm text-gray-500">{p.tech}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
