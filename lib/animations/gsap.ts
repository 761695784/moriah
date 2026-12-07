"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";

/** Enregistrement unique des plugins GSAP pour tout le projet. */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, Flip, useGSAP);
  gsap.defaults({ ease: "expo.out", duration: 0.9 });
}

export const ease = {
  reveal: "expo.out",
  scene: "power3.inOut",
  scrub: "none",
} as const;

export { gsap, ScrollTrigger, Flip, useGSAP };
