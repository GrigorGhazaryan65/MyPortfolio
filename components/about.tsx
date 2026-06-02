"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function About() {
  return (
    <section id="about" className="py-20 sm:py-32 bg-[#0F172A]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="/about/profile.png"
                alt="Ghazaryan Web Studio"
                fill
                className="object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/50 to-transparent" />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#3B82F6]/20 rounded-2xl blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#3B82F6]/10 rounded-2xl blur-2xl" />
            
            {/* Stats card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-6 -right-6 sm:bottom-8 sm:right-8 bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20"
            >
              <div className="text-4xl font-bold text-white">50+</div>
              <div className="text-white/70 text-sm mt-1">Projects Delivered</div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#3B82F6] font-semibold text-sm uppercase tracking-wider">
              About
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-balance">
              About Ghazaryan Web Studio
            </h2>
            <div className="mt-6 space-y-4 text-white/70 text-lg leading-relaxed">
              <p>
                Helping businesses establish a professional online presence through
                modern web design, user-focused experiences, and AI-enhanced
                development workflows.
              </p>
              <p>
                I specialize in creating websites that not only look stunning but
                also drive real business results. From small businesses to
                established companies, I bring the same level of dedication and
                craftsmanship to every project.
              </p>
              <p>
                By combining cutting-edge technologies with proven design
                principles, I deliver websites that are fast, accessible, and
                optimized for conversions.
              </p>
            </div>

            {/* Features list */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                "Modern Technologies",
                "AI-Enhanced Workflow",
                "Business-First Approach",
                "Ongoing Partnership",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#3B82F6]" />
                  <span className="text-white/80">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
