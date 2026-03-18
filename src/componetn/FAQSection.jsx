import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "What is conversion tracking?",
    answer:
      "Conversion tracking helps you measure the actions people take after clicking your ads — such as purchases, form submissions, or calls — so you can understand which campaigns drive real results.",
  },
  {
    question: "Why is server-side tracking better than pixel tracking?",
    answer:
      "Server-side tracking ensures more accurate data by sending conversion events directly from your server, bypassing ad blockers and browser restrictions that affect client-side tracking.",
  },
  {
    question: "Do you set up tracking for all platforms?",
    answer:
      "Yes! I set up tracking for Google Ads, Facebook (Meta) Pixel, TikTok, LinkedIn, and Google Analytics 4, with full integration and conversion testing.",
  },
  {
    question: "Can you help fix my existing tracking setup?",
    answer:
      "Absolutely! I can audit your current setup, find broken tags, and rebuild it correctly so your data flows seamlessly and you can make data-driven decisions.",
  },
  {
    question: "Do you provide ongoing support after setup?",
    answer:
      "Yes — I provide ongoing tracking support, debugging, and optimization to ensure accurate tracking as your campaigns evolve.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative bg-[#070B1A] text-white py-20 px-6 md:px-16 overflow-hidden">
      {/* Floating gradient lights */}
      <motion.div
        className="absolute top-10 left-0 w-72 h-72 bg-purple-500/20 blur-[130px]"
        animate={{ y: [0, 40, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/20 blur-[150px]"
        animate={{ y: [0, -50, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Header */}
      <motion.div
        className="max-w-4xl mx-auto text-center mb-16 relative z-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h3 className="inline-block bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-pink-500/30 text-white font-semibold px-6 py-2 rounded-full backdrop-blur-md border border-white/10 shadow-md text-lg tracking-wide mb-5">
          FAQ
        </h3>

        <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
          Frequently Asked Questions
        </h2>

        <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
          Here are some of the most common questions clients ask about tracking,
          analytics setup, and conversion optimization.
        </p>

        <div className="w-24 h-[3px] bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-6 rounded-full"></div>
      </motion.div>

      {/* FAQ List */}
      <div className="max-w-3xl mx-auto space-y-4 relative z-10">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden hover:bg-white/15 transition-all duration-300"
              whileHover={{ scale: 1.02 }}
            >
              <button
                className="w-full flex justify-between items-center text-left p-5 focus:outline-none"
                onClick={() => toggleFAQ(index)}
              >
                <span className="text-lg font-medium">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown
                    className={`w-5 h-5 transition-colors duration-300 ${
                      openIndex === index ? "text-yellow-400" : "text-gray-300"
                    }`}
                  />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    key="answer"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4 }}
                    className="px-5 pb-5 pt-0"
                  >
                    <p className="text-gray-300 text-base leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;
