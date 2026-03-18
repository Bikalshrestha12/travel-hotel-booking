"use client";
import { motion, AnimatePresence } from "framer-motion";
import {
  Tag,
  Percent,
  Clock,
  Star,
  Heart,
  Award,
  MapPin,
  Plane,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Crown,
  Zap,
  Gift,
  FireExtinguisher,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function DealsPage() {
  const [activeCategory, setActiveCategory] = useState("flash");
  const [currentHeroDeal, setCurrentHeroDeal] = useState(0);
  const [currentFlashDeal, setCurrentFlashDeal] = useState(0);
  const dealsRef = useRef(null);
  const flashRef = useRef(null);

  // Hero Deals (Largest discounts)
  const heroDeals = [
    {
      title: "Dubai Luxury Escape",
      subtitle: "5⭐ All-Inclusive",
      original: 2450,
      discount: 1899,
      save: 22,
      type: "hotel+flight",
      image:
        "https://imgs.search.brave.com/ixgdQnog6sluagTFbFVuKA3Lb1MRY2DLN5yKCdyJqIA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90cmF2/ZWwybmV4dC5jb20v/d3AtY29udGVudC91/cGxvYWRzL2x1eHVy/eS1ob3RlbHMtaW4t/QmFsaS0xOC5qcGc",
    },
    {
      title: "Maldives Overwater Villa",
      subtitle: "Private Pool • 7 Nights",
      original: 3890,
      discount: 2499,
      save: 36,
      type: "hotel",
      image:
        "https://imgs.search.brave.com/8L0Fm5A5AZ79jyuh7EGTlRqcpDsQ3ptvdN1siP-XrA4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zb25l/dmEtb2ZmbG9hZC1t/ZWRpYS1saWJyYXJ5/LnN0b3JhZ2UuZ29v/Z2xlYXBpcy5jb20v/d3AtY29udGVudC91/cGxvYWRzLzIwMjEv/MDMvMzAxNDUyMzAv/MS1CZWRyb29tLVdh/dGVyLVJlc2VydmUt/d2l0aC1TbGlkZS1J/Y29uLTE2eDktMS01/MDB4MjgxLnBuZw",
    },
    {
      title: "Europe Mega Tour",
      subtitle: "Paris • Rome • London",
      original: 4290,
      discount: 2999,
      save: 30,
      type: "package",
      image:
        "https://imgs.search.brave.com/QzTXB4_ytKKg5JAJLKqBoOOmVrBI5uVXPp3HSkXriI8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuYnVja2V0bGlz/dGx5LmJsb2cvc2l0/ZXMvNWFkZjc3OGI2/ZWFiY2MwMDE5MGI3/NWIxL2Fzc2V0cy81/YWUzNmUzN2MyYzhk/ODAwMTNiMGViNjcv/Zm9sbG93LW1lLWV1/cm9wZS0zLW1vbnRo/cy1waG90b3Mtc3Bh/aW4tc3dpdHplcmxh/bmQtZ2VybWEtaW1h/Z2UtMTExLmpwZw",
    },
  ];

  // Flash Deals (24h limited)
  const flashDeals = [
    { title: "Bangkok 3⭐", original: 456, discount: 289, save: 37, hours: 14 },
    { title: "Delhi Direct", original: 189, discount: 89, save: 53, hours: 8 },
    {
      title: "Bali All-Inc",
      original: 789,
      discount: 499,
      save: 37,
      hours: 22,
    },
    {
      title: "Doha Stopover",
      original: 345,
      discount: 199,
      save: 42,
      hours: 6,
    },
    {
      title: "Phuket Beach",
      original: 678,
      discount: 389,
      save: 43,
      hours: 18,
    },
  ];

  // All Deals Grid
  const allDeals = [
    {
      category: "flash",
      title: "Paris Spring Sale",
      original: 1299,
      discount: 799,
      save: 38,
      type: "package",
    },
    {
      category: "hotel",
      title: "Singapore Marina Bay",
      original: 899,
      discount: 549,
      save: 39,
      type: "hotel",
    },
    {
      category: "flight",
      title: "KTM-DXB Nonstop",
      original: 345,
      discount: 245,
      save: 29,
      type: "flight",
    },
    {
      category: "flash",
      title: "Tokyo Cherry Blossom",
      original: 2199,
      discount: 1499,
      save: 32,
      type: "package",
    },
    {
      category: "hotel",
      title: "Goa Beach Resort",
      original: 456,
      discount: 289,
      save: 37,
      type: "hotel",
    },
    {
      category: "flight",
      title: "KTM-BKK Direct",
      original: 256,
      discount: 156,
      save: 39,
      type: "flight",
    },
  ];

  useEffect(() => {
    // Hero deal animations
    gsap.fromTo(
      ".deal-hero-card",
      { opacity: 0, scale: 0.8, y: 100 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.5,
        stagger: 0.3,
        ease: "back.out(1.7)",
      },
    );

    // Deals grid animations
    ScrollTrigger.create({
      trigger: dealsRef.current,
      start: "top 85%",
      onEnter: () => {
        gsap.fromTo(
          ".deal-card",
          { opacity: 0, x: -60, rotationY: 20 },
          {
            opacity: 1,
            x: 0,
            rotationY: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "back.out(1.7)",
          },
        );
      },
    });

    // Flash sale timer animations
    gsap.to(".flash-timer", {
      // scale: [1, 1.1, 1],
      duration: 1,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
    });

    return () => ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }, []);

  // Auto-rotate hero deals
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroDeal((prev) => (prev + 1) % heroDeals.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Auto-rotate flash deals
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFlashDeal((prev) => (prev + 1) % flashDeals.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen mt-10 pt-8 bg-linear-to-br from-rose-900/20 via-orange-500/10 to-emerald-900/20 overflow-hidden">
      {/* Hero Deals Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-grid-pattern opacity-3" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(239,68,68,.15),transparent_50%)]" />
          <div className="absolute top-1/4 left-10 w-96 h-96 bg-linear-to-r from-rose-500/20 to-orange-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-20 w-80 h-80 bg-linear-to-r from-emerald-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="container mx-auto px-6 text-center relative z-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentHeroDeal}
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.8 }}
              className="deal-hero-card max-w-6xl mx-auto"
            >
              <div className="bg-white/5 backdrop-blur-3xl rounded-4xl p-12 border border-white/20 shadow-3xl overflow-hidden relative group">
                <div className="absolute inset-0 bg-linear-to-r from-rose-500/10 via-orange-500/5 to-emerald-500/10" />

                {/* Deal Badge */}
                <motion.div
                  className="absolute -top-2 left-12 bg-linear-to-r from-rose-500 to-orange-500 text-white px-6 py-2 rounded-full font-bold text-lg shadow-2xl"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.3, type: "spring" }}
                >
                  🔥 LIMITED TIME
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 relative z-10">
                  {/* Left Content */}
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <div className="inline-flex items-center gap-2 bg-rose-500/20 text-rose-400 px-4 py-2 rounded-full mb-6 font-bold">
                      <FireExtinguisher className="w-5 h-5" />
                      Today's Top Deal
                    </div>

                    <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight bg-linear-to-r from-white to-gray-200 bg-clip-text -tracking-wide">
                      {heroDeals[currentHeroDeal].title}
                    </h1>

                    <p className="text-2xl text-cyan-400 font-bold mb-8">
                      {heroDeals[currentHeroDeal].subtitle}
                    </p>

                    {/* Pricing */}
                    <div className="relative">
                      <div className="flex items-baseline gap-4 mb-8">
                        <div className="text-7xl font-black bg-linear-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                          ${heroDeals[currentHeroDeal].discount}
                        </div>
                        <div className="text-3xl font-bold text-gray-400 line-through">
                          ${heroDeals[currentHeroDeal].original}
                        </div>
                        <div className="ml-auto">
                          <div className="inline-flex items-center bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full font-bold text-lg">
                            <Percent className="w-4 h-4 mr-1" />
                            Save {heroDeals[currentHeroDeal].save}%
                          </div>
                        </div>
                      </div>
                    </div>

                    <motion.button
                      className="bg-linear-to-r from-emerald-600 via-green-600 to-emerald-700 text-white px-12 py-6 rounded-3xl font-black text-2xl shadow-3xl hover:shadow-4xl transition-all duration-500 flex items-center gap-4 backdrop-blur-xl group/cta"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Crown className="w-7 h-7 group-hover/cta:rotate-12 transition-transform" />
                      Grab This Deal Now
                    </motion.button>
                  </motion.div>

                  {/* Right Image */}
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                    className="relative h-96 lg:h-125 rounded-3xl overflow-hidden shadow-3xl"
                  >
                    <img
                      src={heroDeals[currentHeroDeal].image}
                      alt={heroDeals[currentHeroDeal].title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="inline-flex items-center bg-white/20 backdrop-blur-xl px-6 py-3 rounded-2xl text-white font-bold border border-white/30">
                        <Gift className="w-5 h-5 mr-2" />
                        {heroDeals[currentHeroDeal].type.toUpperCase()} Package
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Hero Controls */}
          <div className="flex gap-4 mt-12 justify-center">
            {heroDeals.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentHeroDeal(i)}
                className={`w-3 h-3 rounded-full transition-all duration-500 ${
                  i === currentHeroDeal
                    ? "w-12 bg-linear-to-r from-emerald-400 to-cyan-500 shadow-lg scale-110"
                    : "bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="relative py-20 bg-linear-to-b from-slate-900/50 to-rose-900/20">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap gap-3 justify-center bg-white/5 backdrop-blur-2xl rounded-3xl p-3 border border-white/20 max-w-4xl mx-auto mb-20">
            {[
              { id: "flash", label: "⚡ Flash Sales", count: 27 },
              { id: "hotel", label: "🏨 Hotels", count: 156 },
              { id: "flight", label: "✈️ Flights", count: 89 },
              { id: "package", label: "🎒 Packages", count: 43 },
              { id: "lastminute", label: "⏰ Last Minute", count: 12 },
            ].map((tab) => (
              <motion.button
                key={tab.id}
                className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-400 flex items-center gap-2 ${
                  activeCategory === tab.id
                    ? "bg-linear-to-r from-rose-500 to-orange-500 text-white shadow-2xl scale-105"
                    : "text-gray-300 hover:text-white hover:bg-white/10"
                }`}
                onClick={() => setActiveCategory(tab.id)}
                whileTap={{ scale: 0.98 }}
              >
                {tab.label}
                <span className="text-sm bg-black/20 px-2 py-1 rounded-full ml-2">
                  {tab.count}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Flash Sale Countdown */}
      <section
        ref={flashRef}
        className="relative py-24 bg-linear-to-b from-rose-900/30 to-orange-900/20"
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center bg-rose-500/20 text-rose-400 px-6 py-3 rounded-full font-bold mb-8"
            >
              <Zap className="w-5 h-5 mr-2 animate-pulse" />
              FLASH SALE - Ends in
            </motion.div>
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-linear-to-r from-white to-gray-300 bg-clip-text text-transparent">
              {flashDeals[currentFlashDeal].hours}h Remaining
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
            {flashDeals.map((deal, i) => (
              <motion.div
                key={i}
                className="group relative bg-linear-to-br from-rose-500/10 to-orange-500/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20 hover:border-rose-400/50 hover:shadow-3xl transition-all duration-500 h-full cursor-pointer"
                whileHover={{ y: -15, scale: 1.05 }}
              >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-linear-to-r from-rose-500 to-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                  Save {deal.save}%
                </div>

                <div className="text-2xl font-bold text-white mb-4 text-center leading-tight">
                  {deal.title}
                </div>

                <div className="flex items-baseline justify-center gap-2 mb-6">
                  <div className="text-3xl font-black bg-linear-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                    ${deal.discount}
                  </div>
                  <div className="text-xl text-gray-500 line-through">
                    ${deal.original}
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 mb-6">
                  <div className="flash-timer w-2 h-2 bg-rose-400 rounded-full animate-ping" />
                  <span className="text-rose-400 font-bold text-sm">
                    Limited Stock
                  </span>
                </div>

                <motion.button
                  className="w-full bg-linear-to-r from-emerald-600 to-cyan-600 text-white py-3 px-6 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-400"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Book Now
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* All Deals Grid */}
      <section
        ref={dealsRef}
        className="relative py-32 bg-linear-to-b from-slate-900 to-rose-900/30"
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-16">
            <h2 className="text-5xl md:text-6xl font-black  bg-linear-to-r from-white to-gray-300 bg-clip-text text-transparent">
              All Deals
            </h2>
            <motion.button
              className="flex items-center gap-3 bg-white/10 backdrop-blur-xl text-white px-8 py-4 rounded-3xl font-bold hover:bg-white/20 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
            >
              <Tag className="w-5 h-5" />
              Load More
            </motion.button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {allDeals.map((deal, i) => (
              <motion.div
                key={i}
                className="deal-card group bg-white/5 backdrop-blur-3xl hover:bg-white/10 rounded-4xl p-8 border border-white/15 hover:border-rose-400/50 transition-all duration-700 cursor-pointer overflow-hidden relative h-full"
                whileHover={{ y: -20, scale: 1.02 }}
              >
                <div className="absolute inset-0 bg-linear-to-br from-rose-500/10 to-orange-500/10 scale-0 group-hover:scale-100 rounded-4xl transition-all duration-700" />

                <div className="relative z-10">
                  {/* Category Badge */}
                  <div
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold mb-6 ${
                      deal.category === "flash"
                        ? "bg-linear-to-r from-rose-500/20 text-rose-400 border border-rose-400/30"
                        : "bg-linear-to-r from-emerald-500/20 text-emerald-400 border border-emerald-400/30"
                    }`}
                  >
                    {deal.category === "flash" && (
                      <FireExtinguisher className="w-4 h-4" />
                    )}
                    {deal.category}
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-rose-400 transition-colors">
                    {deal.title}
                  </h3>

                  {/* Price */}
                  <div className="flex items-baseline gap-4 mb-8">
                    <div className="text-4xl font-black bg-linear-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                      ${deal.discount}
                    </div>
                    <div className="text-xl text-gray-500 line-through">
                      ${deal.original}
                    </div>
                    <div className="ml-auto">
                      <div className="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-sm font-bold">
                        Save {deal.save}%
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <motion.button
                      className="flex-1 bg-linear-to-r from-emerald-600 to-cyan-600 text-white py-3 px-6 rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all duration-400 flex items-center justify-center gap-2"
                      whileHover={{ scale: 1.02 }}
                    >
                      <Heart className="w-5 h-5 group-hover:fill-red-400 transition-fill" />
                      Book Deal
                    </motion.button>
                    <motion.button
                      className="p-3 bg-white/20 backdrop-blur-xl rounded-2xl text-white hover:bg-white/30 transition-all duration-400"
                      whileHover={{ scale: 1.1, rotate: 180 }}
                    >
                      <Bookmark className="w-6 h-6" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
