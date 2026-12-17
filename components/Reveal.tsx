"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

type RevealProps = Omit<HTMLMotionProps<"div">, "initial" | "whileInView"> & {
  delay?: number;
  y?: number;
  amount?: number;
};

/** Fades and lifts content into view once. Falls back to static content for reduced motion. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  amount = 0.2,
  className,
  ...rest
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
