"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlowingDotProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  color?: string;
  delay?: number;
}

export function GlowingDot({
  className,
  size = "md",
  color = "#3b82f6",
  delay = 0,
}: GlowingDotProps) {
  const sizes = {
    sm: "w-2 h-2",
    md: "w-3 h-3",
    lg: "w-4 h-4",
  };

  return (
    <motion.div
      className={cn("relative", className)}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay, duration: 0.5 }}
    >
      {/* Outer glow */}
      <motion.div
        className={cn(
          "absolute rounded-full blur-sm",
          sizes[size]
        )}
        style={{ backgroundColor: color }}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Core dot */}
      <div
        className={cn("relative rounded-full", sizes[size])}
        style={{ backgroundColor: color }}
      />
    </motion.div>
  );
}
