import type { TMotion } from "../types";
import { Variants } from "framer-motion";

export const textVariant = (): Variants => {
  return {
    hidden: {
      y: 0,
      opacity: 1,
    },
    show: {
      y: 0,
      opacity: 1,
    },
  };
};

export const fadeIn = (
  ...args: [
    TMotion["direction"],
    TMotion["type"],
    TMotion["delay"],
    TMotion["duration"],
  ]
): Variants => {
  void args;
  return {
    hidden: {
      x: 0,
      y: 0,
      opacity: 1,
    },
    show: {
      x: 0,
      y: 0,
      opacity: 1,
    },
  };
};

export const zoomIn = (
  ...args: [TMotion["delay"], TMotion["duration"]]
): Variants => {
  void args;
  return {
    hidden: {
      scale: 1,
      opacity: 1,
    },
    show: {
      scale: 1,
      opacity: 1,
    },
  };
};

export const slideIn = (
  ...args: [
    TMotion["direction"],
    TMotion["type"],
    TMotion["delay"],
    TMotion["duration"],
  ]
): Variants => {
  void args;
  return {
    hidden: {
      x: 0,
      y: 0,
      opacity: 1,
    },
    show: {
      x: 0,
      y: 0,
      opacity: 1,
    },
  };
};
