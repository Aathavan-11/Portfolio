import { motion } from "framer-motion";

const certificates = [
  {
    title: "IEEE SMARTATHON 2026",
    issuer: "St. Joseph’s College of Engineering",
  },
  {
    title: "PROXPO 2K26",
    issuer: "Velammal Engineering College",
  },
  {
    title: "IDEATHON 2025",
    issuer: "Dayananda Sagar University",
  },
];

export default function Certificates() {
  return (
    <section id="certificates" className="pt-20 p-10 bg-gray-900 text-white">
      <h2 className="text-3xl text-cyan-400 font-bold text-center">
        Certificates
      </h2>

      {/* CARDS */}
      <div className="grid md:grid-cols-3 gap-6 mt-10 max-w-6xl mx-auto">
        {certificates.map((item, index) => (
          <motion.a
            key={index}
            href="https://www.linkedin.com/in/s-aathavan-865435353"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="p-5 bg-black/50 border border-gray-700 rounded-xl 
                       hover:shadow-cyan-500/50 hover:shadow-lg transition duration-300 cursor-pointer"
          >
            <h3 className="text-lg font-semibold text-cyan-300">
              {item.title}
            </h3>

            <p className="text-gray-400 mt-2 text-sm">
              {item.issuer}
            </p>

            <p className="text-xs text-gray-500 mt-3">
              View on LinkedIn →
            </p>
          </motion.a>
        ))}
      </div>

      {/* VIEW ALL BUTTON */}
      <div className="text-center mt-10">
        <a
          href="https://www.linkedin.com/in/s-aathavan-865435353"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-cyan-500 px-6 py-3 rounded-lg hover:bg-cyan-600 transition shadow-cyan-500/50 hover:shadow-lg"
        >
          View All Certificates 🔗
        </a>
      </div>
    </section>
  );
}