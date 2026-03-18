import React from "react";
import { motion } from "framer-motion";
import Video1 from "../assets/Trackingsection/audit.mp4";
import Video2 from "../assets/Trackingsection/tracking.mp4";
import Image3 from "../assets/Trackingsection/report.png";

const services = [
  {
    title: "Audit Website & Funnel",
    description:
      "We review your current setup to identify gaps, errors, and opportunities to improve tracking accuracy.",
    type: "video",
    media: Video1,
  },
  {
    title: "Tracking Setup",
    description:
      "We implement a reliable tracking system using GTM, GA4, Google Ads, Meta Pixel, and server-side tracking where needed.",
    type: "video",
    media: Video2,
  },
  {
    title: "Reporting & TAAS",
    description:
      "We validate the data and provide clear reporting so you can measure performance and scale confidently.",
    type: "image",
    media: Image3,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.95 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.2,
      duration: 0.8,
      ease: "easeOut",
    },
  }),
};

const ServicesSection = () => {
  return (
    <section className="relative bg-black text-white py-20 px-6 overflow-hidden">
      {/* Glowing background */}
      <motion.div
        className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-br from-blue-500/20 to-purple-500/10 blur-[120px]"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      ></motion.div>
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tr from-pink-400/20 to-blue-400/10 blur-[120px]"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      ></motion.div>

      <div className="relative z-10 text-center mb-16">
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Tracking Made Easy
        </motion.h2>
        <motion.p
          className="text-gray-400 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          The Simplest Process You’ll Ever Experience
        </motion.p>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service, i) => (
          <motion.div
            key={i}
            className="bg-gradient-to-b from-gray-900 to-black rounded-3xl p-8 shadow-lg border border-white/10 hover:shadow-purple-500/20 hover:-translate-y-2 transition-all duration-500"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={i}
            whileHover={{
              scale: 1.03,
              boxShadow: "0px 0px 30px rgba(168, 85, 247, 0.25)",
            }}
          >
            <motion.div
              className="bg-gray-800/60 rounded-2xl mb-6 flex justify-center items-center border border-white/10 overflow-hidden"
              whileHover={{ scale: 1.05, rotate: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              style={{ height: "220px" }}
            >
              {service.type === "video" ? (
                <video
                  src={service.media}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover rounded-2xl"
                />
              ) : (
                <img
                  src={service.media}
                  alt={service.title}
                  className="w-full h-full object-cover rounded-2xl"
                />
              )}
            </motion.div>

            <h3 className="text-2xl font-semibold mb-3 text-white">{service.title}</h3>
            <p className="text-gray-400 leading-relaxed">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
