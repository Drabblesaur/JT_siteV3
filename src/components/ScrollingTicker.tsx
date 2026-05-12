import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollingTickerProps {
  /**
   * Content to scroll. Can be a string or React nodes.
   */
  children?: React.ReactNode;
  /**
   * Array of items to scroll. If provided, they will be joined by a separator.
   */
  items?: string[];
  /**
   * Duration in seconds for one full scroll cycle.
   * @default 20
   */
  speed?: number;
  /**
   * Background color class or hex.
   * @default "bg-secondary/50"
   */
  backgroundColor?: string;
  /**
   * Direction of scroll.
   * @default "left"
   */
  direction?: "left" | "right";
  /**
   * Tailwind class for additional container styling.
   */
  className?: string;
  /**
   * Tailwind class for item styling.
   */
  itemClassName?: string;
  /**
   * Gap between repeated items.
   * @default "gap-8"
   */
  gap?: string;
}

export const ScrollingTicker: React.FC<ScrollingTickerProps> = ({
  children,
  items,
  speed = 20,
  backgroundColor = "bg-secondary/50",
  direction = "left",
  className,
  itemClassName,
  gap = "gap-12",
}) => {
  // We double the content to create a seamless loop
  const content = (
    <div className={cn("flex shrink-0 items-center whitespace-nowrap", gap, itemClassName)}>
      {items
        ? items.map((item, i) => (
            <span key={i} className="flex items-center">
              {item}
            </span>
          ))
        : children}
    </div>
  );

  const xInitial = direction === "left" ? 0 : "-50%";
  const xAnimate = direction === "left" ? "-50%" : 0;

  return (
    <div
      className={cn(
        "relative flex w-full overflow-hidden py-3 backdrop-blur-sm border-y border-border/50",
        backgroundColor,
        className
      )}
    >
      <motion.div
        className="flex"
        animate={{
          x: [xInitial, xAnimate],
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {/* Render multiple times to ensure full coverage */}
        {content}
        {content}
        {content}
        {content}
      </motion.div>
    </div>
  );
};
