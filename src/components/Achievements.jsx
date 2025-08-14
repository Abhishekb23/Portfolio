import React from "react";

export default function Achievements() {
  return (
    <section id="achievements" className="py-16 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-8">Certifications & Achievements</h2>
        <ul className="list-disc pl-6 space-y-2">
          {/* Certifications */}
          <li>
            <a 
              href="https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL23CS49S6378024504046198" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-blue-400 hover:underline"
            >
              NPTEL: Java Programming – IIT Kharagpur
            </a>
          </li>
          <li>
            <a 
              href="https://archive.nptel.ac.in/content/noc/NOC23/SEM2/Ecertificates/106/noc23-cs85/Course/NPTEL23CS85S73770014920072765.pdf" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-blue-400 hover:underline"
            >
              NPTEL: Data Structures & Algorithms using Java (Elite) – IIT Kharagpur
            </a>
          </li>
          <li>
            <a 
              href="https://drive.google.com/file/d/11TwvzGzGrqorY2zcAWhgjlRWxc8VZgPo/view?usp=drivesdk" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-blue-400 hover:underline"
            >
              HackerRank: SQL (Intermediate)
            </a>
          </li>
          <li>
            <a 
              href="https://drive.google.com/file/d/12c2crqQavA13KoqQmGqGqTUZ5CLNRfuN/view?usp=drivesdk" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-blue-400 hover:underline"
            >
              HackerRank: Java (Intermediate)
            </a>
          </li>

          {/* Achievements */}
          <li>3rd position in institute-level competitive coding competition</li>
          <li>Participant in multiple hackathons including Techfest Shri Ram Group</li>
          <li>Built multiple real-world projects for personal & college use</li>
        </ul>
      </div>
    </section>
  );
}
