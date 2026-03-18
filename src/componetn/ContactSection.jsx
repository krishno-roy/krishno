import React, { useState } from "react";
import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.8, ease: "easeOut" },
  }),
};

const ContactSection = () => {
  const [successMessage, setSuccessMessage] = useState(""); // ✅ success message state

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_pj5eh0c", // service ID
        "template_e73xxga", // template ID
        e.target,
        "81j2LH87ysHUxp4EJ" // public key
      )
      .then(
        (result) => {
          console.log(result.text);
          setSuccessMessage("Thank you! Your message has been sent."); // ✅ show message
          e.target.reset(); // reset form
          setTimeout(() => setSuccessMessage(""), 5000); // message 5 seconds পরে hide
        },
        (error) => {
          console.log(error.text);
          setSuccessMessage("Failed to send message. Please try again.");
          setTimeout(() => setSuccessMessage(""), 5000);
        }
      );
  };

  return (
    <section
      className="relative bg-black text-white py-20 px-6 overflow-hidden"
      id="contact"
    >
      {/* Glowing background animation */}
      <motion.div
        className="absolute top-10 left-0 w-96 h-96 bg-purple-600/20 blur-[140px]"
        animate={{ y: [0, 30, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      ></motion.div>
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/20 blur-[160px]"
        animate={{ y: [0, -40, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      ></motion.div>

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start z-10">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="bg-gray-800 text-gray-300 px-4 py-1 rounded-full mb-6"
            variants={fadeUp}
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Contacts
          </motion.button>

          <motion.h2
            className="text-5xl font-bold mb-4"
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Get in touch with us
          </motion.h2>

          <motion.p
            className="text-gray-400 mb-8 leading-relaxed"
            variants={fadeUp}
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Feel free to contact us any time if you are interested in our
            services or in case of questions. We will get back to you as soon as
            possible.
          </motion.p>

          <motion.ul
            className="space-y-4"
            variants={fadeUp}
            custom={3}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              "$300 audit (FREE Today)",
              "Get a Custom Action Plan",
              "See Where Ads Waste Money",
            ].map((item, i) => (
              <motion.li
                key={i}
                className="flex items-center text-lg font-medium"
                whileHover={{ x: 5 }}
              >
                <CheckCircle className="text-yellow-400 w-6 h-6 mr-3" />
                {item}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.form
          onSubmit={handleSubmit}
          className="space-y-6 bg-gray-900/30 p-8 rounded-2xl backdrop-blur-sm border border-white/10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
        >
          {/* Form Fields */}
          {[
            { label: "Email", type: "email", placeholder: "hello@mysite.com", name: "user_email" },
            { label: "Website URL", type: "text", placeholder: "website.com", name: "user_website" },
          ].map((field, i) => (
            <motion.div key={i} variants={fadeUp} custom={i}>
              <label className="block text-sm text-gray-300 mb-2">{field.label}</label>
              <input
                type={field.type}
                name={field.name}
                placeholder={field.placeholder}
                className="w-full bg-gray-950 border border-gray-800 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-purple-500 outline-none"
              />
            </motion.div>
          ))}

          <motion.div variants={fadeUp} custom={2}>
            <label className="block text-sm text-gray-300 mb-2">How can we help?</label>
            <textarea
              name="message"
              rows="4"
              placeholder="Hi, I am reaching out for..."
              className="w-full bg-gray-950 border border-gray-800 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-purple-500 outline-none"
            ></textarea>
          </motion.div>

          <motion.button
            type="submit"
            variants={fadeUp}
            custom={3}
            whileHover={{
              scale: 1.03,
              boxShadow: "0px 0px 25px rgba(168, 85, 247, 0.5)",
            }}
            whileTap={{ scale: 0.97 }}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-500 text-white font-semibold py-3 rounded-lg transition"
          >
            Submit
          </motion.button>

          {/* ✅ Success message */}
          {successMessage && (
            <motion.p
              className="mt-4 text-green-400 font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {successMessage}
            </motion.p>
          )}
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;
