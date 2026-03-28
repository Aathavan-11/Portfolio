import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="pt-20 p-10 bg-gray-900 text-white"
    >
      <h2 className="text-3xl text-cyan-400 font-bold text-center">
        About Me
      </h2>

      {/* INTRO */}
      <p className="mt-6 text-center text-gray-300 max-w-3xl mx-auto">
        I am an Electrical and Electronics Engineering student passionate about
        power systems, embedded applications, and smart electrical solutions.
      </p>

      {/* TAG LINE */}
      <p className="text-center text-cyan-400 mt-3">
        ⚡ Power Systems | Embedded | Automation
      </p>

      {/* MAIN GRID */}
      <div className="grid md:grid-cols-2 gap-8 mt-10 max-w-5xl mx-auto">

        {/* WHAT DRIVES ME */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="p-6 rounded-xl bg-black/40 border border-gray-700 
                     hover:shadow-cyan-500/40 hover:shadow-lg transition duration-300"
        >
          <h3 className="text-xl text-cyan-300 font-semibold mb-4">
            💡 What Drives Me
          </h3>

          <p className="text-gray-300 leading-relaxed">
            I am passionate about solving real-world problems using electrical
            systems, automation, and intelligent technologies. I aim to build
            solutions that improve efficiency, safety, and sustainability.
          </p>
        </motion.div>

        {/* QUICK STATS */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="p-6 rounded-xl bg-black/40 border border-gray-700 
                     hover:shadow-cyan-500/40 hover:shadow-lg transition duration-300 flex flex-col justify-center"
        >
          <h3 className="text-xl text-cyan-300 font-semibold mb-4 text-center">
            📊 Quick Stats
          </h3>

          <div className="space-y-4 text-center">

            <p className="text-lg">
              <span className="text-cyan-400 font-bold text-2xl">3+</span> Projects
            </p>

            <p className="text-lg">
              <span className="text-cyan-400 font-bold text-2xl">1+</span> Hackathons
            </p>

            <p className="text-lg">
              <span className="text-cyan-400 font-bold text-2xl">8+</span> Technologies
            </p>

          </div>
        </motion.div>

      </div>
    </motion.section>
  );
}