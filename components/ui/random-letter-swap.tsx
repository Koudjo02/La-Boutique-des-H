"use client";

import { motion } from "framer-motion";

export function RandomLetterSwap({ label }: { label: string }) {
  return (
    <motion.span
      className="inline-block overflow-hidden whitespace-pre cursor-pointer font-medium text-sm group-hover:text-[#C5A059] transition-colors"
    >
      {label.split("").map((char, index) => (
        <motion.span
          key={index}
          className="inline-block relative"
          variants={{
            initial: { y: 0 },
            hover: {
              y: [0, -12, 0],
              transition: {
                duration: 0.4,
                delay: index * 0.03,
                ease: "easeInOut",
              },
            },
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  );
}