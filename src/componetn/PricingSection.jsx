import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";

const trackingPlans = [
  {
    title: "For Service Based Website",
    price: "€450",
    description:
      "If you have a B2B website and want to track lead form, book appointments, calls.",
    features: [
      "Track leads, appointments, or calls",
      "Google Analytics & Google Ads",
      "+€300 for server-side Tracking",
      "+€300 per extra ad channel",
      "+€300 Cookie consent active",
    ],
    button: "Go with this plan",
  },
  {
    title: "For E-commerce Website",
    price: "€750",
    description:
      "Track every step of your e-commerce website (from product view to purchase).",
    features: [
      "Google Analytics & Google Ads",
      "+€400 for Facebook Pixel & CAPI",
      "+€400 for server-side Tracking",
      "+€300 per extra ad channel",
      "+€300 Cookie consent active",
    ],
    button: "Go with this plan",
  },
  {
    title: "Google Ads (OCT)",
    price: "Offline Conversion Tracking",
    description:
      "Send converted lead data back to Google Ads; it's free, no paid CRM required.",
    features: [
      "No paid CRM required",
      "Automated via Zapier / GTM",
      "Call tracking (e.g., using CallRail)",
      "One-time setup, completely free",
      "Track leads, appointments, or calls",
    ],
    button: "Schedule a call",
  },
];

const monthlyPlans = [
  {
    title: "Basic Plan",
    price: "€250/mo",
    description:
      "Perfect for small businesses needing monthly analytics and reporting support.",
    features: [
      "Monthly GA4 & Ads health check",
      "Error fixing & optimization",
      "Monthly performance report",
      "Basic strategy consultation",
    ],
    button: "Start Monthly Plan",
  },
  {
    title: "Growth Plan",
    price: "€450/mo",
    description:
      "Ideal for growing brands that need consistent tracking updates and advanced reporting.",
    features: [
      "Everything in Basic",
      "Server-side tag updates",
      "Cross-channel tracking support",
      "Monthly optimization call",
    ],
    button: "Start Monthly Plan",
  },
  {
    title: "Enterprise Plan",
    price: "€850/mo",
    description:
      "For large-scale companies needing continuous analytics management & strategy.",
    features: [
      "Custom KPI dashboard setup",
      "Dedicated tracking expert",
      "Priority support",
      "Monthly reporting & analysis",
    ],
    button: "Contact Us",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, type: "spring", stiffness: 80 },
  }),
  exit: { opacity: 0, y: 40, transition: { duration: 0.3 } },
};

export default function PricingSection() {
  const [activeTab, setActiveTab] = useState("tracking");
  const currentPlans = activeTab === "tracking" ? trackingPlans : monthlyPlans;

  const handleScrollToBooking = () => {
    const target = document.getElementById("booking");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="bg-black text-white py-20" id="pricing">
      <div className="text-center mb-12">
        <h3 className="inline-block bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/30 text-white font-semibold px-6 py-2 rounded-full backdrop-blur-md border border-white/10 shadow-md text-lg tracking-wide">
          Pricing
        </h3>
        <h2 className="text-4xl font-bold mb-6 pt-3">our services</h2>
        <div className="inline-flex bg-gray-800 p-1 rounded-xl text-sm">
          <button
            onClick={() => setActiveTab("tracking")}
            className={`px-5 py-2 rounded-lg transition-all duration-300 ${
              activeTab === "tracking"
                ? "bg-indigo-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Tracking Setup
          </button>
          <button
            onClick={() => setActiveTab("monthly")}
            className={`px-5 py-2 rounded-lg transition-all duration-300 ${
              activeTab === "monthly"
                ? "bg-indigo-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Monthly Management
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">
        {/* ✅ Removed mode="wait" */}
        <AnimatePresence>
          {currentPlans.map((plan, i) => (
            <motion.div
              key={plan.title}
              className="bg-gray-900 rounded-3xl p-8 shadow-lg border border-gray-800 hover:border-indigo-500 transition-all duration-300"
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 25px rgba(99,102,241,0.3)",
              }}
            >
              <h3 className="text-lg text-gray-400 mb-2">{plan.title}</h3>
              <h4 className="text-3xl font-bold mb-2">{plan.price}</h4>
              <p className="text-sm text-gray-400 mb-6">{plan.description}</p>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-start space-x-2 text-gray-300"
                  >
                    <Check size={18} className="text-indigo-500 mt-1" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {plan.button === "Schedule a call" ? (
                <button
                  onClick={handleScrollToBooking}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded transition"
                >
                  {plan.button} →
                </button>
              ) : (
                <a
                  href="https://tally.so/r/vGj124"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded transition"
                >
                  {plan.button} →
                </a>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
