import React from "react";
import { motion } from "framer-motion";
import { FaMedal, FaCertificate, FaTrophy } from "react-icons/fa";

export default function Achievements() {
  const achievements = [
    {
      title: "NPTEL: Java Programming – IIT Kharagpur",
      link: "https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL23CS49S6378024504046198",
      icon: <FaCertificate className="text-blue-400 text-2xl" />,
    },
    {
      title:
        "NPTEL: Data Structures & Algorithms using Java (Elite) – IIT Kharagpur",
      link: "https://archive.nptel.ac.in/content/noc/NOC23/SEM2/Ecertificates/106/noc23-cs85/Course/NPTEL23CS85S73770014920072765.pdf",
      icon: <FaCertificate className="text-blue-400 text-2xl" />,
    },
    {
      title: "HackerRank: SQL (Intermediate)",
      link: "https://drive.google.com/file/d/11TwvzGzGrqorY2zcAWhgjlRWxc8VZgPo/view?usp=drivesdk",
      icon: <FaCertificate className="text-blue-400 text-2xl" />,
    },
    {
      title: "HackerRank: Java (Intermediate)",
      link: "https://drive.google.com/file/d/12c2crqQavA13KoqQmGqGqTUZ5CLNRfuN/view?usp=drivesdk",
      icon: <FaCertificate className="text-blue-400 text-2xl" />,
    },
  ];

  const personalAchievements = [
    {
      title: "3rd position in institute-level competitive coding competition",
      icon: <FaTrophy className="text-yellow-400 text-2xl" />,
    },
    {
      title: "Participant in multiple hackathons including Techfest Shri Ram Group",
      icon: <FaMedal className="text-green-400 text-2xl" />,
    },
    {
      title: "Built multiple real-world projects for personal & college use",
      icon: <FaMedal className="text-purple-400 text-2xl" />,
    },
  ];

  return (
    <section
      id="achievements"
      className="relative py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden"
    >
      {/* Subtle glow background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15),transparent_70%)] animate-pulse" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Animated Heading */}
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold text-center mb-12"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Certifications & <span className="text-blue-400">Achievements</span>
        </motion.h2>

        {/* Certifications Section */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {achievements.map((item, index) => (
            <motion.a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-4 hover:bg-white/20 hover:border-blue-400 transition-all duration-300 shadow-lg"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              {item.icon}
              <p className="text-gray-300 hover:text-blue-300 transition">
                {item.title}
              </p>
            </motion.a>
          ))}
        </div>

        {/* Personal Achievements */}
        <motion.div
          className="grid md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {personalAchievements.map((a, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center text-center bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:-translate-y-2 hover:bg-white/20 transition-all duration-300"
            >
              {a.icon}
              <p className="mt-3 text-gray-300">{a.title}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
      }
