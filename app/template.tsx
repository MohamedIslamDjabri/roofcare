"use client";

import { motion } from "motion/react";
import { PREMIUM_EASE } from "@/Components/MotionReveal";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: PREMIUM_EASE }}
      className="flex-1 flex flex-col"
    >
      {children}
    </motion.div>
  );
}
