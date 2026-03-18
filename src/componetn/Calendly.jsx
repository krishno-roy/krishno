import React, { useEffect } from "react";
import { motion } from "framer-motion";
import ReviewBadge from "./ReviewBadge";

const Calendly = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="bg-black text-white flex flex-col items-center justify-center px-3 py-4 md:py-6 overflow-hidden"
    >
      {/* Top Badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        <ReviewBadge />
      </motion.div>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="text-xl sm:text-2xl md:text-3xl font-bold text-center max-w-3xl leading-snug mb-6"
      >
        Book a 1:1 call with me to see exactly where you’re wasting ad spend and
        how better tracking can double your sales.
      </motion.h1>

      {/* Calendly Embed */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="w-full bg-black text-black"
        id="booking"
      >
        <div className="max-w-5xl mx-auto px-2 sm:px-3">
          <div
            className="calendly-inline-widget"
            data-url="https://calendly.com/jishanroy9/new-meeting"
            style={{
              minWidth: "320px",
              height: "900px",
              overflow: "hidden",
            }}
          ></div>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Calendly;
