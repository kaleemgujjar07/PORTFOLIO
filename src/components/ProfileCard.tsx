"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function ProfileCard() {
  const [isFlipped, setIsFlipped] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Matrix Rain effect on the back of the card
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 300;
    canvas.height = 380;

    const columns = Math.floor(canvas.width / 12);
    const yPositions = Array(columns).fill(0);

    let animationId: number;

    const drawMatrix = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#00d9ff";
      ctx.font = "10px monospace";

      for (let i = 0; i < yPositions.length; i++) {
        // Random characters
        const char = String.fromCharCode(33 + Math.random() * 93);
        const x = i * 12;
        const y = yPositions[i];

        ctx.fillText(char, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          yPositions[i] = 0;
        } else {
          yPositions[i] += 12;
        }
      }

      animationId = requestAnimationFrame(drawMatrix);
    };

    drawMatrix();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [isFlipped]);

  return (
    <div
      onClick={() => setIsFlipped(!isFlipped)}
      className="relative w-[280px] sm:w-[300px] h-[380px] cursor-pointer"
      style={{ perspective: "1000px" }}
    >
      <motion.div
        className="w-full h-full relative"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.4, 0.2, 0.2, 1] }}
      >
        {/* FRONT SIDE */}
        <div
          className="absolute inset-0 rounded-2xl overflow-hidden border border-accent/25 shadow-[0_0_30px_rgba(0,217,255,0.05)] bg-[#0c0c0c]"
          style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
        >
          {/* Cyberpunk corner lines */}
          <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-accent m-3 z-10" />
          <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-accent m-3 z-10" />
          <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-accent m-3 z-10" />
          <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-accent m-3 z-10" />

          {/* Profile Image */}
          <Image
            src="/profile.png"
            alt="Muhammad Kaleem"
            fill
            sizes="300px"
            priority
            className="object-cover object-top opacity-95"
          />

          {/* Hologram scans overlay line */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent pointer-events-none z-10 animate-pulse" />

          <div className="absolute top-3 right-4 z-20 font-mono text-[9px] text-accent/60 tracking-wider">
            TAP TO FLIP
          </div>

        </div>

        {/* BACK SIDE */}
        <div
          className="absolute inset-0 rounded-2xl overflow-hidden border border-violet-500/30 shadow-[0_0_30px_rgba(167,139,250,0.05)] bg-[#0a0a0a]"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          {/* Cyberpunk corner lines */}
          <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-violet-400 m-3 z-10" />
          <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-violet-400 m-3 z-10" />
          <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-violet-400 m-3 z-10" />
          <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-violet-400 m-3 z-10" />

          {/* Matrix canvas */}
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full mix-blend-screen opacity-40 z-0" />

          {/* Data panel overlay */}
          <div className="absolute inset-0 flex flex-col justify-between p-6 z-10 text-white font-mono bg-black/40">
            <div className="space-y-3 pt-6">
              <div className="text-xs text-violet-400 tracking-widest border-b border-violet-500/20 pb-1">
                SYSTEM IDENT
              </div>
              <div className="text-[11px] leading-relaxed text-gray-300">
                <span className="text-violet-400">NAME:</span> Muhammad Kaleem<br />
                <span className="text-violet-400">ROLE:</span> ML & DATA SCIENCE<br />
                <span className="text-violet-400">HOST:</span> Faisalabad, PK<br />
                <span className="text-violet-400">COMP:</span> Government College University, Faisalabad<br />
                <span className="text-violet-400">YEAR:</span> 2022 - 2026
              </div>
            </div>

            <div className="text-[10px] text-violet-400/60 text-right">
              SECURE DECRYPTED
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
