import { motion } from "framer-motion";

export default function Skills() {
  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="pt-20 p-10 bg-gray-900 text-white"
    >
      <h2 className="text-3xl text-cyan-400 font-bold text-center">
        Skills
      </h2>

      <div className="grid md:grid-cols-2 gap-8 mt-10 max-w-5xl mx-auto">

        {/* SOFTWARE CARD */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="p-6 rounded-xl bg-black/40 border border-gray-700 
                     hover:shadow-cyan-500/50 hover:shadow-lg transition duration-300"
        >
          <h3 className="text-xl text-cyan-300 font-semibold mb-4">
            💻 Software Skills
          </h3>

          <ul className="space-y-3 text-gray-300">
            <li>✔ C</li>
            <li>✔ C++</li>
            <li>✔ Python</li>
            <li>✔ Java (Basic)</li>
          </ul>
        </motion.div>

        {/* HARDWARE CARD */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="p-6 rounded-xl bg-black/40 border border-gray-700 
                     hover:shadow-cyan-500/50 hover:shadow-lg transition duration-300"
        >
          <h3 className="text-xl text-cyan-300 font-semibold mb-4">
            🔌 Hardware Skills
          </h3>

          <ul className="space-y-3 text-gray-300">
            <li>✔ Arduino</li>
            <li>✔ ESP32</li>
            <li>✔ Sensors & Modules</li>
            <li>✔ Project Equipment Handling</li>
          </ul>
        </motion.div>

      </div>
    </motion.section>
  );
}