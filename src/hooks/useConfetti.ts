"use client";

import { useCallback } from "react";
import confetti from "canvas-confetti";

export function useConfetti() {
  const colors = ["#FFB6C1", "#FF9EC1", "#FFD700", "#F4C430", "#FFFFFF", "#E08F95"];

  const triggerConfetti = useCallback(() => {
    // Main burst
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: colors,
    });

    // Side bursts
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
    }, 200);

    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });
    }, 400);

    // Continuous small bursts
    let count = 0;
    const interval = setInterval(() => {
      confetti({
        particleCount: 20,
        spread: 100,
        origin: { y: Math.random() * 0.5 + 0.3, x: Math.random() },
        colors: colors,
      });
      count++;
      if (count >= 5) {
        clearInterval(interval);
      }
    }, 300);
  }, []);

  return { triggerConfetti };
}
