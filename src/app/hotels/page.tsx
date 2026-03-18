// "use client";
// import { Hotel3DPreview } from "@/components/Hotel3DPreview";
// import { AIItineraryPlanner } from "@/components/AIItineraryPlanner";
// import { HotelMap } from "@/components/HotelMap";
// import { StripeBooking } from "@/components/StripeBooking";
// import { PremiumScrollEffects } from "@/components/PremiumScrollEffects";
// import { motion } from "framer-motion";

// const sampleHotels = [
//   {
//     name: "Luxury Paris Suite",
//     modelUrl: "/models/hotel1.glb",
//     lat: 48.8566,
//     lng: 2.3522,
//   },
//   {
//     name: "Grand Hotel Roma",
//     modelUrl: "/models/hotel2.glb",
//     lat: 41.9028,
//     lng: 12.4964,
//   },
// ];

// export default function HotelsPage() {
//   return (
//     <PremiumScrollEffects>
//       <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900">
//         {/* 3D Hotel Previews */}
//         <section className="scroll-card py-24 container mx-auto px-6">
//           <motion.h1
//             initial={{ opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="text-6xl font-black text-white text-center mb-20"
//           >
//             🏨 3D Hotel Previews
//           </motion.h1>
//           <div className="grid md:grid-cols-2 gap-12">
//             {sampleHotels.map((hotel, i) => (
//               <Hotel3DPreview key={i} hotel={hotel} />
//             ))}
//           </div>
//         </section>

//         {/* AI Planner */}
//         <section className="scroll-card py-24 container mx-auto px-6">
//           <AIItineraryPlanner />
//         </section>

//         {/* Map */}
//         <section className="scroll-card py-24 container mx-auto px-6">
//           <HotelMap hotels={sampleHotels} />
//         </section>

//         {/* Booking */}
//         <section className="py-24 container mx-auto px-6">
//           <StripeBooking
//             booking={{ hotel: "Luxury Paris Suite", nights: 3, total: 1299 }}
//           />
//         </section>
//       </div>
//     </PremiumScrollEffects>
//   );
// }

"use client";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bed,
  MapPin,
  Star,
  Heart,
  ChevronLeft,
  ChevronRight,
  Wifi,
  WavesLadder,
  Clock,
  Shield,
  Award,
  Crown,
  Zap,
  Bookmark,
  Hotel,
  Dumbbell,
} from "lucide-react";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HotelPage() {
  const [selectedRoom, setSelectedRoom] = useState(0);
  const [currentGallery, setCurrentGallery] = useState(0);
  const [showAmenities, setShowAmenities] = useState(false);
  const heroRef = useRef(null);
  const roomsRef = useRef(null);
  const reviewsRef = useRef(null);

  // Hotel Data
  const hotel = {
    name: "The Azure Palace",
    location: "Dubai Marina, UAE",
    rating: 4.9,
    reviews: 2347,
    price: 289,
    originalPrice: 459,
    stars: 5,
    awards: ["World Luxury Hotel Awards 2025", "Best Marina View Hotel"],
  };

  const rooms = [
    {
      name: "Marina View Suite",
      price: 289,
      size: "1200 sq ft",
      beds: "1 King + 1 Sofa",
      guests: 3,
      features: [
        "Infinity WavesLadder Access",
        "Private Balcony",
        "Ocean View",
      ],
      images: [
        "https://imgs.search.brave.com/Z38pOFfoaxPgtyAMLYBw7AjELFtdyFwqYuRmpCLOhb0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/b2NlYW5wYXJrcmVz/b3J0LmNvbS93cC1j/b250ZW50L3VwbG9h/ZHMvc2l0ZXMvOC8y/MDE3LzA1L09jZWFu/LVBhcmstUmVzb3J0/X09FX0RvdWJsZS1C/ZWRyb29tMi5qcGc",
        "https://imgs.search.brave.com/NjTB4wKAp4SOrHHa5tOFcM2vl0LDM8OTGMewjNTPT-E/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMudHJ2bC1tZWRp/YS5jb20vbG9kZ2lu/Zy8xMjUwMDAwMDAv/MTI0MzYwMDAwLzEy/NDM1NDcwMC8xMjQz/NTQ2NjgvYzFkOGRj/NzYuanBnP2ltcG9s/aWN5PXJlc2l6ZWNy/b3Amcnc9Mjk3JnJh/PWZpdA",
        "https://imgs.search.brave.com/2c9xR-UbQniqCrHDx6fTdTXxhhUnjbU_kApSKXkCl9w/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/YXp1cmVjb2xsZWN0/aW9uLmNvbS9tZWRp/YS9jYXRhbG9nL3By/b2R1Y3QvY2FjaGUv/ZGQ0ODUwYWQ0MjMx/YjYzMDZiY2VhZGYz/OGEwYmJlZWQvYi9l/L2JlbG1vbmRyZWlk/c3BhbGFjZTMuanBn",
      ],
    },
    {
      name: "Presidential Suite",
      price: 689,
      size: "2200 sq ft",
      beds: "2 Kings + Sofa",
      guests: 5,
      features: ["Private WavesLadder", "Butler Service", "Piano Lounge"],
      images: [
        "https://imgs.search.brave.com/TlkRL02u9rTlGQt_QpRTfVYdP6nPkoYWwZsRCU9Syvs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/ZHViYWljaHJvbmlj/bGUuY29tL3dwLWNv/bnRlbnQvZ2FsbGVy/eS9wcmVzaWRlbnRp/YWwtc3VpdGUtNDgv/UHJlc2lkZW50aWFs/LVN1aXRlLTQ4LUxp/dmluZy1BcmVhLTIu/anBn",
        "https://imgs.search.brave.com/ZIuAGOxLAF-gNnQUU1dmkJN8IFikjNCCaQu4GogTnrQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5jbm4uY29tL2Fw/aS92MS9pbWFnZXMv/c3RlbGxhci9wcm9k/LzE2MDkwMjE0NTY0/MS1wcmVzaWRlbnRp/YWwtc3VpdGUtbWFu/ZGFyaW4tb3JpZW50/YWwtYmVkcm9vbS5q/cGc_cT13XzQ5NjEs/aF8zMzA3LHhfMCx5/XzAsY19maWxsL2hf/NDQ3",
        "https://imgs.search.brave.com/06udolZse089i9qRl-LZflgeS9WGCM9gjyPqHde5v5E/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvOTQ5/MzE2NDMvcGhvdG8v/aHVuZ2FyeS10aGUt/cml2ZXItZGFudWJl/LXZpZXdlZC1mcm9t/LXRoZS1wcmVzaWRl/bnRpYWwtc3VpdGUt/YXQtdGhlLWludGVy/Y29udGluZW50YWwt/aG90ZWwtaW4uanBn/P3M9NjEyeDYxMiZ3/PTAmaz0yMCZjPWdK/dVd2WU9YMldyeU5O/cTNPVWY3RllpX2NL/MURFeXpuU044cjNv/Y1diU0U9",
      ],
    },
    {
      name: "Deluxe Oceanfront",
      price: 189,
      size: "850 sq ft",
      beds: "1 King",
      guests: 2,
      features: ["Marina View", "Nespresso", "Robe & Slippers"],
      images: [
        "https://imgs.search.brave.com/cA_8TOnLwbxUHOWT7uIwfgTLtvjvKzv1WhyjYAnSIzo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5ndWVzdGRlc2su/Y29tL1NpdGVzL2R1/bmVzdmlsbGFnZV9j/b20vaW1hZ2VzL1Jl/c3ZTeXN0ZW1pbWFn/ZXMvbGFyZ2VpbWFn/ZXMvb2NlYW5mcm9u/dDRicmRlbHV4ZTEy/XzI4MDE3NzEuanBn",
        "https://imgs.search.brave.com/lWyTZwR1IYiFM947cpkX-xa6zUNOCQNi_5_YgaXvkZE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aGVi/dWNjYW5lZXIuY29t/L3dwLWNvbnRlbnQv/dXBsb2Fkcy8yMDI0/LzEyL3JoLWRlbHV4/ZS1vY2VhbmZyb250/LWtpbmdfd2lkZS0x/NjAweDkwMC5qcGc",
        "https://imgs.search.brave.com/LQ72dbgHYLkrOgsSUtsBCZlNeTZSiYK6mgzQJogz8Gw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS1jZG4udHJpcGFk/dmlzb3IuY29tL21l/ZGlhL3Bob3RvLW8v/MDkvMmMvMDUvZWQv/b2NlYW5mcm9udC1k/ZWx1eGUta2luZy5q/cGc",
      ],
    },
  ];

  const amenities = [
    { icon: WavesLadder, name: "Infinity WavesLadder", category: "facilities" },
    { icon: Wifi, name: "Ultra-Fast WiFi", category: "tech" },
    { icon: Dumbbell, name: "24/7 Fitness", category: "wellness" },
    { icon: Hotel, name: "5 Michelin Stars", category: "dining" },
    { icon: Shield, name: "24/7 Security", category: "safety" },
    { icon: Clock, name: "24hr Room Service", category: "service" },
  ];

  const galleryImages = [
    "https://imgs.search.brave.com/C8Vmj-LApIaE1llo2Mt1tQP7Wnk0j6cXNfsLSCEXtUQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5ndWVzdGRlc2su/Y29tL1NpdGVzL2R1/bmVzdmlsbGFnZV9j/b20vaW1hZ2VzL1Jl/c3ZTeXN0ZW1pbWFn/ZXMvbGFyZ2VpbWFn/ZXMvb2NlYW5mcm9u/dDRicmRlbHV4ZTEz/XzI4Njc4MTEuanBn",
    "https://imgs.search.brave.com/wF7PMM0zW1x7J5qa_OTi1_iRtDtt8kq-QLVzddoKAeY/rs:fit:0:180:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS1jZG4udHJpcGFk/dmlzb3IuY29tL21l/ZGlhL3Bob3RvLW8v/MGIvMWYvMWEvZDYv/dGhlLXZpZXctZnJv/bS1vdXItZGVsdXhl/LmpwZw",
    "https://imgs.search.brave.com/sukA6-_ZCRsoU9R_8caSLmOYJ-9flKe0eJJ0McDp6Ac/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sZXNh/bmRzaG90ZWwuY29t/L3dwLWNvbnRlbnQv/dXBsb2Fkcy8yMDIy/LzA2L0xlLVNhbmRz/LU9jZWFuLURlbHV4/ZS1WaWV3LTEwMjR4/NjgzLmpwZw",
    "https://imgs.search.brave.com/aeRfI8boETFFp51yAmeUdFtQIWossxnvevNeauCcQxc/rs:fit:0:180:1:0/g:ce/aHR0cHM6Ly93d3cu/ZmFpcm1vbnQta2Vh/LWxhbmkuY29tL2Nv/bnRlbnQvdXBsb2Fk/cy8yMDIyLzAzL0tF/QS1EZWx1eGVPY2Vh/blZpZXctMS0xOTIw/eDQ2Mi5qcGc",
  ];

  useEffect(() => {
    // Hero animations
    gsap.fromTo(
      ".hotel-hero-element",
      { opacity: 0, y: 80, rotationX: -15 },
      {
        opacity: 1,
        y: 0,
        rotationX: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "back.out(1.7)",
        scrollTrigger: { trigger: heroRef.current, start: "top 80%" },
      },
    );

    // Rooms section
    ScrollTrigger.create({
      trigger: roomsRef.current,
      start: "top 85%",
      onEnter: () => {
        gsap.fromTo(
          ".room-card",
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

    // Reviews section
    ScrollTrigger.create({
      trigger: reviewsRef.current,
      start: "top 85%",
      onEnter: () => {
        gsap.fromTo(
          ".review-card",
          { opacity: 0, y: 60, rotationY: 20 },
          {
            opacity: 1,
            y: 0,
            rotationY: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "back.out(1.7)",
          },
        );
      },
    });

    // Floating animations
    gsap.to(".floating-amenity", {
      y: -20,
      rotation: 360,
      duration: 20,
      ease: "none",
      repeat: -1,
      stagger: 0.5,
    });

    return () => ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900/30 to-slate-900 overflow-hidden">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(120,119,198,.2),rgba(255,255,255,.1))] opacity-75" />
          <div className="absolute inset-0 bg-grid-pattern opacity-10" />
          <div className="absolute top-1/4 left-10 w-80 h-80 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-20 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="container mx-auto px-6 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
            {/* Hotel Info */}
            <motion.div
              className="hotel-hero-element text-left lg:pl-12"
              initial={{ opacity: 0, x: -100 }}
            >
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-black px-4 py-2 rounded-full mb-8 font-bold backdrop-blur-sm">
                <Star className="w-4 h-4 fill-current" />
                <span>4.9 (2,347 reviews)</span>
                <Crown className="w-4 h-4 ml-2" />
              </div>

              <h1 className="text-6xl md:text-8xl font-black bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent mb-8 leading-[0.9] tracking-[-0.03em]">
                {hotel.name}
              </h1>

              <div className="flex items-center gap-6 mb-12">
                <div className="flex items-center gap-2">
                  <MapPin className="w-6 h-6 text-amber-400" />
                  <span className="text-2xl font-bold text-white">
                    {hotel.location}
                  </span>
                </div>
                <div className="w-px h-8 bg-white/30" />
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-8 h-8 ${i < hotel.stars ? "text-amber-400 fill-amber-400" : "text-gray-600"}`}
                    />
                  ))}
                </div>
              </div>

              {/* Pricing */}
              <div className="mb-12">
                <div className="flex items-baseline gap-6 mb-6">
                  <div className="text-7xl font-black bg-gradient-to-r from-emerald-400 via-green-400 to-emerald-500 bg-clip-text text-transparent">
                    ${hotel.price}
                  </div>
                  <div className="text-4xl font-bold text-gray-500 line-through">
                    ${hotel.originalPrice}
                  </div>
                  <div className="ml-auto">
                    <div className="inline-flex items-center bg-emerald-500/20 text-emerald-400 px-6 py-3 rounded-full font-bold text-xl">
                      Per Night
                    </div>
                  </div>
                </div>
              </div>

              <motion.div
                className="flex gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <motion.button
                  className="flex-1 bg-gradient-to-r from-emerald-600 to-cyan-600 text-white py-6 px-12 rounded-4xl font-black text-2xl shadow-3xl hover:shadow-4xl transition-all duration-500 flex items-center gap-4 justify-center backdrop-blur-xl"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Zap className="w-8 h-8" />
                  Book Now
                </motion.button>
                <motion.button
                  className="px-12 py-6 bg-white/10 backdrop-blur-xl text-white rounded-4xl font-bold text-xl border border-white/20 hover:border-white/40 hover:bg-white/20 transition-all duration-500 flex items-center gap-3"
                  whileHover={{ scale: 1.02 }}
                >
                  <Heart className="w-6 h-6" />
                  Save
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Hero Gallery */}
            <motion.div
              className="hotel-hero-element relative h-[600px] rounded-4xl overflow-hidden shadow-3xl"
              initial={{ opacity: 0, scale: 0.9 }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentGallery}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={galleryImages[currentGallery]}
                    alt={`${hotel.name} Gallery`}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Gallery Controls */}
              <div className="absolute bottom-8 left-8 right-8 flex gap-3">
                {galleryImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentGallery(i)}
                    className={`w-3 h-3 rounded-full transition-all duration-500 flex-1 ${
                      i === currentGallery
                        ? "bg-gradient-to-r from-emerald-400 to-cyan-500 shadow-lg scale-125"
                        : "bg-white/40 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>

              <button className="absolute -left-12 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-xl hover:bg-white/40 p-4 rounded-3xl shadow-2xl transition-all">
                <ChevronLeft className="w-8 h-8 text-white" />
              </button>
              <button className="absolute -right-12 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-xl hover:bg-white/40 p-4 rounded-3xl shadow-2xl transition-all">
                <ChevronRight className="w-8 h-8 text-white" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Amenities */}
      <section className="relative py-24 bg-gradient-to-b from-slate-900/50 to-indigo-900/20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
            {amenities.slice(0, 6).map((amenity, i) => (
              <motion.div
                key={amenity.name}
                className="floating-amenity group text-center p-6 cursor-pointer"
                whileHover={{ y: -10, scale: 1.05 }}
              >
                <div className="w-16 h-16 bg-white/10 backdrop-blur-xl rounded-3xl flex items-center justify-center mx-auto mb-4 group-hover:bg-white/20 transition-all duration-500">
                  <amenity.icon className="w-8 h-8 text-cyan-400 group-hover:scale-110 transition-transform" />
                </div>
                <div className="font-bold text-white text-sm">
                  {amenity.name}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
          >
            <motion.button
              onClick={() => setShowAmenities(!showAmenities)}
              className="bg-gradient-to-r from-cyan-600 to-emerald-600 text-white px-12 py-6 rounded-3xl font-bold text-xl shadow-3xl hover:shadow-4xl transition-all duration-500 flex items-center gap-3 mx-auto"
              whileHover={{ scale: 1.05 }}
            >
              {showAmenities ? "Hide" : "Show"} All Amenities
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Room Selection */}
      <section
        ref={roomsRef}
        className="relative py-32 bg-gradient-to-b from-slate-800 to-slate-900"
      >
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-24"
          >
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Perfect Room For You
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Choose from our luxurious accommodations, each designed for
              ultimate comfort and style.
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto">
            {/* Room Tabs */}
            <div className="flex flex-wrap gap-4 justify-center mb-16 bg-white/5 backdrop-blur-2xl rounded-3xl p-4 border border-white/20">
              {rooms.map((room, i) => (
                <motion.button
                  key={room.name}
                  onClick={() => setSelectedRoom(i)}
                  className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-400 flex items-center gap-3 ${
                    selectedRoom === i
                      ? "bg-gradient-to-r from-emerald-500 to-cyan-600 text-white shadow-2xl scale-105"
                      : "text-gray-300 hover:text-white hover:bg-white/10"
                  }`}
                  whileTap={{ scale: 0.98 }}
                >
                  <Bed className="w-5 h-5" />
                  {room.name}
                </motion.button>
              ))}
            </div>

            {/* Selected Room Details */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="bg-white/5 backdrop-blur-3xl rounded-4xl p-10 border border-white/15 hover:border-emerald-400/50 transition-all duration-700 mb-8">
                  <div className="flex items-baseline gap-4 mb-8">
                    <div className="text-6xl font-black bg-gradient-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                      ${rooms[selectedRoom].price}
                    </div>
                    <span className="text-3xl font-bold text-white">
                      /night
                    </span>
                  </div>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-4 text-2xl font-bold text-white">
                      <span>{rooms[selectedRoom].size}</span>
                      <div className="w-px h-8 bg-white/30" />
                      <span>{rooms[selectedRoom].beds}</span>
                      <div className="w-px h-8 bg-white/30" />
                      <span>{rooms[selectedRoom].guests} guests</span>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {rooms[selectedRoom].features.map((feature, i) => (
                        <div
                          key={i}
                          className="bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-2xl text-sm font-bold border border-emerald-400/30"
                        >
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  <motion.button
                    className="w-full bg-linear-to-r from-emerald-600 to-cyan-600 text-white py-5 px-8 rounded-3xl font-black text-xl shadow-3xl hover:shadow-4xl transition-all duration-500"
                    whileHover={{ scale: 1.02 }}
                  >
                    Select This Room
                  </motion.button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                className="relative h-96 lg:h-125 rounded-4xl overflow-hidden shadow-3xl"
              >
                <Image
                  src={rooms[selectedRoom].images[0]}
                  alt={rooms[selectedRoom].name}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Guest Reviews */}
      <section
        ref={reviewsRef}
        className="relative py-32 bg-gradient-to-t from-slate-900 to-indigo-900/30"
      >
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-black text-center text-white mb-24 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
          >
            What Guests Say
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "Sarah K.",
                text: "Unbelievable! The marina views from our suite were breathtaking. Service was impeccable.",
                rating: 5,
              },
              {
                name: "Michael R.",
                text: "Best hotel experience of my life. The attention to detail is beyond 5 stars.",
                rating: 5,
              },
              {
                name: "Priya S.",
                text: "Perfect for our anniversary. Private dinner on the terrace was magical.",
                rating: 5,
              },
            ].map((review, i) => (
              <motion.div
                key={i}
                className="review-card bg-white/5 backdrop-blur-3xl hover:bg-white/10 rounded-4xl p-10 border border-white/15 hover:border-emerald-400/50 transition-all duration-700 cursor-pointer h-full"
                whileHover={{ y: -20, scale: 1.02 }}
              >
                <div className="flex items-center gap-2 mb-6">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className={`w-6 h-6 ${j < review.rating ? "text-amber-400 fill-amber-400" : "text-gray-600"}`}
                    />
                  ))}
                </div>
                <p className="text-gray-300 leading-relaxed mb-8 flex-1">
                  "{review.text}"
                </p>
                <div className="text-white font-bold text-xl">
                  - {review.name}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
