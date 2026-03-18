import React from "react";
import { CheckCircle } from "lucide-react";
import Image from "../assets/krishno.jpg";


const AboutSection = () => {
  return (
    <section className="relative text-white py-20 px-6 md:px-16 overflow-hidden bg-[#000000]" id="about">
      

      {/* 🔹 Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80 backdrop-blur-sm"></div>

      {/* 🔹 Content */}
      <div className="relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Left Section */}
        <div className="md:w-1/2 space-y-6 animate-fadeInLeft">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Full-Funnel Tracking to <br /> Scale Profitably
          </h2>

          {/* Profile Info */}
          <div className="flex items-center gap-3 mt-6">
            <img
              src={Image}
              alt="Profile"
              className="w-14 h-14 rounded-full border-2 border-white/80 shadow-md"
            />
            <div>
              <h3 className="font-semibold text-lg">KRISHNO ROY</h3>
              <p className="text-sm text-gray-300">5,763 Followers</p>
              <a
                href="#"
                className="text-yellow-400 text-sm hover:underline font-semibold"
              >
                ★★★★★ 500+ Tracking Projects
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-4 mt-6">
            {[
              { stat: "300%↑", label: "Ad Revenue" },
              { stat: "35%↓", label: "Lower Cost" },
              { stat: "4:1↑", label: "Average ROAS" },
              { stat: "2.7X↑", label: "ROI" },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-4 w-[140px] text-center hover:scale-105 transition-transform"
              >
                <p className="text-2xl font-bold text-white">
                  {item.stat}
                </p>
                <p className="text-sm text-gray-300">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Section */}
        <div className="md:w-1/2 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-2xl p-8 relative transform hover:rotate-0 -rotate-3 transition-transform duration-500 animate-fadeInRight">
          <ul className="space-y-4">
            {[
              "Google Ads Conversion Tracking",
              "Facebook Pixel & Conversion API",
              "First-Party Server-Side Tracking",
              "Google Analytics 4 Funnel Tracking",
              "Offline Conversion Setup for Ads",
            ].map((service, index) => (
              <li key={index} className="flex items-center gap-3">
                <CheckCircle className="text-green-400 w-5 h-5" />
                <span className="text-lg font-medium text-gray-200">
                  {service}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
