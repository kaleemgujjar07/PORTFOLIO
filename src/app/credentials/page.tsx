"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { portfolioData } from "@/data/portfolioData";
import { Briefcase, GraduationCap, ShieldCheck } from "lucide-react";

export default function CredentialsPage() {
  const [filter, setFilter] = useState<'all' | 'experience' | 'education' | 'certification'>('all');
  const items = portfolioData.credentials;

  const filteredItems = items.filter(
    (item) => filter === 'all' || item.type === filter
  );

  const getIcon = (type: string) => {
    switch (type) {
      case "experience":
        return <Briefcase className="w-4.5 h-4.5 text-accent" />;
      case "education":
        return <GraduationCap className="w-4.5 h-4.5 text-violet-400" />;
      default:
        return <ShieldCheck className="w-4.5 h-4.5 text-emerald-400" />;
    }
  };

  const getGlowColor = (type: string) => {
    switch (type) {
      case "experience":
        return "shadow-[0_0_15px_rgba(0,217,255,0.15)] border-accent/30";
      case "education":
        return "shadow-[0_0_15px_rgba(167,139,250,0.15)] border-violet-500/30";
      default:
        return "shadow-[0_0_15px_rgba(16,185,129,0.15)] border-emerald-500/30";
    }
  };

  return (
    <div className="min-h-screen pt-12 pb-24 px-6 relative z-10 bg-[#050505] text-white">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="font-mono text-[10px] text-accent/80 tracking-[0.35em] uppercase mb-2">
            History & Qualification
          </div>
          <h1 className="text-5xl md:text-6xl font-bold font-comfortaa mb-6">Credentials</h1>
          <p className="text-base text-muted-foreground max-w-xl leading-relaxed">
            A chronological timeline of my professional experience, academic background, and industry certifications.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-12 font-mono text-xs"
        >
          {(["all", "experience", "education", "certification"] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-xl border transition-all duration-200 uppercase ${
                filter === type
                  ? "bg-accent/15 border-accent text-accent cyan-glow"
                  : "border-white/5 bg-white/5 text-muted-foreground hover:text-white"
              }`}
            >
              {type}
            </button>
          ))}
        </motion.div>

        {/* Timeline */}
        <div className="relative border-l border-white/10 pl-6 sm:pl-8 ml-2 sm:ml-4 space-y-12">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.title + index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              {/* Bullet Node */}
              <div
                className={`absolute -left-[41px] sm:-left-[49px] top-1.5 p-2 rounded-full border bg-[#050505] transition-transform duration-300 group-hover:scale-110 ${getGlowColor(
                  item.type
                )}`}
              >
                {getIcon(item.type)}
              </div>

              {/* Card Container */}
              <div className="rounded-2xl p-6 glass border border-white/5 hover:border-white/10 transition-colors shadow-lg">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold font-comfortaa tracking-wide group-hover:text-accent transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm font-semibold text-muted-foreground font-mono mt-1">
                      {item.organization}
                    </p>
                  </div>
                  <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-white/5 border border-white/5 text-gray-300 self-start sm:self-auto">
                    {item.duration}
                  </span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
