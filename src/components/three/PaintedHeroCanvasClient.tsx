"use client";

import dynamic from "next/dynamic";

const PaintedHeroCanvas = dynamic(
  () => import("./PaintedHeroCanvas"),
  { ssr: false }
);

export default function PaintedHeroCanvasClient() {
  return <PaintedHeroCanvas />;
}
