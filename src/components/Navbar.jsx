export default function Navbar() {
  const phoneNumber = "917397593097";

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      "Hi Guhan, I saw your portfolio and want to connect!"
    );

    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <nav className="fixed top-0 w-full bg-black text-white flex justify-center gap-8 p-4 border-b border-gray-800 z-50">
      {["Home","About","Skills","Projects","Achievements","Certificates","Resume"].map((item) => (
        <a
          key={item}
          href={`#${item.toLowerCase()}`}
          className="hover:text-cyan-400 transition duration-300 hover:scale-110"
        >
          {item}
        </a>
      ))}

      {/* WHATSAPP BUTTON */}
      <button
        onClick={handleWhatsApp}
        className="text-green-400 hover:text-green-300 transition duration-300 font-semibold"
      >
        Contact 💬
      </button>
    </nav>
  );
}