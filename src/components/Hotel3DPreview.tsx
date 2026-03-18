"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Html, useGLTF } from "@react-three/drei";
import { motion } from "framer-motion";
import { Suspense } from "react";

type Hotel = {
  name: string;
  modelUrl: string;
};

function HotelModel({ url }: { url: string }) {
  // Load the GLTF model
  const gltf = useGLTF(url);

  return <primitive object={gltf.scene} scale={0.5} position={[0, -1, 0]} />;
}

export function Hotel3DPreview({ hotel }: { hotel: Hotel }) {
  if (!hotel) return null; // Safety check

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative w-full h-96 rounded-3xl overflow-hidden shadow-2xl bg-linear-to-br from-slate-900 to-slate-800"
    >
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <Suspense fallback={<Html center>🛏️ Loading 3D Hotel...</Html>}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <HotelModel url={hotel.modelUrl} />
          <Environment preset="city" />
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 2}
          />
        </Suspense>
      </Canvas>

      {/* Overlay hotel name */}
      <div className="absolute bottom-6 left-6 right-6 bg-black/50 backdrop-blur-xl rounded-2xl p-4">
        <h3 className="text-2xl font-bold text-white">{hotel.name}</h3>
      </div>
    </motion.div>
  );
}
