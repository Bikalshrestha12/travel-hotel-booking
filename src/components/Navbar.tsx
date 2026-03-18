"use client";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Hotels", href: "/hotels" },
    { name: "Flights", href: "/flights" },
    { name: "Travel", href: "/travel" },
    { name: "Deals", href: "/deals" },
    { name: "AI Planner", href: "/ai-planner" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-50 backdrop-blur-xl bg-white/80 border-b border-white/20"
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            className="text-2xl font-black bg-linear-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent"
            whileHover={{ scale: 1.05 }}
          >
            ✈️ TravelPro
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link key={item.name} href={item.href} className="relative group">
                <motion.span
                  className="font-semibold text-gray-700 hover:text-blue-600 transition-colors duration-300"
                  whileHover={{ y: -2 }}
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-linear-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-300 origin-left" />
                </motion.span>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <motion.button
              className="px-6 py-2 bg-linear-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Sign In
            </motion.button>
            <button
              className="md:hidden p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
