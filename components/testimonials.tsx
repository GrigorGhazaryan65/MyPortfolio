"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import Image from "next/image"

const testimonials = [
  {
    name: "Sarah Mitchell",
    company: "Smile Dental Clinic",
    role: "Practice Owner",
    quote:
      "Working with Ghazaryan Web Studio transformed our online presence. Our patient bookings increased by 40% within the first three months. The website perfectly captures the professional yet welcoming atmosphere of our clinic.",
    avatar: "/avatars/sarah.png",
  },
  {
    name: "Michael Rodriguez",
    company: "BuildPro Construction",
    role: "CEO",
    quote:
      "The website exceeded all expectations. It showcases our projects beautifully and has become our most effective lead generation tool. Professional, responsive, and delivered on time - couldn't ask for more.",
    avatar: "/avatars/michael.png",
  },
  {
    name: "Isabella Chen",
    company: "Bella Vita Restaurant",
    role: "Managing Director",
    quote:
      "Our new website captures the essence of our restaurant perfectly. The online reservation system works flawlessly, and our guests often compliment the elegant design. It's been a game-changer for our business.",
    avatar: "/avatars/isabella.png",
  },
]

export function Testimonials() {
  const [current, setCurrent] = useState(0)

  const next = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 sm:py-32 bg-[#F8FAFC]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-[#3B82F6] font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] text-balance">
            What Clients Say
          </h2>
          <p className="mt-4 text-[#64748B] text-lg leading-relaxed">
            Don&apos;t just take my word for it. Here&apos;s what business owners have to
            say about working together.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-3xl p-8 sm:p-12 shadow-lg border border-[#E2E8F0]"
              >
                <Quote className="w-12 h-12 text-[#3B82F6]/20 mb-6" />
                <p className="text-lg sm:text-xl text-[#0F172A] leading-relaxed mb-8">
                  &ldquo;{testimonials[current].quote}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden bg-[#3B82F6]/10">
                    <Image
                      src={testimonials[current].avatar}
                      alt={testimonials[current].name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-bold text-[#0F172A]">
                      {testimonials[current].name}
                    </p>
                    <p className="text-[#64748B] text-sm">
                      {testimonials[current].role}, {testimonials[current].company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-12 h-12 rounded-full bg-white border border-[#E2E8F0] flex items-center justify-center text-[#0F172A] hover:bg-[#3B82F6] hover:text-white hover:border-[#3B82F6] transition-all duration-300"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrent(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      index === current
                        ? "bg-[#3B82F6] w-8"
                        : "bg-[#E2E8F0] hover:bg-[#3B82F6]/50"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-12 h-12 rounded-full bg-white border border-[#E2E8F0] flex items-center justify-center text-[#0F172A] hover:bg-[#3B82F6] hover:text-white hover:border-[#3B82F6] transition-all duration-300"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
