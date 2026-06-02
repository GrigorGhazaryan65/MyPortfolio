"use client"

import { motion } from "framer-motion"
import { Palette, Zap, Smartphone, Target, Search, Headphones } from "lucide-react"

const features = [
  {
    icon: Palette,
    title: "Modern Design",
    description: "Clean, contemporary aesthetics that make your brand stand out.",
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Efficient workflows ensure your website launches on time.",
  },
  {
    icon: Smartphone,
    title: "Mobile Friendly",
    description: "Flawless experience across all devices and screen sizes.",
  },
  {
    icon: Target,
    title: "Business Focused",
    description: "Designed to achieve your business goals and drive conversions.",
  },
  {
    icon: Search,
    title: "SEO Ready",
    description: "Built with search engines in mind for better visibility.",
  },
  {
    icon: Headphones,
    title: "Ongoing Support",
    description: "Continued assistance to keep your website running smoothly.",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5 },
  },
}

export function WhyChoose() {
  return (
    <section className="py-20 sm:py-32 bg-[#0F172A]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-[#3B82F6] font-semibold text-sm uppercase tracking-wider">
            Why Choose Me
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-balance">
            Built for Results
          </h2>
          <p className="mt-4 text-white/70 text-lg leading-relaxed">
            Every website is crafted with care, attention to detail, and a focus
            on delivering measurable business outcomes.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group relative p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#1E293B] to-[#1E293B]/50 border border-[#334155] hover:border-[#3B82F6]/50 transition-all duration-300"
            >
              {/* Glassmorphism accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#3B82F6]/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center mb-5 group-hover:bg-[#3B82F6]/20 transition-colors duration-300">
                  <feature.icon className="w-6 h-6 text-[#3B82F6]" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-white/60 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
