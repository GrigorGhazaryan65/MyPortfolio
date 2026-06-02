"use client"

import { motion } from "framer-motion"
import { Twitter, Linkedin, Instagram, Github } from "lucide-react"

const footerLinks = {
  navigation: [
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Process", href: "#process" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ],
  social: [
    { name: "Twitter", icon: Twitter, href: "#" },
    { name: "LinkedIn", icon: Linkedin, href: "#" },
    { name: "Instagram", icon: Instagram, href: "#" },
    { name: "GitHub", icon: Github, href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-[#0F172A] border-t border-[#1E293B]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.a
              href="#"
              className="text-white font-bold text-2xl inline-block"
              whileHover={{ scale: 1.02 }}
            >
              Ghazaryan<span className="text-[#3B82F6]">.</span>
            </motion.a>
            <p className="mt-4 text-white/60 leading-relaxed max-w-sm">
              Creating modern, fast, and conversion-focused websites for
              businesses that want to stand out in the digital landscape.
            </p>
            <div className="mt-6 flex items-center gap-4">
              {footerLinks.social.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-lg bg-[#1E293B] flex items-center justify-center text-white/60 hover:bg-[#3B82F6] hover:text-white transition-all duration-300"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-4">Navigation</h3>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Get in Touch</h3>
            <ul className="space-y-3 text-white/60">
              <li>
                <a
                  href="mailto:hello@ghazaryanweb.studio"
                  className="hover:text-white transition-colors"
                >
                  hello@ghazaryanweb.studio
                </a>
              </li>
              <li>Available for projects worldwide</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#1E293B] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Ghazaryan Web Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-white/40">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
