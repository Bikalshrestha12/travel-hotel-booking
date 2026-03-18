"use client";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  Map,
  Calendar,
  Search,
  Users,
  Award,
  Star,
  Heart,
  Compass,
  ChevronLeft,
  ChevronRight,
  Globe,
  Clock,
  Zap,
  Shield,
  MessageCircle,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AIPlannerPage() {
  const [activeStep, setActiveStep] = useState(0);
  const [tripType, setTripType] = useState("");
  const [generatedPlan, setGeneratedPlan] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroRef = useRef(null);
  const featuresRef = useRef(null);
  const samplesRef = useRef(null);

  // Sample AI-generated trip plans
  const samplePlans = [
    {
      title: "Paris Romantic Getaway",
      subtitle: "7 Days • Luxury • €2,450/person",
      days: [
        "Eiffel Tower Dinner",
        "Louvre Private Tour",
        "Seine River Cruise",
        "Versailles Day Trip",
      ],
      image:
        "https://imgs.search.brave.com/_ZXqPVBG-DyiX45I7rogDrFahFxBQfrEbQ1hNnMDvPc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS1hcGkueG9ncnAu/Y29tL2ltYWdlcy8x/MmFhNWFhMy04Y2I2/LTQxZDctYWZiZi01/NzU1YmZmZDBkMTh-/cnNfNzY4LmgtY3Jf/MjM2LjAuMjEyMS4x/NDE0",
    },
    {
      title: "Tokyo Adventure Week",
      subtitle: "10 Days • Cultural • $3,200/person",
      days: [
        "Shibuya Crossing",
        "Sushi Making Class",
        "Mt. Fuji Hike",
        "Kyoto Day Trip",
      ],
      image:
        "https://imgs.search.brave.com/DnCF_rkeyIWrYcBXjLHL87j-BsPPdNTluLoPHmPp7lI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hay1k/LnRyaXBjZG4uY29t/L2ltYWdlcy8vMDU4/M3kxMjAwMG4zbm9v/b2lBQTZGX0NfNTY4/XzMyMC5qcGc_X2Zy/PXdj",
    },
    {
      title: "Bali Wellness Retreat",
      subtitle: "5 Days • Relaxation • $1,800/person",
      days: [
        "Ubud Monkey Forest",
        "Yoga Retreat",
        "Waterfall Hike",
        "Beach Sunset Dinner",
      ],
      image:
        "https://imgs.search.brave.com/U38XPxNgpDCxLzhkNqUPJG1pt34FuqHoi_zrQkH3gA8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9kZXN0/aW5hdGlvbmRlbHV4/ZS5jb20vd3AtY29u/dGVudC91cGxvYWRz/LzIwMjAvMDEvUmV2/aXZvLVdlbGxuZXNz/LVJlc29ydC1CYWxp/LVJldHJlYXQtRGVz/dGluYXRpb24tRGVs/dXhlLmpwZw",
    },
  ];

  useEffect(() => {
    // Hero animations
    gsap.fromTo(
      ".ai-hero-card",
      { opacity: 0, y: 100, rotationX: -20 },
      {
        opacity: 1,
        y: 0,
        rotationX: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: ".ai-hero-section",
          start: "top 80%",
        },
      },
    );

    // Features section
    ScrollTrigger.create({
      trigger: featuresRef.current,
      start: "top 85%",
      onEnter: () => {
        gsap.fromTo(
          ".ai-feature",
          { opacity: 0, x: -80, scale: 0.9 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 1,
            stagger: 0.15,
            ease: "back.out(1.7)",
          },
        );
      },
    });

    // Sample plans carousel animation
    ScrollTrigger.create({
      trigger: samplesRef.current,
      start: "top 85%",
      onEnter: () => {
        gsap.fromTo(
          ".plan-card",
          { opacity: 0, y: 60, rotationY: 30 },
          {
            opacity: 1,
            y: 0,
            rotationY: 0,
            duration: 1,
            stagger: 0.2,
            ease: "back.out(1.7)",
          },
        );
      },
    });

    // Floating AI elements
    gsap.to(".ai-particle", {
      y: -40,
      rotation: 360,
      scale: 1.2,
      duration: 25,
      ease: "none",
      repeat: -1,
      stagger: 0.3,
    });

    return () => ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }, []);

  // Auto-advance sample plans
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % samplePlans.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const plannerSteps = [
    "Tell us your dream destination",
    "Share your travel style & budget",
    "AI crafts your perfect itinerary",
    "Book everything with one click",
  ];

  return (
    <div className="min-h-screen mt-10 pt-8 bg-linear-to-br from-indigo-900 via-purple-900/30 to-slate-900 overflow-hidden">
      {/* Hero Section */}
      <section className="ai-hero-section relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated AI Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />

          {/* AI Neural Network Particles */}
          <motion.div
            className="ai-particle absolute top-20 left-20 w-32 h-32 bg-linear-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.3, 1], rotate: [0, 180, 360] }}
            transition={{ duration: 20, repeat: Infinity }}
          />
          <motion.div
            className="ai-particle absolute bottom-32 right-32 w-40 h-40 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.1, 1], rotate: [0, -180, 0] }}
            transition={{ duration: 25, repeat: Infinity, delay: 8 }}
          />

          {/* Pulsing AI Core */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-linear-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-full blur-3xl opacity-40 animate-pulse" />
        </div>

        <div className="container mx-auto px-6 text-center relative z-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black bg-linear-to-r from-white via-cyan-100 to-blue-200 bg-clip-text text-transparent mb-8 leading-[0.9] tracking-[-0.02em]">
              Your{" "}
              <span className="bg-linear-to-r from-cyan-400 via-emerald-400 to-blue-500 bg-clip-text text-transparent drop-shadow-3xl">
                AI Travel Planner
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Just tell us where you want to go and when. Our AI creates perfect
              personalized itineraries with flights, hotels, activities, and
              insider tips - instantly.
            </p>

            {/* AI Planner Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 max-w-4xl mx-auto">
              {[
                { num: "10K+", label: "Perfect Plans", icon: Brain },
                { num: "500K", label: "Happy Travelers", icon: Users },
                { num: "4.95", label: "AI Accuracy", icon: Award },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="ai-hero-card group bg-white/5 backdrop-blur-3xl hover:bg-white/10 rounded-3xl p-10 border border-white/15 hover:border-cyan-400/50 transition-all duration-700 relative overflow-hidden"
                  whileHover={{ y: -20, scale: 1.05 }}
                >
                  <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-emerald-500/20 scale-0 group-hover:scale-100 transition-all duration-700 rounded-3xl" />
                  <stat.icon className="w-16 h-16 text-cyan-400 mx-auto mb-6 drop-shadow-2xl relative z-10 animate-pulse" />
                  <div className="text-4xl md:text-5xl font-black text-white mb-4 relative z-10">
                    {stat.num}
                  </div>
                  <div className="text-gray-300 font-bold text-lg relative z-10">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <motion.button
                className="bg-linear-to-r from-cyan-600 via-emerald-600 to-blue-600 text-white px-12 py-6 rounded-3xl font-bold text-xl shadow-3xl hover:shadow-4xl transition-all duration-500 flex items-center gap-3 backdrop-blur-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Zap className="w-6 h-6" />
                Create My Plan Now
              </motion.button>
              <motion.button
                className="bg-white/10 backdrop-blur-xl text-white px-12 py-6 rounded-3xl font-bold text-xl border border-white/20 hover:border-white/40 hover:bg-white/20 transition-all duration-500 flex items-center gap-3"
                whileHover={{ scale: 1.02 }}
              >
                <Globe className="w-6 h-6" />
                See Sample Plans
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* AI Planner Steps */}
      <section className="relative py-32 bg-linear-to-b from-slate-900/50 to-purple-900/20">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-black text-center mb-24 bg-linear-to-r from-white to-gray-300 bg-clip-text text-transparent"
          >
            Plan in 4 Clicks
          </motion.h2>

          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
            {plannerSteps.map((step, i) => (
              <motion.div
                key={step}
                className={`relative group cursor-pointer ${
                  activeStep === i ? "scale-105" : ""
                }`}
                onClick={() => setActiveStep(i)}
                whileHover={{ y: -10 }}
              >
                <div className="absolute -inset-4 bg-linear-to-r from-cyan-500/10 to-emerald-500/10 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition-all duration-500" />
                <div className="relative bg-white/5 backdrop-blur-3xl rounded-3xl p-10 border border-white/15 hover:border-cyan-400/50 hover:bg-white/10 transition-all duration-700 h-full">
                  <div
                    className={`w-3 h-3 rounded-full mb-6 mx-auto ${
                      activeStep === i
                        ? "bg-linear-to-r from-cyan-400 to-emerald-400 scale-125 shadow-lg"
                        : "bg-white/40 group-hover:bg-white/60"
                    }`}
                  />
                  <div className="text-4xl font-black text-white mb-4">
                    {i + 1}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-6">{step}</h3>
                  {activeStep === i && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-cyan-400 text-sm font-medium mt-4"
                    >
                      Step {i + 1} Active
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Features */}
      <section
        ref={featuresRef}
        className="relative py-32 bg-linear-to-b from-slate-800 to-slate-900/50"
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6 bg-linear-to-r from-white to-gray-300 bg-clip-text">
              AI-Powered Magic
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Advanced neural networks analyze millions of data points to craft
              itineraries better than any human planner.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Brain,
                title: "Smart Personalization",
                desc: "Analyzes your preferences, past trips, and real-time data for perfect recommendations",
              },
              {
                icon: Zap,
                title: "Instant Planning",
                desc: "Complete itineraries with flights, hotels, and activities generated in 30 seconds",
              },
              {
                icon: Shield,
                title: "Price Guarantee",
                desc: "Always finds the best combination of price, comfort, and convenience",
              },
              {
                icon: Globe,
                title: "Global Coverage",
                desc: "1,200+ destinations with local insider knowledge and verified experiences",
              },
              {
                icon: Clock,
                title: "Dynamic Updates",
                desc: "Real-time adjustments for weather, events, and flight changes",
              },
              {
                icon: MessageCircle,
                title: "24/7 AI Assistant",
                desc: "Ask questions, make changes, get advice - anytime, anywhere",
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                className="ai-feature bg-white/5 backdrop-blur-3xl hover:bg-white/10 rounded-3xl p-10 border border-white/10 hover:border-cyan-400/50 transition-all duration-700 cursor-pointer relative overflow-hidden group h-full"
                whileHover={{ y: -20, scale: 1.02 }}
              >
                <div className="absolute inset-0 bg-linear-to-br from-cyan-500/10 to-emerald-500/10 scale-0 group-hover:scale-100 rounded-3xl transition-all duration-700" />
                <feature.icon className="w-20 h-20 text-cyan-400 mx-auto mb-8 group-hover:scale-110 group-hover:rotate-12 transition-all duration-700 relative z-10" />
                <h3 className="text-2xl font-bold text-white mb-6 relative z-10 group-hover:text-cyan-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed relative z-10">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample AI Plans Carousel */}
      <section
        ref={samplesRef}
        className="relative py-32 bg-linear-to-b from-purple-900/30 to-slate-900"
      >
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-black text-center text-white mb-20 bg-linear-to-r from-white to-gray-300 bg-clip-text"
          >
            See AI in Action
          </motion.h2>

          <div className="relative max-w-5xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.8 }}
                className="plan-card relative h-150 rounded-4xl overflow-hidden shadow-3xl group cursor-pointer"
              >
                <img
                  src={samplePlans[currentSlide].image}
                  alt={samplePlans[currentSlide].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

                <div className="absolute inset-0 flex flex-col justify-end p-12">
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <h3 className="text-5xl font-black text-white mb-4 drop-shadow-2xl leading-tight">
                      {samplePlans[currentSlide].title}
                    </h3>
                    <p className="text-2xl text-cyan-400 font-bold mb-8 drop-shadow-xl">
                      {samplePlans[currentSlide].subtitle}
                    </p>

                    <div className="flex flex-wrap gap-3 mb-12">
                      {samplePlans[currentSlide].days
                        .slice(0, 3)
                        .map((day, i) => (
                          <motion.div
                            key={i}
                            className="bg-white/20 backdrop-blur-xl px-6 py-3 rounded-2xl text-white font-semibold border border-white/30 hover:bg-white/30 transition-all duration-300"
                            whileHover={{ scale: 1.05, y: -2 }}
                          >
                            {day}
                          </motion.div>
                        ))}
                    </div>

                    <div className="flex items-center gap-4">
                      <motion.button
                        className="bg-linear-to-r from-emerald-600 to-cyan-600 text-white px-10 py-4 rounded-3xl font-bold text-xl shadow-3xl hover:shadow-4xl transition-all duration-400 flex items-center gap-3"
                        whileHover={{ scale: 1.05 }}
                      >
                        <Star className="w-5 h-5" />
                        Use This Plan
                      </motion.button>
                      <div className="text-white/80 text-lg font-semibold">
                        +{samplePlans[currentSlide].days.length - 3} more days
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Decorative AI badge */}
                <motion.div
                  className="absolute -top-4 -right-4 w-32 h-32 bg-linear-to-br from-cyan-500/30 to-emerald-500/30 rounded-3xl border-4 border-white/20 flex items-center justify-center shadow-2xl"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <Brain className="w-12 h-12 text-cyan-400 drop-shadow-lg" />
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Carousel Controls */}
            <button
              onClick={() =>
                setCurrentSlide(
                  (p) => (p - 1 + samplePlans.length) % samplePlans.length,
                )
              }
              className="absolute -left-20 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-xl hover:bg-white/40 text-white p-5 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-300"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <button
              onClick={() =>
                setCurrentSlide((p) => (p + 1) % samplePlans.length)
              }
              className="absolute -right-20 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-xl hover:bg-white/40 text-white p-5 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-300"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            {/* Indicators */}
            <div className="flex gap-3 justify-center mt-20">
              {samplePlans.map((_, i) => (
                <button
                  key={i}
                  className={`w-4 h-4 rounded-full transition-all duration-500 ${
                    i === currentSlide
                      ? "w-16 h-4 bg-linear-to-r from-cyan-400 to-emerald-500 shadow-lg"
                      : "bg-white/40 hover:bg-white/70"
                  }`}
                  onClick={() => setCurrentSlide(i)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Plan Generator */}
      <section className="relative py-32 bg-linear-to-t from-slate-900 to-purple-900/30">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.h2
            className="text-5xl md:text-6xl font-black text-center text-white mb-12 bg-linear-to-r from-white to-gray-300 bg-clip-text"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            Try AI Now
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="bg-white/10 backdrop-blur-3xl rounded-4xl p-12 border border-white/20 shadow-3xl hover:shadow-4xl transition-all duration-700"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Where do you want to go? (Paris, Tokyo, Bali...)"
                  className="w-full pl-14 pr-6 py-6 bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none transition-all duration-400 text-xl font-semibold"
                />
                <Map className="absolute left-5 top-1/2 -translate-y-1/2 w-7 h-7 text-gray-400" />
              </div>
              <div className="relative">
                <input
                  type="date"
                  className="w-full px-6 py-6 bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl text-white focus:border-cyan-400 focus:outline-none transition-all duration-400 text-xl font-semibold"
                />
                <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-7 h-7 text-gray-400" />
              </div>
              <div className="relative">
                <select className="w-full px-6 py-6 bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl text-white focus:border-cyan-400 focus:outline-none transition-all duration-400 text-xl font-semibold appearance-none">
                  <option>Budget per person</option>
                  <option>$500-1000</option>
                  <option>$1000-2500</option>
                  <option>$2500+</option>
                </select>
                <Users className="absolute right-5 top-1/2 -translate-y-1/2 w-7 h-7 text-gray-400" />
              </div>
            </div>

            <motion.button
              className="w-full bg-linear-to-r from-cyan-600 via-emerald-600 to-blue-600 text-white py-8 px-16 rounded-4xl font-black text-2xl shadow-4xl hover:shadow-5xl transition-all duration-500 flex items-center justify-center gap-4 backdrop-blur-xl"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Brain className="w-8 h-8 animate-pulse" />
              Generate My Perfect Plan
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
