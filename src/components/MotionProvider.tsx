"use client";

import { MotionConfig } from "framer-motion";

/** reducedMotion="user": при prefers-reduced-motion Framer Motion отключает перемещения. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
