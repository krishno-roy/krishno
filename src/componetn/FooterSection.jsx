import React from "react";
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  MessageCircle,
} from "lucide-react"; // npm install lucide-react

const FooterSection = () => {
  return (
    <footer className="bg-black text-gray-400 py-12 px-6 relative border-t border-gray-700">
      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
        <p>© {new Date().getFullYear()} Trackingbygtm Agency. All rights reserved.</p>

        {/* Social Links */}
       {/* Social Links */}
<div className="flex items-center space-x-4">
  <a
    href="https://www.facebook.com/profile.php?id=61574827814281"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-white transition"
  >
    <Facebook size={22} />
  </a>

  <a
    href="https://www.instagram.com/krishnooroy/"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-white transition"
  >
    <Instagram size={22} />
  </a>

  <a
    href="https://www.linkedin.com/in/krishno-rooy"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-white transition"
  >
    <Linkedin size={22} />
  </a>

  <a
    href="https://x.com/KRISHNO30461710"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-white transition"
  >
    <Twitter size={22} />
  </a>
</div>


        <p>
          Made with <span className="text-red-500">❤️</span> by{" "}
          <span className="text-white font-semibold">Krishno</span>
        </p>
      </div>

      {/* WhatsApp Floating Button */}
      <a
  href="https://wa.me/8801738612417"
  target="_blank"
  rel="noopener noreferrer"
  className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition transform hover:scale-110 z-[9999]"
>
  <MessageCircle size={28} />
</a>

    </footer>
  );
};

export default FooterSection;
