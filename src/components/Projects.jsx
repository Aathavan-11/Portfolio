import { motion } from "framer-motion";

const projectData = [
  {
    title: "Parking Finder System",
    desc: "Developed a smart web-based system to locate nearby parking spaces with real-time navigation features. Focused on improving urban mobility and smart city solutions.",
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Earthquake-Stabilized Dialysis System",
    desc: "Designed and developed a safety-focused prototype to protect dialysis patients during seismic events. The system detects ground vibrations using MPU6050 sensors and activates a stabilizing mechanism to maintain machine balance.",
    tech: ["Arduino", "MPU6050", "Servo Motor", "Sensors"],
  },
];

export default function Projects() {
  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="pt-20 p-10 bg-gray-900 text-white"
    >
      <h2 className="text-3xl text-cyan-400 font-bold text-center">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-8 mt-10 max-w-5xl mx-auto">

        {projectData.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.3 }}
            className="p-6 border border-gray-700 rounded-xl bg-black/50 backdrop-blur-md
                       hover:scale-105 hover:shadow-cyan-500/50 hover:shadow-lg
                       transition duration-300"
          >
            <h3 className="text-xl font-semibold text-cyan-300">
              {project.title}
            </h3>

            <p className="text-gray-400 mt-3">
              {project.desc}
            </p>

            {/* Tech Stack */}
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="text-sm px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}

      </div>
    </motion.section>
  );
}