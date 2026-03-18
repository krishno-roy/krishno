import React from 'react'
import { motion } from 'framer-motion'
import ReviewBadge from './ReviewBadge'

const testimonials = [
  {
    id: 1,
    name: "roel_vdp",
    designation: "Belgium",
    img: "https://raw.githubusercontent.com/RahulSahOfficial/testimonials_grid_section/5532c958b7d3c9b910a216b198fdd21c73112d84/images/image-daniel.jpg",
    review:
      "Krishno Roy did an amazing job setting up my cookie consent banner. They ensured full GDPR and CCPA compliance, and the entire process was smooth and hassle-free. Communication was excellent, and the setup was delivered quickly and worked perfectly. Highly recommended for anyone needing a reliable cookie banner solution!",
    bg: "bg-purple-700",
    text: "text-white",
    span: "md:col-span-2",
  },
  {
    id: 2,
    name: "atrigerrits",
    designation: "Netherlands",
    img: "https://raw.githubusercontent.com/RahulSahOfficial/testimonials_grid_section/5532c958b7d3c9b910a216b198fdd21c73112d84/images/image-jonathan.jpg",
    review:
      "Krisno Roy provided exceptional web analytics services with great attention to detail! Working with him was great, and he delivered everything on time. Highly recommend!",
    bg: "bg-slate-700",
    text: "text-white",
  },
  {
    id: 3,
    name: "druckerino",
    designation: "Germany",
    img: "https://raw.githubusercontent.com/RahulSahOfficial/testimonials_grid_section/5532c958b7d3c9b910a216b198fdd21c73112d84/images/image-kira.jpg",
    review:
      "I had a fantastic experience working with Krisno Roy! He quickly identified and fixed cookie errors on my website, ensuring full compliance and smooth functionality. Professional, knowledgeable, and responsive — highly recommended!",
    bg: "bg-white",
    text: "text-gray-900",
    tall: true,
  },
  {
    id: 4,
    name: "icblackink",
    designation: "United States",
    img: "https://raw.githubusercontent.com/RahulSahOfficial/testimonials_grid_section/5532c958b7d3c9b910a216b198fdd21c73112d84/images/image-jeanette.jpg",
    review:
      "I hired this seller to make my online shop GDPR compliant and to set up cookies and the banner. After raising concerns, they quickly made adjustments, and the final result exceeded my expectations. Friendly, responsive, and skilled — highly recommend!",
    bg: "bg-white",
    text: "text-gray-900",
  },
  {
    id: 5,
    name: "lucamonteneri",
    designation: "Italy",
    img: "https://raw.githubusercontent.com/RahulSahOfficial/testimonials_grid_section/5532c958b7d3c9b910a216b198fdd21c73112d84/images/image-patrick.jpg",
    review:
      "Krisno Roy delivered exceptional work with great innovation and strategic thinking. His quick responsiveness and deep understanding of my needs made the experience outstanding. Highly professional and polite — a top-notch freelancer in web analytics!",
    bg: "bg-gray-900",
    text: "text-white",
    span: "md:col-span-2",
  },
]

const Testimonials = () => {
  return (
    <div className="bg-black py-20 px-4 md:px-10 lg:px-20" id='testimonial'>
      {/* Header */}
      <div className="relative z-10 text-center mb-16">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Trusted by 500+ satisfied clients
        </motion.h2>

        <motion.p
          className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Discover how we’ve helped clients achieve compliance, analytics accuracy, and digital success.
        </motion.p>

        <div className="mt-6 flex justify-center">
          <ReviewBadge />
        </div>
      </div>

      {/* Testimonials Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-2 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03 }}
            className={`p-6 rounded-2xl shadow-xl ${t.bg} ${t.text} ${t.span ? t.span : ""} ${
              t.tall ? "md:row-span-2" : ""
            }`}
          >
            {/* User Info */}
            <div className="flex items-center mb-4">
              <img
                src={t.img}
                alt={t.name}
                className="w-12 h-12 rounded-full border-2 border-gray-300 mr-3 object-cover"
              />
              <div>
                <p className="font-semibold text-sm md:text-base">{t.name}</p>
                <p className="text-xs md:text-sm opacity-70">{t.designation}</p>
              </div>
            </div>

            {/* Review */}
            <p className="text-sm md:text-base opacity-80 leading-relaxed">
              {t.review}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Testimonials
