import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Certificates from "./components/Certificates";  // ✅ ADDED
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import ParticleBackground from "./components/ParticleBackground";

function App() {
  return (
    <>
      <ParticleBackground />
      <Navbar />
      <Home />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <Certificates />   {/* ✅ ADDED HERE */}
      <Resume />
      <Contact />
    </>
  );
}

export default App;