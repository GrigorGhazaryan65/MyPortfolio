"use client"

import { motion } from "framer-motion"
import { Search, FileText, Code, Rocket } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Discovery",
    description:
      "We start by understanding your business, goals, target audience, and what makes you unique in the market.",
  },
  {
    number: "02",
    icon: FileText,
    title: "Planning",
    description:
      "Creating a detailed roadmap including sitemap, content strategy, and design direction tailored to your needs.",
  },
  {
    number: "03",
    icon: Code,
    title: "Design & Development",
    description:
      "Bringing your vision to life with modern design and clean, performant code using the latest technologies.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Launch",
    description:
      "Thorough testing, optimization, and a smooth launch to ensure your website is ready to impress and convert.",
  },
]

export function Process() {
  return (
    <section id="process" className="py-20 sm:py-32 bg-[#F8FAFC]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-[#3B82F6] font-semibold text-sm uppercase tracking-wider">
            Process
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] text-balance">
            How We Work
          </h2>
          <p className="mt-4 text-[#64748B] text-lg leading-relaxed">
            A proven, streamlined process designed to deliver exceptional results
            while keeping you informed every step of the way.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#3B82F6] via-[#3B82F6]/50 to-transparent hidden sm:block" />

          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col lg:flex-row items-start gap-6 lg:gap-12 ${
                  index % 2 === 0 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Content Card */}
                <div
                  className={`flex-1 ${
                    index % 2 === 0 ? "lg:text-right" : ""
                  }`}
                >
                  <div
                    className={`bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-[#E2E8F0] hover:shadow-lg transition-shadow duration-300 ml-12 sm:ml-0`}
                  >
                    <span className="text-[#3B82F6] font-bold text-lg">
                      {step.number}
                    </span>
                    <h3 className="mt-2 text-xl sm:text-2xl font-bold text-[#0F172A]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[#64748B] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Icon Circle */}
                <div className="absolute left-0 sm:left-4 lg:left-1/2 lg:-translate-x-1/2 w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#3B82F6] flex items-center justify-center shadow-lg shadow-[#3B82F6]/25 z-10">
                  <step.icon className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                </div>

                {/* Spacer for alignment */}
                <div className="flex-1 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
