"use client";

import { motion } from "framer-motion";
import { techStack } from "@/data/portfolio";
import { cn } from "@/lib/utils";

// Simple tech icon component using first letter as fallback
function TechIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "w-10 h-10 rounded-lg bg-slate-800/50 flex items-center justify-center",
        "text-lg font-bold text-slate-400 group-hover:text-white transition-colors",
        className
      )}
    >
      {name.charAt(0)}
    </div>
  );
}

function TechCard({ name }: { name: string }) {
  return (
    <motion.div
      className={cn(
        "group flex items-center gap-3 px-5 py-3 rounded-xl",
        "bg-slate-900/50 border border-slate-800/50",
        "hover:border-slate-700/50 hover:bg-slate-800/30",
        "transition-all duration-300 cursor-default",
        "grayscale hover:grayscale-0"
      )}
      whileHover={{ scale: 1.05, y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <TechIcon name={name} />
      <span className="text-sm font-medium text-muted group-hover:text-white transition-colors whitespace-nowrap">
        {name}
      </span>
    </motion.div>
  );
}

function MarqueeRow({
  items,
  direction = "left",
  speed = 25,
}: {
  items: typeof techStack;
  direction?: "left" | "right";
  speed?: number;
}) {
  // Double the items for seamless loop
  const duplicatedItems = [...items, ...items];

  return (
    <div className="relative overflow-hidden">
      {/* Gradient masks */}
      <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-40 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-40 bg-gradient-to-l from-background to-transparent z-10" />

      <motion.div
        className="flex gap-4 py-2"
        animate={{
          x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {duplicatedItems.map((tech, index) => (
          <TechCard key={`${tech.name}-${index}`} name={tech.name} />
        ))}
      </motion.div>
    </div>
  );
}

export function TechStack() {
  // Split tech stack into two rows
  const halfLength = Math.ceil(techStack.length / 2);
  const firstRow = techStack.slice(0, halfLength);
  const secondRow = techStack.slice(halfLength);

  return (
    <section id="skills" className="py-24 sm:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <motion.span
            className="inline-block text-sm font-medium text-blue-400 uppercase tracking-widest mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Skills
          </motion.span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Tech{" "}
            <span className="gradient-text-accent">Stack</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life.
          </p>
        </motion.div>

        {/* Marquee rows */}
        <div className="space-y-4">
          <MarqueeRow items={firstRow} direction="left" speed={30} />
          <MarqueeRow items={secondRow} direction="right" speed={35} />
        </div>
      </div>
    </section>
  );
}
