"use client";

import React, { useEffect, useRef } from "react";

export default function InteractiveGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!gridRef.current) return;
      const rect = gridRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      gridRef.current.style.setProperty("--mouse-x", `${x}px`);
      gridRef.current.style.setProperty("--mouse-y", `${y}px`);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <>
      {/* Base static grid (faint) */}
      <div className="absolute inset-0 -z-30 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Interactive spotlight grid (bright highlight that tracks cursor) */}
      <div
        ref={gridRef}
        className="absolute inset-0 -z-20 pointer-events-none bg-[linear-gradient(to_right,rgba(37,99,235,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(37,99,235,0.08)_1px,transparent_1px)] bg-[size:4rem_4rem]"
        style={{
          maskImage: "radial-gradient(280px circle at var(--mouse-x, -9999px) var(--mouse-y, -9999px), black 0%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(280px circle at var(--mouse-x, -9999px) var(--mouse-y, -9999px), black 0%, transparent 100%)",
        }}
      />
    </>
  );
}
