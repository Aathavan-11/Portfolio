import { motion } from "framer-motion";
import { useState } from "react";
import emailjs from "emailjs-com";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "YOUR_SERVICE_ID",   // 🔥 replace
        "YOUR_TEMPLATE_ID",  // 🔥 replace
        form,
        "YOUR_PUBLIC_KEY"    // 🔥 replace
      )
      .then(
        () => {
          setStatus("Message sent successfully ✅");
          setForm({ name: "", email: "", message: "" });
        },
        () => {
          setStatus("Failed to send ❌");
        }
      );
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="pt-20 p-10 bg-gray-900 text-white"
    >
      <h2 className="text-3xl text-cyan-400 font-bold text-center">
        Contact
      </h2>

      <p className="text-center mt-3 text-gray-400">
        Have a project idea or want to collaborate? Let’s work together.
      </p>

      <div className="grid md:grid-cols-2 gap-10 mt-10 max-w-5xl mx-auto">

        {/* LEFT - MY DETAILS */}
        <div className="p-6 rounded-xl bg-black/40 border border-gray-700">
          <h3 className="text-xl text-cyan-300 font-semibold mb-4">
            My Details
          </h3>

          <p className="mt-2">
            📧{" "}
            <a
              href="mailto:guhanaathavan@gmail.com"
              className="text-cyan-400 hover:underline"
            >
              guhanaathavan@gmail.com
            </a>
          </p>

          <p className="mt-2">
            📱{" "}
            <a
              href="tel:+917397593097"
              className="text-cyan-400 hover:underline"
            >
              +91 7397593097
            </a>
          </p>

          <p className="mt-2">
            📍{" "}
            <span className="text-gray-300">
              Chennai, Tamil Nadu, India
            </span>
          </p>

          <p className="mt-2">
            🔗{" "}
            <a
              href="https://www.linkedin.com/in/s-aathavan-865435353"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:underline"
            >
              LinkedIn Profile
            </a>
          </p>

          <p className="mt-2">
            💻{" "}
            <a
              href="https://github.com/Aathavan-11"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:underline"
            >
              GitHub Profile
            </a>
          </p>
        </div>

        {/* RIGHT - FORM */}
        <form
          onSubmit={sendEmail}
          className="p-6 rounded-xl bg-black/40 border border-gray-700"
        >
          <h3 className="text-xl text-cyan-300 font-semibold mb-4">
            Work Together 🚀
          </h3>

          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full p-2 mb-3 rounded bg-gray-800 border border-gray-600 focus:outline-none focus:border-cyan-400"
          />

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full p-2 mb-3 rounded bg-gray-800 border border-gray-600 focus:outline-none focus:border-cyan-400"
          />

          <textarea
            name="message"
            placeholder="Describe your idea / project"
            value={form.message}
            onChange={handleChange}
            required
            className="w-full p-2 mb-3 rounded bg-gray-800 border border-gray-600 focus:outline-none focus:border-cyan-400"
          />

          <button
            type="submit"
            className="w-full bg-cyan-500 py-2 rounded-lg hover:bg-cyan-600 transition shadow-cyan-500/50 hover:shadow-lg"
          >
            Send Message 🚀
          </button>

          {status && (
            <p className="mt-3 text-sm text-center text-green-400">
              {status}
            </p>
          )}
        </form>

      </div>
    </motion.section>
  );
}