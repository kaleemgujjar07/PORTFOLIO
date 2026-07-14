"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

interface ProjectCardProps {
  title: string;
  description: string;
  techStack: string[];
  link: string;
  githubLink: string;
  index: number;
}

export default function ProjectCard({ title, description, techStack, link, githubLink, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative flex flex-col justify-between p-6 rounded-2xl glass border border-white/10 hover:border-white/20 transition-all hover:bg-white/5"
    >
      <div>
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-bold tracking-tight group-hover:text-accent transition-colors">{title}</h3>
          <div className="flex gap-2">
            <a href={githubLink} target="_blank" rel="noreferrer" className="p-2 rounded-full hover:bg-white/10 transition-colors">
              <FaGithub className="w-5 h-5" />
            </a>
            <a href={link} target="_blank" rel="noreferrer" className="p-2 rounded-full hover:bg-white/10 transition-colors">
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>
        </div>
        
        <p className="text-muted-foreground mb-6 line-clamp-3">
          {description}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mt-auto">
        {techStack.map((tech) => (
          <span key={tech} className="px-3 py-1 text-xs font-medium rounded-full bg-white/10 text-gray-300">
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
