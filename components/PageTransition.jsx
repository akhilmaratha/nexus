"use client";

import { motion } from "framer-motion";
import { pageTransitionVariants, pageTransitionTransition } from "@/lib/animations";

/**
 * PageTransition - Wraps page content for consistent fade + slide animation
 * Example usage:
 * <PageTransition>
 *   <h1>My Page</h1>
 * </PageTransition>
 */
export default function PageTransition({ children, className = "" }) {
  return (
    <motion.div
      initial={pageTransitionVariants.initial}
      animate={pageTransitionVariants.animate}
      exit={pageTransitionVariants.exit}
      transition={pageTransitionTransition}
      className={className}
    >
      {children}
    </motion.div>
  );
}
