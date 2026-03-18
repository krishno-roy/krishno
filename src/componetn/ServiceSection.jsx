// src/components/ServiceSection.jsx
import { motion } from "framer-motion";
import { AiOutlineApi, AiOutlineTag, AiOutlineTags } from "react-icons/ai";
import { FaFacebookF } from "react-icons/fa";
import GoogleImg from "../assets/google.png";
import Facebook from "../assets/meta.png";
import Img from "../assets/img.png";
import Image from "../assets/image2.png";
import { SiBoeing, SiGoogleads, SiTiktok } from "react-icons/si";
import { FaMeta } from "react-icons/fa6";

const services = [
  {
    title: "Which ads generate revenue",
    description:
      "Setup conversion tracking correctly to identify which campaign generates profit",
    items: [
      { name: "Facebook Ads", icon: <FaFacebookF />, color: "bg-[#3a1f2b]", percentage: "-22%" },
      { name: "Google Ads", icon: <SiGoogleads />, color: "bg-green-600", percentage: "+67%" },
      { name: "TikTok Ads", icon: <SiTiktok />, color: "bg-red-700", percentage: "-42%" },
      { name: "Bing Ads", icon: <SiBoeing />, color: "bg-red-700", percentage: "-37%" },
    ],
  },
  {
    img: GoogleImg,
    title: "Google Ads Conversion Tracking",
    description:
      "Set up Google Ads enhanced conversion tracking with dynamic remarketing tags.",
    items: [
      { name: "Conversion Tracking", icon: <AiOutlineTags /> },
      { name: "Remarketing Tags", icon: <AiOutlineTag /> },
      { name: "GDPR Compliant", icon: <AiOutlineTag /> },
    ],
  },
  {
    img: Facebook,
    title: "Facebook Pixel & Conversion API",
    description: "Get 13% lower cost per result with proper Pixel & Conversion API setup.",
    items: [
      { name: "Conversion API", icon: <AiOutlineApi /> },
      { name: "Facebook Pixel", icon: <FaMeta /> },
    ],
  },
  {
    img: Img,
    title: "Server-side Tracking for 100% Data Accuracy",
    description:
      "Server-side tracking bypasses ad blockers, iOS limits, and extends cookie lifetime for maximum data accuracy.",
    items: [
      { name: "Server Container", icon: <AiOutlineApi /> },
      { name: "Enhanced Match", icon: <FaMeta /> },
    ],
  },
  {
    img: Image,
    title: "Tracking & Analytics Setup for Your Website",
    description:
      "Setup paid ads conversion tracking for 3x better results — Google Ads, Meta Pixel, GA4, and more.",
    items: [
      { name: "Attribution Model", icon: <AiOutlineTags /> },
      { name: "Cross-Platform Tracking", icon: <AiOutlineTag /> },
    ],
  },
];

// 🔹 Framer Motion animation variants
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
};

function ServiceSection() {
  const topRow = services.slice(0, 3);
  const bottomRow = services.slice(3);

  return (
    <section className="py-16 bg-black text-white w-full overflow-hidden" id="services">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <h3 className="inline-block bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/30 text-white font-semibold px-6 py-2 rounded-full backdrop-blur-md border border-white/10 shadow-md text-lg tracking-wide">
          Our Services
        </h3>

        <h1 className="text-4xl md:text-5xl font-extrabold mt-5 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Accurate Tracking, Better Decisions
        </h1>

        <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
          Unlock powerful insights with precise tracking setups for Google Analytics, Google Ads,
          Meta Pixel, and server-side tracking — all fully GDPR compliant.
        </p>

        <div className="w-24 h-[3px] bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-6 rounded-full"></div>
      </motion.div>

      {/* Service Cards */}
      <div className="container mx-auto px-4 flex flex-col gap-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {topRow.map((service, idx) => (
            <ServiceCard key={idx} service={service} idx={idx} />
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {bottomRow.map((service, idx) => (
            <ServiceCard key={idx + 3} service={service} idx={idx + 3} />
          ))}
        </div>
      </div>
    </section>
  );
}

// 🔹 Reusable Animated Card
function ServiceCard({ service, idx }) {
  return (
    <motion.div
      className="relative backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-lg hover:shadow-[0_0_25px_rgba(59,130,246,0.3)] transition-all duration-300 flex flex-col hover:-translate-y-2"
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      custom={idx}
    >
      {/* Percent-based ads performance */}
      {service.items.length > 0 && service.items[0].percentage && (
        <div className="flex flex-col gap-2 mb-4">
          {service.items.map((item, i) => (
            <div
              key={i}
              className={`flex items-center justify-between p-2 rounded-md ${item.color}`}
            >
              <div className="flex items-center gap-2">
                <span className="text-white text-xl">{item.icon}</span>
                <span className="text-white">{item.name}</span>
              </div>
              <span className="font-semibold">{item.percentage}</span>
            </div>
          ))}
        </div>
      )}

      {/* Image */}
      {service.img && (
        <motion.img
          src={service.img}
          alt={service.title}
          className="w-[400px] h-[200px] object-contain mb-4 rounded-md mx-auto"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        />
      )}

      {/* Text */}
      <h3 className="text-xl font-bold mb-2 text-white">{service.title}</h3>
      <p className="text-gray-300 leading-relaxed">{service.description}</p>
    </motion.div>
  );
}

export default ServiceSection;
