"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, Mail, MessageSquare } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    businessType: "",
    projectDetails: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-20 sm:py-32 bg-[#F8FAFC]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-[#3B82F6] font-semibold text-sm uppercase tracking-wider">
                Contact
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] text-balance">
                Let&apos;s Build Your Next Website
              </h2>
              <p className="mt-6 text-[#64748B] text-lg leading-relaxed">
                Ready to take your business to the next level? Get in touch for a
                free consultation and let&apos;s discuss how I can help you achieve
                your goals.
              </p>

              <div className="mt-10 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[#3B82F6]" />
                  </div>
                  <div>
                    <p className="text-sm text-[#64748B]">Email</p>
                    <p className="text-[#0F172A] font-medium">
                      hello@ghazaryanweb.studio
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-[#3B82F6]" />
                  </div>
                  <div>
                    <p className="text-sm text-[#64748B]">Response Time</p>
                    <p className="text-[#0F172A] font-medium">
                      Within 24 hours
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {submitted ? (
                <div className="bg-white rounded-2xl p-8 sm:p-10 shadow-lg border border-[#E2E8F0] text-center">
                  <div className="w-16 h-16 rounded-full bg-[#3B82F6]/10 flex items-center justify-center mx-auto mb-6">
                    <Send className="w-8 h-8 text-[#3B82F6]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0F172A] mb-3">
                    Thank You!
                  </h3>
                  <p className="text-[#64748B]">
                    Your message has been received. I&apos;ll get back to you within
                    24 hours.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-white rounded-2xl p-8 sm:p-10 shadow-lg border border-[#E2E8F0]"
                >
                  <div className="space-y-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-[#0F172A] mb-2"
                      >
                        Name
                      </label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        required
                        className="h-12 bg-[#F8FAFC] border-[#E2E8F0] focus:border-[#3B82F6] focus:ring-[#3B82F6]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-[#0F172A] mb-2"
                      >
                        Email
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        required
                        className="h-12 bg-[#F8FAFC] border-[#E2E8F0] focus:border-[#3B82F6] focus:ring-[#3B82F6]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="businessType"
                        className="block text-sm font-medium text-[#0F172A] mb-2"
                      >
                        Business Type
                      </label>
                      <Input
                        id="businessType"
                        type="text"
                        placeholder="e.g., Restaurant, Dental Clinic, etc."
                        value={formData.businessType}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            businessType: e.target.value,
                          })
                        }
                        required
                        className="h-12 bg-[#F8FAFC] border-[#E2E8F0] focus:border-[#3B82F6] focus:ring-[#3B82F6]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="projectDetails"
                        className="block text-sm font-medium text-[#0F172A] mb-2"
                      >
                        Project Details
                      </label>
                      <textarea
                        id="projectDetails"
                        placeholder="Tell me about your project..."
                        value={formData.projectDetails}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            projectDetails: e.target.value,
                          })
                        }
                        required
                        rows={4}
                        className="w-full rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-3 text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] focus:outline-none resize-none"
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-12 bg-[#3B82F6] hover:bg-[#2563EB] text-white text-lg font-medium rounded-xl shadow-lg shadow-[#3B82F6]/25"
                    >
                      {isSubmitting ? (
                        "Sending..."
                      ) : (
                        <>
                          Request Free Consultation
                          <Send className="ml-2 w-5 h-5" />
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
