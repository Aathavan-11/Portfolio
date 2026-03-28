import { useState } from "react";
import { motion } from "framer-motion";

const achievements = [
  {
    title: "IDEATHON 2025",
    short: "Second Runner-Up 🥈",
    desc: "Secured Second Runner-Up position in IDEATHON 2025 organized by Dayananda Sagar University for presenting an innovative idea solution.",
    images: ["/idea1.jpg", "/idea2.jpg"],
  },
  {
    title: "PROXPO 2K26",
    short: "Won 2nd Prize 🥈",
    desc: "Won 2nd Prize (Certificate of Merit) at PROXPO 2K26 for developing the project 'Earthquake-Stabilized Dialysis System for Patient Safety During Seismic Events'.",
    images: ["/proxpo1.jpg", "/proxpo2.jpg"],
  },
  {
    title: "IEEE SMARTATHON 2026",
    short: "Top 10 Teams 🏆",
    desc: "Successfully completed a 24-hour IEEE SMARTATHON 2026 hackathon conducted at St. Joseph’s College of Engineering and secured a position among the Top 10 teams.",
    images: ["/ieee1.jpg", "/ieee2.jpg"],
  },
];

export default function Achievements() {
  const [selected, setSelected] = useState(null);

  return (
    <motion.section
      id="achievements"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="pt-20 p-10 bg-gray-900 text-white"
    >
      <h2 className="text-3xl text-cyan-400 font-bold text-center">
        Achievements
      </h2>

      {/* CARDS */}
      <div className="grid md:grid-cols-3 gap-6 mt-10 max-w-6xl mx-auto">
        {achievements.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            onClick={() => setSelected(item)}
            className="cursor-pointer p-6 rounded-xl bg-black/40 border border-gray-700 
                       hover:shadow-cyan-500/50 hover:shadow-lg transition duration-300"
          >
            <h3 className="text-lg font-semibold text-cyan-300">
              {item.title}
            </h3>

            <p className="text-gray-400 mt-2">
              {item.short}
            </p>

            <p className="text-sm text-gray-500 mt-3">
              Click to view details →
            </p>
          </motion.div>
        ))}
      </div>

      {/* POPUP */}
      {selected && (
        <div className="fixed inset-0 bg-black/80 flex justify-center items-center z-50">
          <div className="bg-gray-900 p-6 rounded-xl max-w-3xl w-full relative">

            <button
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3 text-white text-xl"
            >
              ✖
            </button>

            <h3 className="text-2xl text-cyan-400 font-bold">
              {selected.title}
            </h3>

            <p className="mt-3 text-gray-300">
              {selected.desc}
            </p>

            <div className="grid grid-cols-2 gap-4 mt-5">
              {selected.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt="achievement"
                  className="rounded-lg border border-gray-700 hover:scale-105 transition"
                />
              ))}
            </div>

          </div>
        </div>
      )}
    </motion.section>
  );
}