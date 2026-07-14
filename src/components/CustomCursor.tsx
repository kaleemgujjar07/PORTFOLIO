"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const glow = glowRef.current;

    if (!dot || !ring || !glow) return;

    // Position variables
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let glowX = 0;
    let glowY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) setIsVisible(true);

      // Instantly position the dot
      dot.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`;
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);

    // Animation loop for delay/inertia on the ring and glow
    let animationFrameId: number;
    const render = () => {
      // Interpolate positions for smooth delay
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;

      ring.style.transform = `translate3d(${ringX - 20}px, ${ringY - 20}px, 0)`;
      glow.style.transform = `translate3d(${glowX - 50}px, ${glowY - 50}px, 0)`;

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isVisible]);

  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null; // Don't show cursor on mobile/touch screens
  }

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[999999] transition-opacity duration-300"
      style={{ opacity: isVisible ? 1 : 0 }}
    >
      {/* 1. Large Light Glow */}
      <div
        ref={glowRef}
        className="fixed top-0 left-0 w-[100px] height-[100px] rounded-full pointer-events-none will-change-transform"
        style={{
          height: "100px",
          background: "radial-gradient(circle, rgba(0, 217, 255, 0.08) 0%, transparent 65%)",
          filter: "blur(4px)",
        }}
      />

      {/* 2. Glass ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-[40px] height-[40px] rounded-full pointer-events-none will-change-transform border"
        style={{
          height: "40px",
          backdropFilter: "blur(4px) saturate(150%)",
          WebkitBackdropFilter: "blur(4px) saturate(150%)",
          background: "rgba(255, 255, 255, 0.02)",
          borderColor: "rgba(0, 217, 255, 0.25)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.15), 0 0 10px rgba(0,217,255,0.06)",
        }}
      >
        {/* Subtle highlight glare on the glass ring */}
        <div
          className="absolute rounded-full"
          style={{
            top: "6px",
            left: "8px",
            width: "8px",
            height: "3px",
            background: "rgba(255, 255, 255, 0.3)",
            filter: "blur(1px)",
            transform: "rotate(-25deg)",
          }}
        />
      </div>

      {/* 3. Small Dot Pointer */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-[6px] height-[6px] rounded-full pointer-events-none will-change-transform bg-accent"
        style={{
          height: "6px",
          boxShadow: "0 0 8px rgba(0, 217, 255, 0.8)",
        }}
      />
    </div>
  );
}
