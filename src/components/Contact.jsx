import React from "react";
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  const contacts = [
    {
      icon: <FaEnvelope className="text-blue-400 text-2xl" />,
      label: "Email",
      value: "abhishek.barman.dev@gmail.com",
      href: "mailto:abhishek.barman.dev@gmail.com",
    },
    {
      icon: <FaPhone className="text-blue-400 text-2xl" />,
      label: "Phone",
      value: "+91-9301940183",
      href: "tel:+919301940183",
    },
    {
      icon: <FaGithub className="text-blue-400 text-2xl" />,
      label: "GitHub",
      value: "github.com/Abhishekb23",
      href: "https://github.com/Abhishekb23",
    },
    {
      icon: <FaLinkedin className="text-blue-400 text-2xl" />,
      label: "LinkedIn",
      value: "linkedin.com/in/abhishek-barman23",
      href: "https://www.linkedin.com/in/abhishek-barman23",
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden"
    >
      {/* Subtle animated background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15),transparent_70%)] animate-pulse" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        {/* Animated heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold mb-10 animate-fade-in-up">
          Contact <span className="text-blue-400">Me</span>
        </h2>

        {/* Contact cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {contacts.map((c, i) => (
            <a
              key={i}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center space-y-2 transition-all duration-300 hover:-translate-y-2 hover:bg-white/20 hover:border-blue-400 shadow-lg"
            >
              <div className="transition-transform duration-300 group-hover:scale-110">
                {c.icon}
              </div>
              <p className="text-lg font-semibold">{c.label}</p>
              <p className="text-sm text-gray-300 group-hover:text-blue-300">
                {c.value}
              </p>
            </a>
          ))}
        </div>

        {/* Optional Contact Form (Enable if needed) */}
        {/*
        <div className="mt-16">
          <h3 className="text-2xl font-semibold mb-4">Send a Message</h3>
          <form className="max-w-lg mx-auto space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-lg bg-white/10 border border-gray-600 focus:outline-none focus:border-blue-400"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded-lg bg-white/10 border border-gray-600 focus:outline-none focus:border-blue-400"
            />
            <textarea
              placeholder="Your Message"
              className="w-full p-3 rounded-lg bg-white/10 border border-gray-600 focus:outline-none focus:border-blue-400 h-32"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg font-semibold shadow-md transition"
            >
              Send Message
            </button>
          </form>
        </div>
        */}
      </div>
    </section>
  );
}
