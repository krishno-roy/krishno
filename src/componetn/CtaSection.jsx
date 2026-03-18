import React from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const CtaSection = () => {
  const handleScrollToBooking = () => {
    const target = document.getElementById("booking");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative bg-black text-white py-24 text-center px-6 overflow-hidden">
      {/* Background Glows */}
      <motion.div
        className="absolute top-10 left-10 w-64 h-64 bg-purple-500/20 blur-[130px] rounded-full"
        animate={{ y: [0, 30, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-500/20 blur-[150px] rounded-full"
        animate={{ y: [0, -40, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
          Let’s fix your website <br /> tracking issues
        </h2>

        <motion.p
          className="text-gray-400 text-lg md:text-xl font-medium mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Book a 1:1 consultation to audit your tracking and get an action plan
          to increase ROAS and improve data accuracy to 100%.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          className="flex flex-col items-center space-y-3"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <motion.button
            onClick={handleScrollToBooking}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-500 px-8 py-3 rounded-xl text-lg font-semibold hover:opacity-90 transition"
          >
            Schedule a quick call
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            >
              <ArrowUpRight className="w-5 h-5" />
            </motion.div>
          </motion.button>
          <p className="text-gray-400 text-sm">It’s Free</p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default CtaSection;
