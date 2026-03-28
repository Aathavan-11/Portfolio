export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black text-white flex justify-center gap-8 p-4 border-b border-gray-800 z-50">
      {[
        "Home",
        "About",
        "Skills",
        "Projects",
        "Achievements",
        "Certificates",   // ✅ ADDED
        "Resume",
        "Contact"
      ].map((item) => (
        <a
          key={item}
          href={`#${item.toLowerCase()}`}
          className="hover:text-cyan-400 transition duration-300 hover:scale-110"
        >
          {item}
        </a>
      ))}
    </nav>
  );
}