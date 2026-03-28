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
      <h2 className="text-3xl text-cyan-400 font-bold">About Me</h2>

      <p className="mt-4 text-gray-300 max-w-3xl">
        I am an Electrical and Electronics Engineering student passionate about power systems,
        embedded applications, and smart electrical solutions. I enjoy solving real-world problems
        involving energy, automation, and intelligent systems.
      </p>
    </motion.section>
  );
}