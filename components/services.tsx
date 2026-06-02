"use client"

import { motion } from "framer-motion"
import { Globe, Layout, RefreshCw, Smartphone, Search, Sparkles } from "lucide-react"

const services = [
  {
    icon: Globe,
    title: "Business Websites",
    description:
      "Professional, conversion-focused websites that establish credibility and drive results for your business.",
  },
  {
    icon: Layout,
    title: "Landing Pages",
    description:
      "High-converting landing pages designed to capture leads and drive specific campaign goals.",
  },
  {
    icon: RefreshCw,
    title: "Website Redesign",
    description:
      "Transform outdated websites into modern, fast-loading experiences that impress visitors.",
  },
  {
    icon: Smartphone,
    title: "Mobile Optimization",
    description:
      "Ensure your website looks and performs flawlessly across all devices and screen sizes.",
  },
  {
    icon: Search,
    title: "SEO Foundations",
    description:
      "Built-in SEO best practices to help your website rank higher and attract organic traffic.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Solutions",
    description:
      "Leverage cutting-edge AI tools to accelerate development and enhance user experiences.",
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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-32 bg-[#F8FAFC]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-[#3B82F6] font-semibold text-sm uppercase tracking-wider">
            Services
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] text-balance">
            Everything You Need to Succeed Online
          </h2>
          <p className="mt-4 text-[#64748B] text-lg leading-relaxed">
            Comprehensive web development services tailored to help your business
            thrive in the digital landscape.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="group relative bg-white rounded-2xl p-8 shadow-sm border border-[#E2E8F0] hover:shadow-xl hover:border-[#3B82F6]/20 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center mb-6 group-hover:bg-[#3B82F6] transition-colors duration-300">
                <service.icon className="w-7 h-7 text-[#3B82F6] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-[#0F172A] mb-3">
                {service.title}
              </h3>
              <p className="text-[#64748B] leading-relaxed">
                {service.description}
              </p>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
