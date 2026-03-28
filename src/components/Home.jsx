import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

export default function Home() {
  return (
    <section
      id="home"
      className="h-screen flex flex-col md:flex-row justify-center items-center text-center md:text-left bg-black text-white px-6 gap-10"
    >
      {/* LEFT SIDE (TEXT) */}
      <div>
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl font-bold text-cyan-400 drop-shadow-[0_0_20px_cyan]"
        >
          Aathavan S
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 text-xl"
        >
          EEE Student | Electrical & Power Systems Enthusiast
        </motion.p>

        <TypeAnimation
          sequence={[
            "Building intelligent electrical solutions ⚡",
            2000,
            "Power Systems | Embedded | Automation ⚡",
            2000,
          ]}
          wrapper="p"
          speed={50}
          repeat={Infinity}
          className="mt-3 text-gray-400"
        />

        <div className="mt-6 flex gap-4 justify-center md:justify-start">
          <a
            href="#projects"
            className="bg-cyan-500 px-5 py-2 rounded-lg hover:bg-cyan-600 transition shadow-cyan-500/50 hover:shadow-lg"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="border border-cyan-500 px-5 py-2 rounded-lg hover:bg-cyan-500 transition shadow-cyan-500/50 hover:shadow-lg"
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* RIGHT SIDE (PROFILE IMAGE) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="flex justify-center"
      >
        <img
          src="/profile.jpg"
          alt="Profile"
          className="w-64 h-64 object-cover rounded-full border-4 border-cyan-400 shadow-cyan-500/50 shadow-lg"
        />
      </motion.div>
    </section>
  );
}