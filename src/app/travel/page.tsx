"use client";
import React, { useState, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Plane,
  Hotel,
  MapPin,
  Calendar,
  Users,
  ChevronRight,
  Star,
} from "lucide-react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Stars } from "@react-three/drei";
import * as random from "maath/random";
import { Points as ThreePoints, Vector3 } from "three";

function ShootingStars() {
  const ref = useRef<ThreePoints | null>(null);
  const PARTICLE_COUNT = 5000;

  // Generate random positions (x, y, z) for 5000 particles
  const sphere = useMemo(
    () =>
      random.inSphere(new Float32Array(PARTICLE_COUNT * 3), {
        radius: 1.5,
      }) as Float32Array,
    [],
  );

  useFrame((state, delta) => {
    if (!ref.current) return;

    const { mouse } = state;

    // Mouse-based parallax rotation (smooth lerp)
    ref.current.rotation.x += (mouse.y * 0.3 - ref.current.rotation.x) * 0.05;
    ref.current.rotation.y += (mouse.x * 0.5 - ref.current.rotation.y) * 0.05;

    // Subtle automatic rotation
    ref.current.rotation.x -= delta / 20;
    ref.current.rotation.y -= delta / 25;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#60a5fa"
          size={0.005}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

const Scene = () => {
  return (
    <div className="fixed inset-0 -z-10 bg-[#020617]">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Stars
          radius={100}
          depth={50}
          count={5000}
          factor={4}
          saturation={0}
          fade
          speed={1}
        />
        <ShootingStars />
      </Canvas>

      {/* Gradient overlay */}
      <div className="pointer-events-none absolute inset-0 bg-radial-at-t from-blue-500/10 via-transparent to-black/60" />
    </div>
  );
};

// ------------------- Interactive Shooting Stars -------------------
function InteractiveStars() {
  const ref = useRef<ThreePoints | null>(null);
  const PARTICLE_COUNT = 5000;

  // Multi-layer positions for parallax depth
  const layerFactors = useMemo(() => [0.5, 1, 1.5], []);

  const layers = useMemo(
    () =>
      layerFactors.map(
        (factor) =>
          random.inSphere(new Float32Array(PARTICLE_COUNT * 3), {
            radius: 1.5 * factor,
          }) as Float32Array,
      ),
    [],
  );

  const velocities = useMemo(
    () =>
      new Array(PARTICLE_COUNT)
        .fill(0)
        .map(
          () =>
            new Vector3(
              (Math.random() - 0.5) * 0.002,
              (Math.random() - 0.5) * 0.002,
              (Math.random() - 0.5) * 0.002,
            ),
        ),
    [],
  );

  useFrame((state, delta) => {
    const mouse = new Vector3(state.mouse.x, state.mouse.y, 0);

    layers.forEach((positions, layerIdx) => {
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const idx = i * 3;

        // Current particle position
        const px = positions[idx];
        const py = positions[idx + 1];
        const pz = positions[idx + 2];

        // Velocity vector
        const vel = velocities[i];

        // Mouse repulsion
        const dx = px - mouse.x;
        const dy = py - mouse.y;
        const distSq = dx * dx + dy * dy + 0.01;
        const force = 0.0005 / distSq;

        vel.x += dx * force;
        vel.y += dy * force;

        // Move particle by velocity
        positions[idx] += vel.x * delta * 60;
        positions[idx + 1] += vel.y * delta * 60;
        positions[idx + 2] += vel.z * delta * 60;

        // Shooting streak effect: small random bursts
        if (Math.random() < 0.002) {
          vel.x += (Math.random() - 0.5) * 0.01;
          vel.y += (Math.random() - 0.5) * 0.01;
          vel.z += (Math.random() - 0.5) * 0.01;
        }

        // Boundary wrap
        if (positions[idx] > 2) positions[idx] = -2;
        if (positions[idx] < -2) positions[idx] = 2;
        if (positions[idx + 1] > 2) positions[idx + 1] = -2;
        if (positions[idx + 1] < -2) positions[idx + 1] = 2;
        if (positions[idx + 2] > 2) positions[idx + 2] = -2;
        if (positions[idx + 2] < -2) positions[idx + 2] = 2;
      }
    });

    // Update points geometry
    if (ref.current) {
      layers.forEach((positions) => {
        (ref.current!.geometry.attributes.position.array as Float32Array).set(
          positions,
        );
        ref.current!.geometry.attributes.position.needsUpdate = true;
      });
    }
  });

  return (
    <Points ref={ref} positions={layers[0]} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#60a5fa"
        size={0.005}
        sizeAttenuation
        depthWrite={false}
      />
    </Points>
  );
}

const InteractiveBackground = () => {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Stars
          radius={100}
          depth={50}
          count={5000}
          factor={4}
          saturation={0}
          fade
          speed={1}
        />
        <InteractiveStars />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-radial-at-t from-blue-500/10 via-transparent to-black/60" />
    </div>
  );
};

// Wrap your UI with this background
// export const Scene = () => {
//   return (
//     <div className="fixed inset-0 -z-10 bg-[#020617]">
//       <Canvas camera={{ position: [0, 0, 1] }}>
//         <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
//         <ShootingStars />
//       </Canvas>
//     </div>
//   );
// };

// --- SUB-COMPONENT: Glass Search Bar ---
const BookingSearch = () => (
  <motion.div
    initial={{ y: 20, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    className="w-full max-w-5xl bg-white/10 backdrop-blur-xl border border-white/20 p-2 rounded-2xl shadow-2xl flex flex-wrap lg:flex-nowrap items-center gap-2"
  >
    <div className="flex-1 flex items-center gap-3 px-4 py-3 border-r border-white/10">
      <MapPin className="text-blue-400" size={20} />
      <input
        type="text"
        placeholder="Where to?"
        className="bg-transparent outline-none text-white placeholder:text-slate-400 w-full"
      />
    </div>
    <div className="flex-1 flex items-center gap-3 px-4 py-3 border-r border-white/10">
      <Calendar className="text-blue-400" size={20} />
      <input
        type="text"
        placeholder="Dates"
        className="bg-transparent outline-none text-white placeholder:text-slate-400 w-full"
      />
    </div>
    <div className="flex-1 flex items-center gap-3 px-4 py-3 border-r border-white/10">
      <Users className="text-blue-400" size={20} />
      <input
        type="text"
        placeholder="Guests"
        className="bg-transparent outline-none text-white placeholder:text-slate-400 w-full"
      />
    </div>
    <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 transition-all">
      <Search size={20} /> Search
    </button>
  </motion.div>
);

// --- SUB-COMPONENT: Travel Card ---
const DestinationCard = ({ name, location, price, rating, img }: any) => (
  <motion.div
    whileHover={{ y: -10 }}
    className="group relative bg-slate-900/40 backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden"
  >
    <div className="h-48 bg-slate-800 relative overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-t from-slate-900 to-transparent z-10" />
      <div className="absolute top-4 right-4 z-20 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1">
        <Star size={14} className="text-yellow-400 fill-yellow-400" />
        <span className="text-white text-xs font-bold">{rating}</span>
      </div>
      {/* Placeholder for Image */}
      <div className="w-full h-full bg-blue-900/20 group-hover:scale-110 transition-transform duration-500" />
    </div>

    <div className="p-6">
      <div className="flex justify-between items-end mb-4">
        <div>
          <p className="text-blue-400 text-sm font-medium uppercase tracking-widest">
            {location}
          </p>
          <h3 className="text-2xl font-bold text-white tracking-tight">
            {name}
          </h3>
        </div>
        <div className="text-right">
          <p className="text-slate-400 text-xs">Starting at</p>
          <p className="text-white font-black text-xl">${price}</p>
        </div>
      </div>

      <button className="w-full bg-white text-slate-950 py-3 rounded-xl font-bold flex items-center justify-center gap-2 group-hover:bg-blue-500 group-hover:text-white transition-all">
        View Details <ChevronRight size={18} />
      </button>
    </div>
  </motion.div>
);

// --- MAIN UI LAYOUT ---
export default function TravelBookingUI() {
  return (
    <div className="min-h-screen text-slate-100 font-sans">
      <div className="fixed inset-0 -z-10 bg-[#020617]">
        <Canvas camera={{ position: [0, 0, 1] }}>
          <Stars
            radius={100}
            depth={50}
            count={5000}
            factor={4}
            saturation={0}
            fade
            speed={1}
          />
          <ShootingStars />
        </Canvas>
        <InteractiveBackground />
      </div>
      <div className="fixed inset-0 -z-5 pointer-events-none bg-radial-at-t from-blue-500/10 via-transparent to-black/60" />

      {/* 2. Hero Section */}
      <section className="relative pt-40 pb-20 px-6 flex flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="px-4 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-bold mb-6 tracking-widest uppercase border border-blue-500/30"
        >
          World's Most Advanced Booking System
        </motion.span>
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter"
        >
          EXPLORE THE <br />{" "}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-emerald-400">
            UNEXPECTED
          </span>
        </motion.h1>

        <BookingSearch />
      </section>

      {/* 3. Grid Section */}
      <section className="px-6 py-20 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold">All Escapes</h2>
            <p className="text-slate-400 mt-2">
              Curated experiences for the modern traveler.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <DestinationCard
            name="Aman Tokyo"
            location="Japan"
            price="1,240"
            rating="4.9"
          />
          <DestinationCard
            name="Burj Al Arab"
            location="Dubai"
            price="2,800"
            rating="5.0"
          />
          <DestinationCard
            name="The Ritz-Carlton"
            location="Maldives"
            price="950"
            rating="4.8"
          />
        </div>
      </section>

      {/* Floating Interactive Background Note */}
      <div className="fixed bottom-8 left-8 z-40 flex items-center gap-4 bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/10">
        <div className="animate-pulse w-3 h-3 bg-green-500 rounded-full" />
        <p className="text-xs font-mono text-slate-300">
          SYSTEM STATUS: INTERACTIVE 3D ACTIVE
        </p>
      </div>
    </div>
  );
}
