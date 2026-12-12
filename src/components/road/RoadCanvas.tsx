"use client";

import dynamic from "next/dynamic";

/** The 3D road loads after the page, so text and layout appear instantly. */
const RoadScene = dynamic(() => import("./RoadScene"), { ssr: false });

export default function RoadCanvas() {
  return <RoadScene />;
}
