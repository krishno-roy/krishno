import React, { useState, useEffect } from "react";
import Logo from "../assets/Logo.png";

const Navbar = () => {
  const [navScrolled, setNavScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const yOffset = -80; // Offset for fixed navbar

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => setNavScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setMenuOpen(false); // Close mobile menu
    }
  };

  const sections = ["home", "about", "services", "testimonial", "pricing", "contact"];

  return (
   <nav
  className={`fixed top-0 left-0 w-full flex justify-between items-center px-4 sm:px-6 md:px-10 z-50 transition-all duration-700 ${
    navScrolled
      ? "backdrop-blur-md bg-[rgba(10,25,49,0.9)] shadow-lg"
      : "bg-transparent"
  }`}
>
      {/* Logo */}
      <div className="flex items-center gap-2">
        <button onClick={() => scrollToSection("home")}>
          <img src={Logo} alt="Logo" className="h-12 sm:h-14 md:h-16" />
        </button>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-6 text-base md:text-lg font-semibold">
        {sections.map((section) => (
          <li key={section}>
            <button
              onClick={() => scrollToSection(section)}
              className="hover:text-[#7A68F8] transition py-2 px-3 rounded-lg hover:bg-white/10"
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </button>
          </li>
        ))}
      </ul>

      {/* Buttons (Desktop) */}
      <div className="hidden md:flex items-center gap-4">
        <button
          onClick={() => scrollToSection("audit")}
          className="relative overflow-hidden py-3 px-7 rounded-full border-2 border-white/80 text-white bg-gradient-to-r from-[#0a1931] to-[#1a2b4d] font-semibold transition-all duration-500 hover:shadow-[0_0_25px_rgba(122,104,248,0.5)] hover:border-[#7A68F8] hover:scale-105 group"
        >
          <span className="relative z-10">Free Audit</span>
          <span className="absolute inset-0 overflow-hidden rounded-full">
            <span className="absolute -top-8 left-1/2 w-24 h-24 bg-white/30 blur-md opacity-0 rotate-[25deg] group-hover:opacity-100 group-hover:animate-[wind_1.5s_ease-in-out] transition-opacity duration-300" />
          </span>
        </button>

        <button
          onClick={() => scrollToSection("booking")}
          className="relative py-3 px-7 rounded-full bg-gradient-to-r from-[#5b5bff] via-[#7A68F8] to-[#9b59b6] font-semibold text-white transition-all duration-500 hover:shadow-[0_0_30px_rgba(122,104,248,0.6)] hover:scale-105 hover:from-[#9b59b6] hover:via-[#7A68F8] hover:to-[#5b5bff] group overflow-hidden"
        >
          <span className="relative z-10">Book a Call</span>
          <span className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
        </button>
      </div>

      {/* Mobile Hamburger */}
      <div className="md:hidden flex items-center z-[100]">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="focus:outline-none p-2 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20"
          aria-label="Toggle Menu"
        >
          {menuOpen ? (
            <span className="text-white text-2xl font-bold w-6 h-6 flex items-center justify-center">✕</span>
          ) : (
            <div className="space-y-1.5">
              <span className="block w-6 h-0.5 bg-white transition-all duration-300"></span>
              <span className="block w-6 h-0.5 bg-white transition-all duration-300"></span>
              <span className="block w-4 h-0.5 bg-white transition-all duration-300"></span>
            </div>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 w-80 h-screen bg-gradient-to-b from-[#0a1931] to-[#1a2b4d] backdrop-blur-lg shadow-2xl border-l border-white/10 transform transition-all duration-500 ease-in-out z-[90] overflow-y-auto ${
          menuOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        }`}
      >
        <div className="flex flex-col gap-8 mt-32 px-8 pb-10">
          {sections.map((section) => (
            <button
              key={section}
              onClick={() => scrollToSection(section)}
              className="text-left py-4 px-6 text-xl font-semibold text-white rounded-2xl bg-white/5 hover:bg-white/10 hover:text-[#7A68F8] border border-white/10 hover:border-[#7A68F8]/30 transition-all duration-300 transform hover:translate-x-2 hover:shadow-lg"
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </button>
          ))}
          
          <div className="flex flex-col gap-4 mt-4">
            <button
              onClick={() => scrollToSection("audit")}
              className="w-full py-4 px-6 rounded-2xl border-2 border-white/80 text-white bg-gradient-to-r from-[#0a1931] to-[#1a2b4d] font-semibold text-lg transition-all duration-500 hover:shadow-[0_0_25px_rgba(122,104,248,0.5)] hover:border-[#7A68F8] hover:scale-105"
            >
              Free Audit
            </button>
            
            <button
              onClick={() => scrollToSection("booking")}
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#5b5bff] via-[#7A68F8] to-[#9b59b6] font-semibold text-lg text-white transition-all duration-500 hover:shadow-[0_0_30px_rgba(122,104,248,0.6)] hover:scale-105 hover:from-[#9b59b6] hover:via-[#7A68F8] hover:to-[#5b5bff]"
            >
              Book a Call
            </button>
          </div>
        </div>
      </div>

      {/* Click outside to close menu */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[80] md:hidden"
        />
      )}

      {/* Wind animation keyframes */}
      <style>{`
        @keyframes wind {
          0% { transform: translate(-50%, -100%) rotate(20deg); opacity: 0; }
          40% { opacity: 0.8; }
          100% { transform: translate(-50%, 150%) rotate(25deg); opacity: 0; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;