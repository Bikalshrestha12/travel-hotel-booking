"use client";

import { useEffect, ReactNode } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";

interface PremiumScrollEffectsProps {
  children: ReactNode;
}

export function PremiumScrollEffects({ children }: PremiumScrollEffectsProps) {
  useEffect(() => {
    // Example: fade in elements on scroll
    gsap.from(".premium-scroll", {
      opacity: 0,
      y: 50,
      duration: 1,
      scrollTrigger: {
        trigger: ".premium-scroll",
        start: "top 80%",
      },
    });
  }, []);

  return <div className="premium-scroll">{children}</div>;
}
