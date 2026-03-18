"use client";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe,
  MapPin,
  Calendar,
  Search,
  Users,
  Award,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Star,
  Heart,
  Bookmark,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Hotel3DPreview } from "@/components/Hotel3DPreview";
import { hotels } from "@/data/hotels";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [activeTab, setActiveTab] = useState("hotels");
  const [searchActive, setSearchActive] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const featuresRef = useRef(null);

  useEffect(() => {
    // Master timeline for hero animations
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // Hero cards staggered animation
    gsap.fromTo(
      ".hero-card",
      { opacity: 0, y: 100, rotationX: -15 },
      {
        opacity: 1,
        y: 0,
        rotationX: 0,
        duration: 1,
        stagger: 0.15,
        ease: "back.out(1.7)",
      },
    );

    // Continuous floating animations for 3D hotels
    gsap.to(".hotel-3d", {
      y: -20,
      rotationY: 10,
      duration: 4,
      ease: "power2.inOut",
      repeat: -1,
      yoyo: true,
      stagger: {
        amount: 2,
        from: "random",
      },
    });

    // Parallax background elements
    gsap.to(".floating-orb", {
      y: -100,
      rotation: 360,
      scale: 1.2,
      duration: 20,
      ease: "none",
      repeat: -1,
    });

    // Stats counter animation
    ScrollTrigger.create({
      trigger: statsRef.current,
      start: "top 80%",
      onEnter: () => {
        gsap.to(".stat-number", {
          innerHTML: (_i: number, el: HTMLElement) =>
            "+=" +
            gsap.utils.interpolate(0, parseInt(el.dataset.target || "0"), 1),
          duration: 2.5,
          ease: "power2.out",
          snap: { value: 1 },
          stagger: 0.2,
          modifiers: {
            innerHTML: (value) => Math.floor(value) + (value % 1 ? "+" : ""),
          },
        });
      },
    });

    // Features section animations
    ScrollTrigger.create({
      trigger: featuresRef.current,
      start: "top 85%",
      onEnter: () => {
        gsap.fromTo(
          ".feature-card",
          { opacity: 0, x: -60, rotationY: -20 },
          {
            opacity: 1,
            x: 0,
            rotationY: 0,
            duration: 1,
            stagger: 0.2,
            ease: "back.out(1.7)",
          },
        );
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  // Featured destinations carousel auto-advance
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredDestinations.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const featuredDestinations = [
    {
      name: "Paris",
      img: "https://imgs.search.brave.com/dvoX4Ac2T6lz0J6_osclN5cOmnwpr9t-J7Noa-0Xnjk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/cGFyaXNpbnNpZGVy/c2d1aWRlLmNvbS9p/bWFnZS1maWxlcy9p/bGUtc3QtbG9pdXMt/cXVheXNpZGUtYnVp/bGRpbmdzLXBob3Rv/LWhvdGVsLWwtZGUt/bHV0ZWNlLTEwMDAt/MngxLmpwZw",
      rating: 4.9,
    },
    {
      name: "Tokyo",
      img: "https://imgs.search.brave.com/2Aklg8aX9MNfW5x4SEnqqFCov-ZU4M39Qp0Rn8r5nMo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzA2Lzg0LzIxLzg5/LzM2MF9GXzY4NDIx/ODk1M19QZHNOdXlN/elVhYnZPZ0ZJMUs4/UjNpWjF0Z0o0dXY3/aS5qcGc",
      rating: 4.8,
    },
    {
      name: "New York",
      img: "https://imgs.search.brave.com/ouEriURIPKhSNZFvj2r6Zh0_L9fOq92FUwlG1XwY5II/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4YWJheS5jb20v/cGhvdG8vMjAxNC8x/MS8yMS8xNy8yMy9u/ZXcteW9yay01NDA4/MDdfNjQwLmpwZw",
      rating: 4.7,
    },
    {
      name: "Bali",
      img: "https://imgs.search.brave.com/IeJAcsSonSHzdrFskuspHHQors98Ox0tWyq56WMniZw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzAyLzc4LzcwLzM0/LzM2MF9GXzI3ODcw/MzQ0Nl9hc3hyamtp/ZVJGRXkwRWhIWlJD/RERhWldoSFV3VUIy/di5qcGc",
      rating: 4.9,
    },
  ];

  return (
    <div className="overflow-hidden mt-10 pt-8">
      {/* Hero Section */}
      <section className="hero-section relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-slate-900 via-purple-900/50 to-slate-900">
        {/* Multi-layer Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-grid-pattern opacity-10" />

          {/* Multiple floating orbs */}
          <motion.div
            className="floating-orb absolute -top-32 -left-32 w-72 h-72 bg-linear-to-r from-cyan-500/15 to-blue-500/15 rounded-full blur-3xl"
            animate={{ scale: [1, 1.3, 1], rotate: [0, 90, 180] }}
            transition={{ duration: 25, repeat: Infinity }}
          />
          <motion.div
            className="floating-orb absolute -bottom-40 -right-40 w-96 h-96 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.1, 1], rotate: [0, -120, 0] }}
            transition={{ duration: 30, repeat: Infinity, delay: 5 }}
          />

          {/* 3D Hotel Previews */}
          <div className="absolute top-1/2 left-10 w-64 h-64 hotel-3d">
            <Hotel3DPreview hotel={hotels[0]} />
          </div>
          <div className="absolute top-1/4 right-20 w-72 h-72 hotel-3d">
            <Hotel3DPreview hotel={hotels[1]} />
          </div>
          <div className="absolute bottom-1/4 left-1/4 w-56 h-56 hotel-3d opacity-80">
            <Hotel3DPreview hotel={hotels[2]} />
          </div>
        </div>

        <div className="container mx-auto px-6 text-center relative z-10">
          {/* Main Headline with enhanced animation */}
          <motion.h1
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="text-6xl md:text-8xl lg:text-9xl font-black bg-linear-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent mb-12 leading-[0.9] tracking-[-0.02em]"
          >
            Travel{" "}
            <span className="bg-linear-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent drop-shadow-2xl">
              Premium
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mb-20 leading-relaxed"
          >
            Discover luxury destinations worldwide with our AI-powered travel
            platform. Unmatched service, exclusive deals, and perfect vacations.
          </motion.p>

          {/* Enhanced Stats */}
          <motion.div
            ref={statsRef}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 max-w-6xl mx-auto"
          >
            {[
              {
                num: "50K",
                target: 50000,
                label: "Premium Hotels",
                icon: Globe,
              },
              {
                num: "1.2M",
                target: 1200000,
                label: "Happy Travelers",
                icon: Users,
              },
              {
                num: "99.8",
                target: 99.8,
                label: "Satisfaction Rate",
                icon: Award,
              },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="hero-card group bg-white/5 backdrop-blur-3xl rounded-3xl p-10 border border-white/15 hover:border-white/30 transition-all duration-700 hover:bg-white/10 relative overflow-hidden"
                whileHover={{ y: -15, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                <div className="absolute inset-0 bg-linear-to-r from-blue-500/20 to-purple-500/20 scale-0 group-hover:scale-100 transition-all duration-500 rounded-3xl" />
                <stat.icon className="w-16 h-16 text-cyan-400 mx-auto mb-6 drop-shadow-lg relative z-10" />
                <div
                  className="text-4xl md:text-5xl font-black text-white mb-3 relative z-10 stat-number"
                  data-target={stat.target}
                >
                  {stat.num}
                </div>
                <div className="text-gray-300 font-semibold text-lg relative z-10">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Premium Search Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8, type: "spring" }}
            className="max-w-5xl mx-auto"
          >
            <div className="bg-white/10 backdrop-blur-3xl rounded-3xl p-2 border border-white/20 shadow-3xl hover:shadow-4xl transition-all duration-500 hover:border-white/40">
              <div className="flex gap-2 p-2">
                {["hotels", "flights", "packages", "cars"].map((tab) => (
                  <motion.button
                    key={tab}
                    className={`flex-1 py-5 px-6 rounded-2xl font-bold text-lg transition-all duration-400 relative overflow-hidden ${
                      activeTab === tab
                        ? "bg-linear-to-r from-cyan-500 via-blue-500 to-purple-600 text-white shadow-2xl scale-105"
                        : "text-gray-300 hover:text-white hover:bg-white/10 hover:scale-[1.02]"
                    }`}
                    onClick={() => setActiveTab(tab)}
                    whileTap={{ scale: 0.97 }}
                  >
                    {tab === "hotels" && "🏨"} {tab === "flights" && "✈️"}
                    {tab === "packages" && "🎒"} {tab === "cars" && "🚗"}
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </motion.button>
                ))}
              </div>

              <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 mt-6 shadow-2xl border border-white/50">
                <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-6">
                  <div className="flex-1 relative">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-500" />
                    <input
                      type="text"
                      placeholder={`Where to for ${activeTab}?`}
                      className="w-full pl-16 pr-6 py-5 bg-transparent border-none outline-none text-2xl font-bold text-gray-900 placeholder-gray-500 tracking-wide"
                    />
                    <motion.div
                      className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 text-sm text-gray-500"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <Globe className="w-4 h-4" />
                      Anywhere
                      <ChevronDown className="w-4 h-4" />
                    </motion.div>
                  </div>
                  <motion.button
                    className="bg-linear-to-r from-cyan-600 via-blue-600 to-purple-700 text-white px-16 py-6 rounded-3xl font-bold text-xl shadow-3xl hover:shadow-4xl transition-all duration-400 flex items-center gap-3 whitespace-nowrap lg:flex-none"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Search className="w-6 h-6" />
                    Find Deals
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Destinations Carousel */}
      <section className="relative py-32 bg-linear-to-b from-slate-900/80 to-slate-900/20 overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-black text-center text-white mb-24 bg-linear-to-r from-white to-gray-300 bg-clip-text"
          >
            Featured Destinations
          </motion.h2>

          <div className="relative max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="relative h-125 rounded-4xl overflow-hidden shadow-3xl"
              >
                <img
                  src={featuredDestinations[currentSlide].img}
                  alt={featuredDestinations[currentSlide].name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-12 left-12 right-12">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-white"
                  >
                    <h3 className="text-5xl font-black mb-4 drop-shadow-2xl">
                      {featuredDestinations[currentSlide].name}
                    </h3>
                    <div className="flex items-center gap-2 text-2xl mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-8 h-8 ${
                            i <
                            Math.floor(
                              featuredDestinations[currentSlide].rating,
                            )
                              ? "text-yellow-400 fill-yellow-400"
                              : "text-gray-500"
                          }`}
                        />
                      ))}
                      <span className="font-bold ml-2">
                        ({featuredDestinations[currentSlide].rating})
                      </span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      className="bg-linear-to-r from-cyan-500 to-blue-600 text-white px-10 py-4 rounded-3xl font-bold text-xl shadow-2xl hover:shadow-3xl transition-all duration-300"
                    >
                      Explore Now
                    </motion.button>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Carousel Controls */}
            <button
              onClick={() =>
                setCurrentSlide(
                  (prev) =>
                    (prev - 1 + featuredDestinations.length) %
                    featuredDestinations.length,
                )
              }
              className="absolute -left-16 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-xl hover:bg-white/30 text-white p-4 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <button
              onClick={() =>
                setCurrentSlide(
                  (prev) => (prev + 1) % featuredDestinations.length,
                )
              }
              className="absolute -right-16 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-xl hover:bg-white/30 text-white p-4 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            {/* Indicators */}
            <div className="flex gap-2 justify-center mt-12">
              {featuredDestinations.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    i === currentSlide
                      ? "w-10 bg-linear-to-r from-cyan-400 to-blue-500 shadow-lg"
                      : "bg-white/40 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Premium Features Section */}
      <section
        ref={featuresRef}
        className="relative py-32 bg-linear-to-b from-slate-800 to-slate-900/50"
      >
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6 bg-linear-to-r from-white to-gray-300 bg-clip-text">
              Why Choose Premium?
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Experience travel like never before with our cutting-edge features
              and unmatched service.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {[
              {
                icon: Award,
                title: "VIP Support",
                desc: "24/7 premium concierge service with dedicated travel experts",
              },
              {
                icon: Heart,
                title: "Exclusive Deals",
                desc: "Access to secret rates and members-only luxury offers",
              },
              {
                icon: Star,
                title: "Perfect Matches",
                desc: "AI-powered recommendations tailored to your exact preferences",
              },
              {
                icon: Bookmark,
                title: "Lifetime Access",
                desc: "Unlimited premium features for life, no subscription needed",
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                className="feature-card group bg-white/5 backdrop-blur-3xl hover:bg-white/10 rounded-3xl p-10 border border-white/10 hover:border-white/30 transition-all duration-700 cursor-pointer relative overflow-hidden h-full"
                whileHover={{ y: -20, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <div className="absolute inset-0 bg-linear-to-br from-cyan-500/10 to-blue-500/10 scale-0 group-hover:scale-100 rounded-3xl transition-all duration-700" />
                <feature.icon className="w-20 h-20 text-cyan-400 mx-auto mb-8 group-hover:scale-110 transition-transform duration-500 relative z-10" />
                <h3 className="text-2xl font-bold text-white mb-6 relative z-10 group-hover:text-cyan-400 transition-colors duration-500">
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
    </div>
  );
}

// "use client";
// import React, { useRef, useMemo } from "react";
// import { Canvas, useFrame } from "@react-three/fiber";
// import { Float, PerspectiveCamera, Environment, Text } from "@react-three/drei";
// import * as THREE from "three";
// import { PlaneTakeoff, Hotel, MapPin } from "lucide-react";

// // --- 3D COMPONENTS ---

// const FlyingPlanes = () => {
//   const group = useRef<THREE.Group>(null!);

//   useFrame((state) => {
//     group.current.children.forEach((plane, i) => {
//       plane.position.z += 0.1 + i * 0.02;
//       plane.position.y = Math.sin(state.clock.elapsedTime + i) * 0.5;
//       if (plane.position.z > 10) plane.position.z = -15;
//     });
//   });

//   return (
//     <group ref={group}>
//       {[...Array(5)].map((_, i) => (
//         <mesh key={i} position={[i * 3 - 6, 2, -i * 5]}>
//           <coneGeometry args={[0.2, 1, 8]} />
//           <meshStandardMaterial color="#3b82f6" emissive="#1e40af" />
//         </mesh>
//       ))}
//     </group>
//   );
// };

// const CityGrid = () => {
//   const buildings = useMemo(() => {
//     return [...Array(40)].map((_, i) => ({
//       position: [(i % 8) * 4 - 14, -2, Math.floor(i / 8) * -4],
//       height: Math.random() * 5 + 2,
//     }));
//   }, []);

//   return (
//     <group position={[0, -2, -10]}>
//       {buildings.map((b, i) => (
//         <mesh key={i} position={b.position as any}>
//           <boxGeometry args={[1.5, b.height, 1.5]} />
//           <meshStandardMaterial
//             color="#1e293b"
//             metalness={0.8}
//             roughness={0.2}
//           />
//         </mesh>
//       ))}
//     </group>
//   );
// };

// // --- UI COMPONENTS ---

// const TravelCard = ({ name, price, icon: Icon }: any) => (
//   <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl w-80 transform transition-transform hover:scale-105">
//     <div className="flex justify-between items-start mb-4">
//       <Icon className="text-blue-400 w-8 h-8" />
//       <span className="text-2xl font-bold text-white">${price}</span>
//     </div>
//     <h3 className="text-xl font-semibold text-white mb-4">{name}</h3>
//     <button className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-medium transition-colors">
//       Book Now
//     </button>
//   </div>
// );

// // --- MAIN PAGE ---

// export default function TravelPage() {
//   return (
//     <main className="relative min-h-screen bg-slate-950 overflow-hidden">
//       {/* Three.js Background Canvas */}
//       <div className="fixed inset-0 z-0">
//         <Canvas shadows>
//           <PerspectiveCamera makeDefault position={[0, 0, 10]} />
//           <ambientLight intensity={0.5} />
//           <pointLight position={[10, 10, 10]} intensity={1} />

//           <FlyingPlanes />
//           <CityGrid />

//           <Environment preset="city" />
//         </Canvas>
//       </div>

//       {/* Hero Content Layer */}
//       <section className="relative z-10 flex flex-col items-center pt-20 pb-32 px-4">
//         <h1 className="text-6xl font-black text-white mb-12 text-center tracking-tighter">
//           FLY BEYOND <br />{" "}
//           <span className="text-blue-500 underline">LIMITS</span>
//         </h1>

//         <div className="flex flex-wrap justify-center gap-8 max-w-7xl">
//           <TravelCard name="Tokyo Express" price="850" icon={PlaneTakeoff} />
//           <TravelCard name="Paris Nights" price="1,200" icon={PlaneTakeoff} />
//           <TravelCard name="Dubai Luxury" price="2,100" icon={PlaneTakeoff} />
//         </div>
//       </section>

//       {/* Hotel Content Layer */}
//       <section className="relative z-10 bg-slate-900/50 backdrop-blur-sm py-24 px-4 border-t border-white/10">
//         <div className="max-w-7xl mx-auto">
//           <h2 className="text-4xl font-bold text-white mb-12 flex items-center gap-4">
//             <Hotel className="text-blue-400" /> Premium Stays
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             <TravelCard name="The Grand Plaza" price="450/nt" icon={MapPin} />
//             <TravelCard name="Skyline Suites" price="620/nt" icon={MapPin} />
//             <TravelCard name="Urban Oasis" price="310/nt" icon={MapPin} />
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }
