"use client";

import { motion } from "framer-motion";
import { Terminal, Code, Cpu, Globe } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function AboutPage() {
  const { personal } = portfolioData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <div className="min-h-screen pt-12 pb-24 px-6 relative z-10 bg-[#050505] text-white">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto"
      >
        <motion.div variants={itemVariants} className="mb-16">
          <div className="font-mono text-[10px] text-accent/80 tracking-[0.35em] uppercase mb-2">
            The Coder Persona
          </div>
          <h1 className="text-5xl md:text-6xl font-bold font-comfortaa mb-6">Persona</h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
            {personal.about} My design core leverages modular code, interactive  web spaces, and AI-driven workflows.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-12">
          {/* Background Column */}
          <motion.div variants={itemVariants} className="space-y-6 font-sans">
            <h2 className="text-2xl font-bold font-comfortaa border-b border-white/10 pb-4">Background</h2>
            <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
              <p>
                As a Computer Science graduate, I specialize in machine learning, data science, and AI-driven problem solving, backed by a year of professional experience building full-stack applications on the MERN stack.
              </p>
              <p>
                My focus lies in extracting meaningful signal from data — from exploratory analysis and model building to deploying systems that turn insight into action.
              </p>
              <p>
                Whether training a classification model, cleaning a messy dataset, or shipping a full-stack feature, I aim to merge rigorous analysis with clean, efficient engineering.
              </p>
            </div>
          </motion.div>

          {/* Core Competencies Grid Column */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="text-2xl font-bold font-comfortaa border-b border-white/10 pb-4">Core Focus</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 glass rounded-xl border border-white/5">
                <Cpu className="w-5 h-5 text-accent mb-3" />
                <h3 className="font-semibold text-xs font-mono tracking-wider mb-1 uppercase">AI, ML & Data Science</h3>
                <p className="text-[11px] text-muted-foreground leading-normal font-sans">Python, Pandas, NumPy, Scikit-learn, EDA, Matplotlib/Seaborn</p>
              </div>
              <div className="p-4 glass rounded-xl border border-white/5">
                <Terminal className="w-5 h-5 text-accent mb-3" />
                <h3 className="font-semibold text-xs font-mono tracking-wider mb-1 uppercase">Backend (MERN)</h3>
                <p className="text-[11px] text-muted-foreground leading-normal font-sans">Node.js, Express.js, MongoDB, Mongoose ODM, MySQL</p>
              </div>
              <div className="p-4 glass rounded-xl border border-white/5">
                <Globe className="w-5 h-5 text-accent mb-3" />
                <h3 className="font-semibold text-xs font-mono tracking-wider mb-1 uppercase">Frontend (MERN)</h3>
                <p className="text-[11px] text-muted-foreground leading-normal font-sans">React.js, Next.js, JavaScript (ES6+), Tailwind CSS</p>
              </div>
              <div className="p-4 glass rounded-xl border border-white/5">
                <Code className="w-5 h-5 text-accent mb-3" />
                <h3 className="font-semibold text-xs font-mono tracking-wider mb-1 uppercase">Tools & Platforms</h3>
                <p className="text-[11px] text-muted-foreground leading-normal font-sans">Kaggle, Google Colab, Git, GitHub, VS Code</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
