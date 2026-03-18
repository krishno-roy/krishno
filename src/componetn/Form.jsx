import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";

const Form = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    website: "",
  });
  const [status, setStatus] = useState("");
  const [isSuccess, setIsSuccess] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Sending...");
    setIsSuccess(null);

    emailjs
      .send("service_7a8mtig", "template_skeohw9", formData, "81j2LH87ysHUxp4EJ")
      .then(
        () => {
          setStatus("Email sent successfully!");
          setIsSuccess(true);
          setFormData({ name: "", email: "", website: "" });
        },
        (error) => {
          console.error(error);
          setStatus(" Failed to send email. Try again.");
          setIsSuccess(false)
        }
      );
  };

  return (
    <section className="relative py-20 bg-black text-white overflow-hidden" id="audit">
      {/* Animated Gradient Background */}
      <motion.div
        className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-blue-400/20 to-purple-400/10 blur-[120px]"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tr from-pink-400/20 to-blue-400/10 blur-[120px]"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-12">
        {/* Left Content */}
        <motion.div
          className="flex-1 space-y-6 text-center md:text-left"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-extrabold leading-tight bg-gradient-to-r from-blue-400 to-pink-400 bg-clip-text text-transparent">
            Unlock Better Tracking. <br /> Stop Wasting Ad Spend.
          </h2>
          <p className="text-lg text-gray-300 max-w-lg mx-auto md:mx-0">
            Get a{" "}
            <span className="text-yellow-400 font-semibold">FREE 1:1 audit</span>{" "}
            to uncover where your ads leak money — and get a step-by-step plan
            to fix it.
          </p>

          <ul className="space-y-3 text-gray-300 text-left mx-auto md:mx-0 w-fit">
            <li className="flex items-center gap-2">
              <span className="text-green-400 text-xl">✔</span>
              <span>Full Google Analytics & Meta Pixel Review</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-400 text-xl">✔</span>
              <span>Custom Action Plan for Your Business</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-400 text-xl">✔</span>
              <span>Delivered Within 24 Hours</span>
            </li>
          </ul>

          <motion.div
            className="flex items-center justify-center md:justify-start gap-4 pt-4"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((n) => (
                <img
                  key={n}
                  className="w-10 h-10 rounded-full border-2 border-white shadow"
                  src={`https://randomuser.me/api/portraits/${
                    n % 2 === 0 ? "men" : "women"
                  }/${n}.jpg`}
                  alt="user"
                />
              ))}
            </div>
            <div className="text-sm">
              ⭐⭐⭐⭐⭐ <br />
              <span className="text-gray-400">
                Trusted by 500+ businesses worldwide
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Form */}
        <motion.div
          className="flex-1 w-full"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-2xl max-w-lg mx-auto w-full">
            {/* Gradient Border Animation */}
            <motion.div
              className="absolute -inset-[1px] bg-gradient-to-r from-blue-500 via-pink-500 to-purple-500 rounded-3xl blur opacity-30 animate-pulse"
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            <div className="relative z-10">
              <motion.h3
                className="text-2xl font-semibold mb-6 text-center bg-gradient-to-r from-blue-300 to-pink-300 bg-clip-text text-transparent"
                initial={{ opacity: 0, y: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                Claim Your FREE Audit
              </motion.h3>

              <form className="space-y-4" onSubmit={handleSubmit}>
                {["name", "email", "website"].map((field, index) => (
                  <motion.input
                    key={field}
                    whileFocus={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                    name={field}
                    value={formData[field]}
                    onChange={handleChange}
                    type={field === "email" ? "email" : field === "website" ? "url" : "text"}
                    placeholder={
                      field === "name"
                        ? "Your Name"
                        : field === "email"
                        ? "Your Email"
                        : "Your Website URL"
                    }
                    required={field !== "website"}
                    className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                ))}

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-blue-500 via-pink-500 to-purple-500 rounded-lg text-white font-semibold hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-pink-500/30"
                >
                  Send My Free Audit
                </motion.button>
              </form>

              {status && (
                <p
                  className={`mt-4 text-center font-medium ${
                    isSuccess
                      ? "text-green-400 animate-bounce"
                      : "text-red-400 animate-pulse"
                  }`}
                >
                  {status}
                </p>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Form;
