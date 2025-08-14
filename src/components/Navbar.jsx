import React, { useState } from "react";
import { Menu, X } from "lucide-react"; // using lucide-react for icons

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed w-full bg-gray-900 text-white shadow-lg z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-400">Abhishek</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6">
          <li><a href="#home" className="hover:text-blue-400">Home</a></li>
          <li><a href="#about" className="hover:text-blue-400">About</a></li>
          <li><a href="#skills" className="hover:text-blue-400">Skills</a></li>
          <li><a href="#projects" className="hover:text-blue-400">Projects</a></li>
          <li><a href="#achievements" className="hover:text-blue-400">Achievements</a></li>
          <li><a href="#contact" className="hover:text-blue-400">Contact</a></li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={toggleMenu}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Items */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 px-4 pb-4 space-y-2">
          <a href="#home" className="block hover:text-blue-400" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#about" className="block hover:text-blue-400" onClick={() => setIsOpen(false)}>About</a>
          <a href="#skills" className="block hover:text-blue-400" onClick={() => setIsOpen(false)}>Skills</a>
          <a href="#projects" className="block hover:text-blue-400" onClick={() => setIsOpen(false)}>Projects</a>
          <a href="#achievements" className="block hover:text-blue-400" onClick={() => setIsOpen(false)}>Achievements</a>
          <a href="#contact" className="block hover:text-blue-400" onClick={() => setIsOpen(false)}>Contact</a>
        </div>
      )}
    </nav>
  );
}
