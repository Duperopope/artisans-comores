"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
  as?: "div" | "section" | "article" | "span";
};

export default function Animated({
  children,
  className,
  delay = 0,
  as = "div",
}: Props) {
  const reduced = useReducedMotion();

  const Tag = motion[as];

  return (
    <Tag
      initial={false}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={reduced ? { duration: 0.2 } : { duration: 0.55, ease: [0.25, 0.1, 0.25, 1], delay }}
      className={className}
    >
      {children}
    </Tag>
  );
}
