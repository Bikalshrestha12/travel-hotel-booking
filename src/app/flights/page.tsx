"use client";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plane,
  MapPin,
  Calendar,
  Search,
  Users,
  Award,
  Clock,
  ChevronLeft,
  ChevronRight,
  Star,
  Heart,
  Filter,
  ArrowLeft,
  TrendingUp,
  Shield,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function FlightsPage() {
  const [activeTab, setActiveTab] = useState("oneway");
  const [priceRange, setPriceRange] = useState(500);
  const [filters, setFilters] = useState({
    nonstop: false,
    airlines: [],
    time: "",
    class: "economy",
  });
  const [flights, setFlights] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroRef = useRef(null);
  const resultsRef = useRef(null);

  // Sample flight data
  const popularFlights = [
    {
      id: 1,
      from: "Kathmandu (KTM)",
      to: "Dubai (DXB)",
      price: 245,
      duration: "4h 30m",
      stops: 0,
    },
    {
      id: 2,
      from: "Kathmandu (KTM)",
      to: "Delhi (DEL)",
      price: 89,
      duration: "1h 45m",
      stops: 0,
    },
    {
      id: 3,
      from: "Kathmandu (KTM)",
      to: "Bangkok (BKK)",
      price: 156,
      duration: "3h 20m",
      stops: 0,
    },
    {
      id: 4,
      from: "Kathmandu (KTM)",
      to: "Singapore (SIN)",
      price: 289,
      duration: "4h 50m",
      stops: 1,
    },
  ];

  const airlines = [
    "Qatar Airways",
    "Emirates",
    "Air India",
    "Thai Airways",
    "Singapore Airlines",
  ];

  useEffect(() => {
    // Hero animations
    gsap.fromTo(
      ".hero-flight-card",
      { opacity: 0, y: 80, rotationX: -10 },
      {
        opacity: 1,
        y: 0,
        rotationX: 0,
        duration: 1,
        stagger: 0.2,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: ".flights-hero",
          start: "top 80%",
        },
      },
    );

    // Flight results animations
    ScrollTrigger.create({
      trigger: resultsRef.current,
      start: "top 85%",
      onEnter: () => {
        gsap.fromTo(
          ".flight-card",
          { opacity: 0, x: -60, scale: 0.9 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "back.out(1.7)",
          },
        );
      },
    });

    // Continuous animations
    gsap.to(".floating-plane", {
      y: -30,
      rotation: 10,
      duration: 3,
      ease: "power2.inOut",
      repeat: -1,
      yoyo: true,
      stagger: 0.5,
    });

    return () => ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }, []);

  // Auto carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % popularFlights.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen mt-10 pt-8 bg-linear-to-br from-slate-900 via-blue-900/30 to-slate-900 overflow-hidden">
      {/* Hero Section */}
      <section className="flights-hero relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />

          {/* Floating planes */}
          <motion.div
            className="floating-plane absolute top-1/4 left-10 w-24 h-24"
            animate={{
              x: [0, 100, 0],
              rotate: [0, 10, 0],
              y: [0, -20, 0],
            }}
            transition={{ duration: 15, repeat: Infinity }}
          >
            <Plane className="w-full h-full text-blue-400 opacity-40" />
          </motion.div>

          <motion.div
            className="floating-plane absolute bottom-1/4 right-20 w-20 h-20"
            animate={{
              x: [0, -80, 0],
              rotate: [0, -8, 0],
              y: [0, 15, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, delay: 5 }}
          >
            <Plane className="w-full h-full text-cyan-400 opacity-30" />
          </motion.div>

          {/* Gradient orbs */}
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-linear-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-48 left-20 w-80 h-80 bg-linear-to-r from-purple-500/15 to-pink-500/15 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 text-center relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-6xl md:text-8xl font-black bg-linear-to-r from-white via-cyan-100 to-blue-200 bg-clip-text text-transparent mb-8 leading-[0.9] tracking-[-0.03em]">
              Find Your{" "}
              <span className="bg-linear-to-r from-cyan-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent drop-shadow-2xl">
                Perfect Flight
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-20 max-w-2xl mx-auto leading-relaxed">
              Book premium flights worldwide with real-time prices, AI-powered
              recommendations, and exclusive deals. Your journey starts here.
            </p>

            {/* Flight Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
              {[
                { num: "2.5M", label: "Flights Monthly", icon: Plane },
                { num: "197", label: "Countries Served", icon: MapPin },
                { num: "4.9", label: "Average Rating", icon: Star },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="hero-flight-card group bg-white/8 backdrop-blur-3xl hover:bg-white/15 rounded-3xl p-8 border border-white/15 hover:border-cyan-400/50 transition-all duration-500 relative overflow-hidden"
                  whileHover={{ y: -12, scale: 1.03 }}
                >
                  <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <stat.icon className="w-14 h-14 text-cyan-400 mx-auto mb-4 relative z-10 drop-shadow-lg" />
                  <div className="text-3xl font-black text-white mb-2 relative z-10">
                    {stat.num}
                  </div>
                  <div className="text-gray-300 font-semibold relative z-10">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Advanced Flight Search */}
      <section className="relative py-24 bg-linear-to-b from-slate-900/50 to-blue-900/20">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            {/* Search Tabs */}
            <div className="flex gap-2 bg-white/10 backdrop-blur-2xl rounded-3xl p-2 mb-8 border border-white/20">
              {["oneway", "roundtrip", "multicity"].map((tab) => (
                <motion.button
                  key={tab}
                  className={`flex-1 py-4 px-6 rounded-2xl font-bold text-lg transition-all duration-400 relative ${
                    activeTab === tab
                      ? "bg-linear-to-r from-cyan-500 to-blue-600 text-white shadow-2xl scale-[1.02]"
                      : "text-gray-300 hover:text-white hover:bg-white/10"
                  }`}
                  onClick={() => setActiveTab(tab)}
                  whileTap={{ scale: 0.98 }}
                >
                  {tab === "oneway" && "→ One Way"}
                  {tab === "roundtrip" && "↔️ Round Trip"}
                  {tab === "multicity" && "🌍 Multi-City"}
                </motion.button>
              ))}
            </div>

            {/* Flight Search Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/10 backdrop-blur-3xl rounded-4xl p-8 border border-white/20 shadow-3xl hover:shadow-4xl transition-all duration-500"
            >
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-end">
                {/* From */}
                <div className="relative group">
                  <label className="text-sm font-semibold text-gray-300 mb-2 flex items-center gap-2">
                    <MapPin className="w-4 h-4" /> From
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Kathmandu (KTM)"
                      className="w-full pl-12 pr-6 py-4 bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none transition-all duration-300 text-lg font-semibold"
                    />
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  </div>
                  <div className="absolute -bottom-8 left-0 text-xs text-gray-500 bg-black/50 px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    Popular: KTM, DEL, DXB, BKK
                  </div>
                </div>

                {/* To */}
                <div className="relative group lg:col-span-1">
                  <label className="text-sm font-semibold text-gray-300 mb-2 flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" /> To
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Where to?"
                      className="w-full pl-12 pr-6 py-4 bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none transition-all duration-300 text-lg font-semibold"
                    />
                    <Plane className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  </div>
                </div>

                {/* Dates */}
                <div className="lg:col-span-2">
                  <label className="text-sm font-semibold text-gray-300 mb-2 flex items-center gap-2">
                    <Calendar className="w-4 h-4" /> Depart
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="date"
                      className="w-full px-4 py-4 bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none transition-all duration-300"
                    />
                    {activeTab === "roundtrip" && (
                      <input
                        type="date"
                        className="w-full px-4 py-4 bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none transition-all duration-300"
                      />
                    )}
                  </div>
                </div>

                {/* Search Button */}
                <motion.button
                  className="w-full lg:w-auto bg-linear-to-r from-cyan-600 via-blue-600 to-emerald-600 text-white px-12 py-6 rounded-3xl font-bold text-xl shadow-3xl hover:shadow-4xl transition-all duration-400 flex items-center justify-center gap-3 h-full"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Search className="w-6 h-6" />
                  Search Flights
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Popular Routes Carousel */}
      <section className="relative py-24 bg-linear-to-b from-slate-900 to-blue-900/30">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-black text-center text-white mb-20 bg-linear-to-r from-white to-gray-300 bg-clip-text"
          >
            Popular Routes
          </motion.h2>

          <div className="relative max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, scale: 0.9, x: 50 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9, x: -50 }}
                transition={{ duration: 0.7 }}
                className="group relative h-80 rounded-4xl overflow-hidden shadow-3xl bg-linear-to-r from-white/5 to-blue-500/5 backdrop-blur-xl border border-white/20"
              >
                <div className="absolute inset-0 bg-linear-to-r from-cyan-500/10 via-blue-500/5 to-transparent" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(120,119,198,.3),transparent)]" />

                <div className="absolute left-8 top-8 right-8 h-29 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/30 flex items-center px-6">
                  <div className="text-left flex-1">
                    <div className="text-3xl font-bold text-white mb-1">
                      {popularFlights[currentSlide].from.split(" ")[0]}
                    </div>
                    <div className="text-sm text-gray-400 mb-4">
                      Kathmandu Airport
                    </div>
                    <div className="flex items-center gap-2 text-white/80">
                      <Plane className="w-5 h-5" />
                      <span>Direct Flight</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-6xl font-black bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                      ${popularFlights[currentSlide].price}
                    </div>
                    <div className="text-2xl font-bold text-white">
                      {popularFlights[currentSlide].duration}
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-8 left-8 text-white">
                  <div className="text-4xl font-black">
                    {popularFlights[currentSlide].to.split(" ")[0]}
                  </div>
                  <div className="text-lg text-gray-300 mt-1">
                    {popularFlights[currentSlide].to}
                  </div>
                </div>

                <motion.div
                  className="absolute -right-4 top-1/2 -translate-y-1/2 w-24 h-24 bg-linear-to-r from-emerald-500 to-cyan-500 rounded-full flex items-center justify-center shadow-2xl"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <Plane className="w-10 h-10 text-white" />
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <button
              onClick={() =>
                setCurrentSlide(
                  (p) =>
                    (p - 1 + popularFlights.length) % popularFlights.length,
                )
              }
              className="absolute -left-20 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-xl hover:bg-white/40 p-4 rounded-3xl shadow-2xl transition-all"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <button
              onClick={() =>
                setCurrentSlide((p) => (p + 1) % popularFlights.length)
              }
              className="absolute -right-20 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-xl hover:bg-white/40 p-4 rounded-3xl shadow-2xl transition-all"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            {/* Dots */}
            <div className="flex gap-3 justify-center mt-16">
              {popularFlights.map((_, i) => (
                <button
                  key={i}
                  className={`w-3 h-3 rounded-full transition-all duration-500 ${
                    i === currentSlide
                      ? "w-12 bg-linear-to-r from-cyan-400 to-blue-500 shadow-lg scale-110"
                      : "bg-white/40 hover:bg-white/70"
                  }`}
                  onClick={() => setCurrentSlide(i)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Flight Results */}
      <section
        ref={resultsRef}
        className="relative py-32 bg-linear-to-b from-slate-800 to-slate-900"
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-white bg-linear-to-r from-white to-gray-300 bg-clip-text">
              Best Deals Found
            </h2>
            <div className="flex items-center gap-4 text-gray-400">
              <span>Sort by:</span>
              <select className="bg-white/10 backdrop-blur-xl border border-white/20 px-4 py-2 rounded-xl text-white">
                <option>Price Low-High</option>
                <option>Price High-Low</option>
                <option>Fastest</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {[
              {
                from: "Kathmandu",
                to: "Dubai",
                airline: "Qatar Airways",
                price: 245,
                duration: "4h 30m",
                stops: 0,
                time: "08:00 - 12:30",
                rating: 4.9,
              },
              {
                from: "Kathmandu",
                to: "Delhi",
                airline: "Air India",
                price: 89,
                duration: "1h 45m",
                stops: 0,
                time: "14:20 - 16:05",
                rating: 4.7,
              },
              {
                from: "Kathmandu",
                to: "Bangkok",
                airline: "Thai Airways",
                price: 156,
                duration: "3h 20m",
                stops: 0,
                time: "18:45 - 22:05",
                rating: 4.8,
              },
              {
                from: "Kathmandu",
                to: "Singapore",
                airline: "Singapore Airlines",
                price: 289,
                duration: "4h 50m",
                stops: 1,
                time: "06:30 - 14:20",
                rating: 4.9,
              },
            ].map((flight, i) => (
              <motion.div
                key={i}
                className="flight-card group bg-white/5 backdrop-blur-3xl hover:bg-white/10 rounded-4xl p-8 border border-white/15 hover:border-cyan-400/50 transition-all duration-700 hover:shadow-3xl relative overflow-hidden cursor-pointer"
                whileHover={{ y: -15, scale: 1.02 }}
              >
                <div className="absolute inset-0 bg-linear-to-r from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-all duration-700" />

                <div className="flex items-start justify-between mb-6 relative z-10">
                  <div>
                    <div className="text-2xl font-bold text-white mb-1">
                      {flight.from} → {flight.to}
                    </div>
                    <div className="text-gray-400 text-sm mb-2">
                      {flight.airline} •{" "}
                      {flight.stops === 0 ? "Nonstop" : `${flight.stops} stop`}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-4xl font-black bg-linear-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                      ${flight.price}
                    </div>
                    <div className="text-sm text-gray-400">per person</div>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-6 relative z-10">
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <div className="text-lg font-bold text-white">08:00</div>
                      <div className="text-xs text-gray-500">KTM</div>
                    </div>
                    <div className="flex flex-col items-center">
                      <Plane className="w-6 h-6 text-gray-400 mx-2 mb-1" />
                      <div className="w-20 h-1 bg-linear-to-r from-gray-700 to-transparent rounded-full" />
                      <div className="text-xs font-medium text-gray-400">
                        {flight.duration}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-white">
                        {flight.time.split(" - ")[1]}
                      </div>
                      <div className="text-xs text-gray-500">
                        {flight.to.slice(0, 3)}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {[...Array(5)].map((_, j) => (
                      <Star
                        key={j}
                        className={`w-4 h-4 ${j < flight.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-500"}`}
                      />
                    ))}
                  </div>
                </div>

                <motion.button
                  className="w-full bg-linear-to-r from-emerald-600 to-cyan-600 text-white py-4 px-8 rounded-3xl font-bold text-lg shadow-2xl hover:shadow-3xl transition-all duration-400 relative z-10 flex items-center justify-center gap-3"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Heart className="w-5 h-5 group-hover:fill-red-400 transition-all" />
                  Select Flight
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
