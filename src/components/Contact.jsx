import React from "react";
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-16 bg-gray-100 text-gray-900">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Contact Me</h2>

        <div className="flex flex-col items-center space-y-4">
          <p className="flex items-center space-x-3">
            <FaEnvelope className="text-blue-500 text-xl" />
            <a
              href="mailto:abhishek.barman.dev@gmail.com"
              className="text-blue-500 hover:underline"
            >
              abhishek.barman.dev@gmail.com
            </a>
          </p>

          <p className="flex items-center space-x-3">
            <FaPhone className="text-blue-500 text-xl" />
            <a
              href="tel:+919301940183"
              className="text-blue-500 hover:underline"
            >
              +91-9301940183
            </a>
          </p>

          <p className="flex items-center space-x-3">
            <FaGithub className="text-blue-500 text-xl" />
            <a
              href="https://github.com/Abhishekb23"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            > 
              github.com
            </a>
          </p>

          <p className="flex items-center space-x-3">
            <FaLinkedin className="text-blue-500 text-xl" />
            <a
              href="https://www.linkedin.com/in/abhishek-barman23"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              linkedin.com/in/abhishek-barman23
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
