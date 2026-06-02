"use client"

import { motion } from "framer-motion"
import { ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const projects = [
  {
    title: "Smile Dental Clinic",
    description:
      "Modern dental clinic website focused on patient bookings and building trust with potential patients.",
    image: "/portfolio/dental-clinic.png",
    tags: ["Healthcare", "Booking System", "SEO"],
  },
  {
    title: "BuildPro Construction",
    description:
      "Corporate construction company website with lead generation focus and project showcase.",
    image: "/portfolio/construction.png",
    tags: ["Construction", "Lead Generation", "Portfolio"],
  },
  {
    title: "Bella Vita Restaurant",
    description:
      "Luxury restaurant website with online reservations and an elegant visual experience.",
    image: "/portfolio/restaurant.png",
    tags: ["Restaurant", "Reservations", "Luxury"],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

export function Portfolio() {
  return (
    <section id="portfolio" className="py-20 sm:py-32 bg-[#0F172A]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-[#3B82F6] font-semibold text-sm uppercase tracking-wider">
            Portfolio
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-balance">
            Featured Projects
          </h2>
          <p className="mt-4 text-white/70 text-lg leading-relaxed">
            A showcase of websites that have helped businesses achieve their goals
            and establish a strong online presence.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              className="group relative bg-[#1E293B] rounded-2xl overflow-hidden border border-[#334155] hover:border-[#3B82F6]/50 transition-all duration-300"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent opacity-60" />
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium bg-[#3B82F6]/10 text-[#3B82F6] rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-white/70 mb-6 leading-relaxed">
                  {project.description}
                </p>
                <Button
                  variant="outline"
                  className="border-[#3B82F6] text-[#3B82F6] hover:bg-[#3B82F6] hover:text-white bg-transparent"
                >
                  View Project
                  <ExternalLink className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
