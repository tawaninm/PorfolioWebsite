"use client";

import { useVibe } from "./VibeProvider";
import ThreeProvider from "./ThreeProvider";
import ScrollSpeedLines from "./ScrollSpeedLines";
import CustomCursor from "./CustomCursor";
import ChibiMascot from "./ChibiMascot";

export default function VibeGate() {
  const { vibe } = useVibe();
  if (vibe !== "retro") return null;

  return (
    <>
      <ThreeProvider />
      <ScrollSpeedLines />
      <CustomCursor />
      <ChibiMascot />
    </>
  );
}
