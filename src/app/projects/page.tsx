"use client";

import { motion } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import { portfolioData } from "@/data/portfolioData";

export default function ProjectsPage() {
  const allProjects = portfolioData.projects;

  return (
    <div className="min-h-screen pt-12 pb-24 px-6 relative z-10 bg-[#050505]">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="font-mono text-[10px] text-accent/80 tracking-[0.35em] uppercase mb-2">
            Selected Lab Projects
          </div>
          <h1 className="text-5xl md:text-6xl font-bold font-comfortaa text-white mb-6">Projects</h1>
          <p className="text-base text-muted-foreground max-w-xl leading-relaxed">
            A comprehensive showcase of side projects, research publications, and open-source contributions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allProjects.map((project, index) => (
            <ProjectCard key={project.title} {...project} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
