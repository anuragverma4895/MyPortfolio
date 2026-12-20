import type { TMotion } from "../types";
import { Variants } from "framer-motion";

export const textVariant = () => {
  return {
    hidden: {
      y: -16,
      opacity: 0,
    },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        type: "tween",
        duration: 0.32,
        ease: "easeOut",
      },
    },
  };
};

export const fadeIn = (
  direction: TMotion["direction"],
  type: TMotion["type"],
  delay: TMotion["delay"],
  duration: TMotion["duration"]
): Variants => {
  // Keep entrance animations snappy so fast scrolling never feels blocked.
  const cappedDelay = Math.min(delay, 0.15);
  const cappedDuration = Math.min(duration, 0.36);

  return {
    hidden: {
      x: direction === "left" ? 28 : direction === "right" ? -28 : 0,
      y: direction === "up" ? 24 : direction === "down" ? -24 : 0,
      opacity: 0,
    },
    show: {
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
        type: type === "spring" ? "tween" : type || "tween",
        delay: cappedDelay,
        duration: cappedDuration,
        ease: "easeOut",
      },
    },
  };
};

export const zoomIn = (
  delay: TMotion["delay"],
  duration: TMotion["duration"]
) => {
  return {
    hidden: {
      scale: 0.92,
      opacity: 0,
    },
    show: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "tween",
        delay: Math.min(delay, 0.15),
        duration: Math.min(duration, 0.35),
        ease: "easeOut",
      },
    },
  };
};

export const slideIn = (
  direction: TMotion["direction"],
  type: TMotion["type"],
  delay: TMotion["delay"],
  duration: TMotion["duration"]
) => {
  return {
    hidden: {
      x: direction === "left" ? -36 : direction === "right" ? 36 : 0,
      y: direction === "up" ? 32 : direction === "down" ? -32 : 0,
      opacity: 0,
    },
    show: {
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
        type: type || "tween",
        delay: Math.min(delay, 0.12),
        duration: Math.min(duration, 0.38),
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };
};
