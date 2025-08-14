import React from "react";

export default function Home() {
  return (
    <section className="h-screen flex flex-col justify-center items-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white text-center px-4">
      {/* Animated Intro */}
      <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-bounce">
        Hi, I'm <span className="text-blue-400">Abhishek Barman</span>
      </h1>

      {/* Profession */}
      <p className="text-lg md:text-2xl text-gray-300">
        Full Stack Developer | Java | .NET | Angular
      </p>

      {/* Call to Action */}
      <button className="mt-6 px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg shadow-lg transition duration-300">
        View My Work
      </button>
    </section>
  );
}
