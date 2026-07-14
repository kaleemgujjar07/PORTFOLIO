"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";

interface Tag {
  text: string;
  x: number;
  y: number;
  z: number;
}

export default function SkillsPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState(0);

  const skillsList = [
    "Python", "Pandas", "NumPy", "Scikit-learn", "EDA",
    "Matplotlib", "Seaborn", "Power BI", "Kaggle", "Google Colab",
    "React.js", "Next.js", "Node.js", "Express.js", "MongoDB",
    "Mongoose", "MySQL", "JavaScript", "Tailwind CSS", "Git"
  ];

  // 3D Tag Cloud Sphere logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;
    
    // Support retina displays
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Initializing tags in a sphere distribution
    const tags: Tag[] = [];
    const radius = Math.min(width, height) * 0.4;
    const len = skillsList.length;

    for (let i = 0; i < len; i++) {
      const phi = Math.acos(-1 + (2 * i) / len);
      const theta = Math.sqrt(len * Math.PI) * phi;

      tags.push({
        text: skillsList[i],
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
      });
    }

    let angleX = 0.003;
    let angleY = 0.003;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      // Distance from center of canvas
      mouseX = e.clientX - rect.left - width / 2;
      mouseY = e.clientY - rect.top - height / 2;

      // Update rotation speed based on mouse distance
      angleY = mouseX * 0.00005;
      angleX = -mouseY * 0.00005;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    window.addEventListener("resize", handleResize);
    canvas.addEventListener("mousemove", handleMouseMove);

    let animationId: number;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Trigonometric cache
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);

      // Update positions and draw
      tags.forEach((tag) => {
        // Rotate X
        const y1 = tag.y * cosX - tag.z * sinX;
        const z1 = tag.z * cosX + tag.y * sinX;

        // Rotate Y
        const x2 = tag.x * cosY - z1 * sinY;
        const z2 = z1 * cosY + tag.x * sinY;

        tag.x = x2;
        tag.y = y1;
        tag.z = z2;

        // Perspective projection
        const depth = 350; // Camera distance
        const scale = depth / (depth + tag.z); // Scale based on depth
        const projX = tag.x * scale + width / 2;
        const projY = tag.y * scale + height / 2;

        // Visual properties based on depth
        const opacity = (tag.z + radius) / (2 * radius) * 0.75 + 0.25;
        const fontSize = Math.floor(10 + scale * 5);

        ctx.fillStyle = `rgba(0, 217, 255, ${opacity})`;
        ctx.font = `bold ${fontSize}px var(--font-space-grotesk), monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        // Draw shadow glow for closer elements
        if (tag.z < 0) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = "rgba(0, 217, 255, 0.4)";
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.fillText(tag.text, projX, projY);
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      if (canvas) canvas.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="min-h-screen pt-12 pb-24 px-6 relative z-10 bg-[#050505] text-white">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="font-mono text-[10px] text-accent/80 tracking-[0.35em] uppercase mb-2">
            Skill Core Forge
          </div>
          <h1 className="text-5xl md:text-6xl font-bold font-comfortaa mb-6">Forge</h1>
          <p className="text-base text-muted-foreground max-w-xl leading-relaxed">
            The core languages, frameworks, and platforms I harness to build machine learning models, data pipelines, and full-stack MERN applications.
          </p>
        </motion.div>

        {/* Dashboard Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 items-center">
          
          {/* Left panel: Skill Categories List */}
          <div className="space-y-6">
            <div className="flex border-b border-white/10 font-mono text-xs mb-6 overflow-x-auto gap-2">
              {portfolioData.skills.map((group, index) => (
                <button
                  key={group.category}
                  onClick={() => setActiveCategory(index)}
                  className={`pb-3 px-2 whitespace-nowrap border-b-2 transition-colors uppercase ${
                    activeCategory === index
                      ? "border-accent text-accent cyan-glow"
                      : "border-transparent text-muted-foreground hover:text-white"
                  }`}
                >
                  {group.category}
                </button>
              ))}
            </div>

            {/* Selected category skill details */}
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              {portfolioData.skills[activeCategory].skills.map((skill, index) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between items-center text-sm font-mono">
                    <span className="font-bold text-gray-200">{skill.name}</span>
                    <span className="text-accent">{skill.level}%</span>
                  </div>
                  
                  {/* Cyberpunk Progress Bar */}
                  <div className="h-2 w-full bg-white/5 border border-white/5 rounded-full overflow-hidden relative">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.05 }}
                      className="h-full bg-gradient-to-r from-accent to-violet-500 rounded-full relative"
                      style={{
                        boxShadow: "0 0 10px rgba(0, 217, 255, 0.4)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right panel: 3D Rotating Tag Cloud Canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            ref={containerRef}
            className="relative flex items-center justify-center rounded-2xl border border-white/5 bg-[#0a0a0a]/40 shadow-2xl h-[360px] lg:h-[400px] overflow-hidden"
          >
            <div className="absolute top-3 left-4 z-15 font-mono text-[9px] text-accent/60 tracking-wider">
              3D CORE MAP // INTERACTIVE
            </div>
            
            <canvas
              ref={canvasRef}
              className="w-full h-full cursor-grab active:cursor-grabbing"
            />
          </motion.div>

        </div>
      </div>
    </div>
  );
}
