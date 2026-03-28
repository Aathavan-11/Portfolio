import { motion } from "framer-motion";

export default function Resume() {
  return (
    <motion.section
      id="resume"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="pt-20 p-10 bg-gray-900 text-white text-center"
    >
      <h2 className="text-3xl text-cyan-400 font-bold">Resume</h2>

      <p className="mt-4 text-gray-400">
        Download my resume to explore my skills, projects, and achievements.
      </p>

      {/* Buttons */}
      <div className="mt-6 flex justify-center gap-4">

        {/* Download */}
        <a
          href="/resume.pdf"
          download
          className="bg-cyan-500 px-6 py-3 rounded-lg hover:bg-cyan-600 transition shadow-cyan-500/50 hover:shadow-lg"
        >
          Download Resume 📄
        </a>

        {/* View */}
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-cyan-500 px-6 py-3 rounded-lg hover:bg-cyan-500 transition shadow-cyan-500/50 hover:shadow-lg"
        >
          View Resume 👀
        </a>

      </div>
    </motion.section>
  );
}