import React, { useState, useEffect } from "react";
import {
  FaCcStripe,
  FaCheck,
  FaFacebookSquare,
  FaLinkedin,
  FaWordpress,
} from "react-icons/fa";
import { FaFigma } from "react-icons/fa6";
import HeroImage from "../assets/krishno.jpg";
import {
  SiGoogleanalytics,
  SiGoogletagmanager,
  SiLooker,
} from "react-icons/si";
import Navbar from "./Navbar";
import { motion } from "framer-motion";
import { RiDownload2Fill } from "react-icons/ri";
import { FiPhoneCall } from "react-icons/fi";

const HeroSection = () => {
  const platforms = ["Fiverr", "UpWork", "Freelancer.com", "LinkedIn"];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % platforms.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const floatVariants = {
    float: {
      y: ["0%", "-10%", "0%"],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div
      id="home"
      className="relative w-full min-h-screen bg-[#03070f] text-white flex flex-col items-center justify-center overflow-x-hidden"
    >
      <Navbar />

      {/* Background Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,#1f2a44_1px,transparent_1px)] bg-[length:20px_20px]" />

      {/* Floating Icons (Responsive Safe Positioning) */}
      <motion.div variants={floatVariants} animate="float" className="absolute top-16 left-2 sm:left-6">
        <FaWordpress className="text-[#00749C] text-4xl sm:text-5xl opacity-80" />
      </motion.div>

      <motion.div variants={floatVariants} animate="float" className="absolute top-40 left-[10%]">
        <SiGoogletagmanager className="text-[#31A8FF] text-4xl sm:text-5xl opacity-80" />
      </motion.div>

      <motion.div variants={floatVariants} animate="float" className="absolute top-1/2 left-2 sm:left-6">
        <SiGoogleanalytics className="text-[#FF9A00] text-4xl sm:text-5xl opacity-80" />
      </motion.div>

      <motion.div variants={floatVariants} animate="float" className="absolute bottom-40 left-[10%]">
        <SiLooker className="text-[#02A6F2] text-4xl sm:text-5xl opacity-80" />
      </motion.div>

      <motion.div variants={floatVariants} animate="float" className="absolute top-1/3 right-4 sm:right-8">
        <FaCcStripe className="text-[#14A800] text-4xl sm:text-5xl opacity-80" />
      </motion.div>

      <motion.div variants={floatVariants} animate="float" className="absolute bottom-60 right-4 sm:right-8">
        <FaFacebookSquare className="text-[#F44336] text-4xl sm:text-5xl opacity-80" />
      </motion.div>

      <motion.div variants={floatVariants} animate="float" className="absolute bottom-16 right-[10%]">
        <FaLinkedin className="text-[#85C441] text-4xl sm:text-5xl opacity-80" />
      </motion.div>

      <motion.div variants={floatVariants} animate="float" className="absolute top-20 right-[10%]">
        <FaFigma className="text-[#F24E1E] text-4xl sm:text-5xl opacity-80" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl px-4 sm:px-6 pt-28 flex flex-col items-center text-center">

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="bg-[#141f38] rounded-full px-6 py-1 mb-6 border border-[#2c3e75]"
        >
          500+ <span className="text-yellow-400">business</span> data tracking successfully
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="text-3xl sm:text-4xl font-bold leading-tight"
        >
          Fix tracking now to stop wasting ads spend
          <br className="hidden sm:block" />
          and increase conversions
        </motion.h1>

        {/* Features */}
        <div className="mt-6 flex flex-col sm:flex-row gap-4 sm:gap-8">
          <div className="flex items-center gap-2">
            <FaCheck className="text-green-500" /> Tracking in 3 Hours
          </div>
          <div className="flex items-center gap-2">
            <FaCheck className="text-green-500" /> I Manage Everything
          </div>
          <div className="flex items-center gap-2">
            <FaCheck className="text-green-500" /> 24/7 Expert Support
          </div>
        </div>

        {/* Profile Image */}
        <motion.img
          src={HeroImage}
          alt="Krishno Roy"
          className="h-36 w-36 rounded-full ring-4 ring-[#7A68F8] object-cover shadow-xl mt-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        />

        <p className="mt-6 text-gray-300">Hello, My name is</p>

        <h2 className="text-4xl sm:text-5xl font-bold mt-2">
          <span className="text-white">KRISHNO </span>
          <span className="text-[#7A68F8]">ROY</span>
        </h2>

        <p className="mt-4 text-gray-300">
          A passionate <span className="text-white font-semibold">freelancer</span> who works on
        </p>

        {/* Typewriter */}
        <div className="relative h-10 mt-2 flex justify-center items-center">
          <span key={currentIndex} className="typewriter text-2xl font-bold text-[#14A800]">
            {platforms[currentIndex]}
          </span>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 mt-10 mb-20">

          <motion.button
            onClick={() => {
              const target = document.getElementById("booking");
              if (target) target.scrollIntoView({ behavior: "smooth" });
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="text-lg font-semibold py-3 px-8 rounded-full flex items-center gap-2 bg-black border border-gray-600"
          >
            <FiPhoneCall /> Book a Call
          </motion.button>

          <motion.a
            href="https://drive.google.com/file/d/1wn6sQRZjLI8BdT6bDNNHjEYu1Rkldxix/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="text-lg font-semibold py-3 px-8 rounded-full flex items-center gap-2 bg-black border border-gray-600"
          >
            Download CV <RiDownload2Fill />
          </motion.a>
        </div>
      </div>

      {/* Typewriter CSS */}
      <style>
        {`
          .typewriter {
            overflow: hidden;
            border-right: 3px solid #14A800;
            white-space: nowrap;
            animation: typing 1.5s steps(20, end), blink 0.75s step-end infinite;
          }
          @keyframes typing {
            from { width: 0 }
            to { width: 100% }
          }
          @keyframes blink {
            50% { border-color: transparent }
          }
        `}
      </style>
    </div>
  );
};

export default HeroSection;