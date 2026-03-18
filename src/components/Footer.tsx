"use client";

import Link from "next/link";
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
  ChevronDown,
  ChevronRight,
  Star,
  Plane,
  Bed,
  Award,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  const navigation = {
    company: [
      { name: "About Us", href: "/about" },
      { name: "Careers", href: "/careers" },
      { name: "Press", href: "/press" },
      { name: "Premium", href: "/premium" },
      { name: "AI Planner", href: "/ai-planner" },
    ],
    support: [
      { name: "Help Center", href: "/help" },
      { name: "Contact", href: "/contact" },
      { name: "Booking Policy", href: "/policy" },
      { name: "FAQ", href: "/faq" },
      { name: "Status", href: "/status" },
    ],
    legal: [
      { name: "Privacy", href: "/privacy" },
      { name: "Terms", href: "/terms" },
      { name: "Cookies", href: "/cookies" },
      { name: "Accessibility", href: "/accessibility" },
    ],
  };

  const quickLinks = [
    { name: "Hotels", href: "/hotels", icon: Bed },
    { name: "Flights", href: "/flights", icon: Plane },
    { name: "Deals", href: "/deals", icon: Star },
    { name: "Packages", href: "/packages", icon: Award },
  ];

  return (
    <footer className="bg-linear-to-b from-slate-900/80 via-slate-900 to-black/50 backdrop-blur-xl border-t border-white/10 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="absolute top-20 left-20 w-72 h-72 bg-linear-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-linear-to-r from-purple-500/10 to-emerald-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-6">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-24 relative z-10">
          {/* Brand & Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-linear-to-br from-cyan-500 via-blue-500 to-emerald-500 rounded-3xl flex items-center justify-center shadow-2xl">
                <Star className="w-7 h-7 text-white drop-shadow-lg" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-black bg-linear-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  TravelPremium
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                  Premium travel worldwide
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {quickLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  className="group flex items-center gap-3 p-3 rounded-2xl bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer"
                  whileHover={{ x: 8 }}
                >
                  <link.icon className="w-5 h-5 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
                  <Link
                    href={link.href}
                    className="font-semibold text-white hover:text-gray-200"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Contact Info */}
            <div className="pt-8 border-t border-white/10">
              <div className="flex items-center gap-3 mb-4 p-3 bg-white/5 rounded-2xl">
                <Mail className="w-5 h-5 text-gray-400" />
                <span className="text-gray-300 font-medium">
                  hello@travelpremium.com
                </span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl">
                <Phone className="w-5 h-5 text-gray-400" />
                <span className="text-gray-300 font-medium">
                  +1 (555) 901-2345
                </span>
              </div>
            </div>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            <h4 className="text-xl font-bold text-white flex items-center gap-2">
              Company
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </h4>
            <div className="space-y-3">
              {navigation.company.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block text-gray-300 hover:text-white font-medium transition-colors group"
                >
                  <span className="group-hover:ml-2 transition-all duration-300">
                    {item.name}
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Support */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <h4 className="text-xl font-bold text-white flex items-center gap-2">
              Support
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </h4>
            <div className="space-y-3">
              {navigation.support.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block text-gray-300 hover:text-white font-medium transition-colors group"
                >
                  <span className="group-hover:ml-2 transition-all duration-300">
                    {item.name}
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Legal */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <h4 className="text-xl font-bold text-white flex items-center gap-2">
              Legal
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </h4>
            {/* <div className="grid grid-cols-2 gap-4"> */}
            <div className="space-y-3">
              {navigation.legal.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block text-gray-300 hover:text-white font-medium transition-colors text-sm group"
                >
                  <span className="group-hover:ml-2 transition-all duration-300">
                    {item.name}
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-linear-to-r from-transparent via-white/20 to-transparent my-16" />

        {/* Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-16 relative z-10">
          {/* Social Media */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex items-center gap-6"
          >
            <motion.div
              className="w-12 h-12 bg-linear-to-br from-cyan-500/20 to-blue-500/20 backdrop-blur-xl rounded-2xl border border-white/20 flex items-center justify-center hover:bg-cyan-500/40 hover:border-cyan-400/50 transition-all duration-300 cursor-pointer group"
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <Facebook className="w-6 h-6 text-cyan-300 group-hover:text-white transition-colors" />
            </motion.div>
            <motion.div
              className="w-12 h-12 bg-linear-to-br from-blue-500/20 to-indigo-500/20 backdrop-blur-xl rounded-2xl border border-white/20 flex items-center justify-center hover:bg-blue-500/40 hover:border-blue-400/50 transition-all duration-300 cursor-pointer group"
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <Twitter className="w-6 h-6 text-blue-300 group-hover:text-white transition-colors" />
            </motion.div>
            <motion.div
              className="w-12 h-12 bg-linear-to-br from-rose-500/20 to-pink-500/20 backdrop-blur-xl rounded-2xl border border-white/20 flex items-center justify-center hover:bg-rose-500/40 hover:border-rose-400/50 transition-all duration-300 cursor-pointer group"
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <Instagram className="w-6 h-6 text-rose-300 group-hover:text-white transition-colors" />
            </motion.div>
            <motion.div
              className="w-12 h-12 bg-linear-to-br from-red-500/20 to-orange-500/20 backdrop-blur-xl rounded-2xl border border-white/20 flex items-center justify-center hover:bg-red-500/40 hover:border-red-400/50 transition-all duration-300 cursor-pointer group"
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <Youtube className="w-6 h-6 text-red-300 group-hover:text-white transition-colors" />
            </motion.div>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative max-w-md mx-auto md:mx-0"
          >
            <h4 className="text-lg font-bold text-white mb-4">
              Get Premium Deals
            </h4>
            <p className="text-gray-400 text-sm mb-6">
              Exclusive offers delivered to your inbox weekly
            </p>
            <div className="flex gap-2 bg-white/5 backdrop-blur-xl rounded-3xl p-1 border border-white/20 hover:border-white/30 transition-all duration-300">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-transparent px-6 py-4 text-white placeholder-gray-400 border-none outline-none rounded-2xl font-medium"
              />
              <motion.button
                className="bg-linear-to-r from-emerald-600 to-cyan-600 text-white px-8 py-4 rounded-2xl font-bold hover:shadow-2xl transition-all duration-300 whitespace-nowrap"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </div>
          </motion.div>

          {/* App Download */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex flex-col sm:flex-row gap-4 items-center justify-center md:justify-end"
          >
            <div className="text-center md:text-right">
              <h5 className="text-white font-bold text-lg mb-2">
                Download App
              </h5>
              <p className="text-gray-400 text-sm">10% off first booking</p>
            </div>
            <div className="flex gap-3">
              <motion.div
                className="w-44 h-14 bg-linear-to-r from-black/50 to-black/30 backdrop-blur-xl rounded-2xl border border-white/20 flex items-center px-6 hover:shadow-2xl transition-all duration-300 cursor-pointer group"
                whileHover={{ scale: 1.05, y: -2 }}
              >
                <div className="bg-linear-to-r from-emerald-500 to-cyan-500 -ml-1 rounded-xl w-10 h-10 flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-xs">A</span>
                </div>
                <div>
                  <div className="text-white font-bold text-sm group-hover:underline">
                    Download
                  </div>
                  <div className="text-gray-400 text-xs">App Store</div>
                </div>
              </motion.div>
              <motion.div
                className="w-44 h-14 bg-linear-to-r from-black/50 to-black/30 backdrop-blur-xl rounded-2xl border border-white/20 flex items-center px-6 hover:shadow-2xl transition-all duration-300 cursor-pointer group"
                whileHover={{ scale: 1.05, y: -2 }}
              >
                <div className="bg-linear-to-r from-cyan-500 to-blue-500 rounded-xl w-10 h-10 flex items-center justify-center mr-3 shadow-lg">
                  <span className="text-white font-bold text-xs">G</span>
                </div>
                <div>
                  <div className="text-white font-bold text-sm group-hover:underline">
                    Get it on
                  </div>
                  <div className="text-gray-400 text-xs">Google Play</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Copyright */}
        <div className="pt-16 pb-8 border-t border-white/10">
          <div className="text-center text-gray-400 text-sm">
            <p>
              &copy; 2026 TravelPremium. All rights reserved. Premium travel for
              premium travelers.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
