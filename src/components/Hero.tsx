"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, FileText, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useState, useEffect } from "react";
import ProfileCard from "./ProfileCard";
import { portfolioData } from "@/data/portfolioData";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = ["Machine Learning Engineer", "Data Scientist", "AI Enthusiast", "MERN Stack Developer"];

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" as const },
    },
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-6 py-12">
      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,217,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(0,217,255,0.015) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(0,217,255,0.035),transparent_65%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_60%,rgba(167,139,250,0.025),transparent_65%)]" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_auto] gap-12 md:gap-16 items-center"
      >
        {/* Left Side: Bio & Details */}
        <div className="flex flex-col gap-6 text-left">
          {/* Name head */}
          <motion.div variants={itemVariants}>
            <h1 className="font-comfortaa font-bold text-5xl sm:text-6xl md:text-7xl leading-[1.05] tracking-tight">
              {portfolioData.personal.name}
              <br />
              <span className="text-gradient font-bold">{portfolioData.personal.lastName}</span>
            </h1>
          </motion.div>

          {/* Subtitle list */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] text-muted-foreground"
          >
            <span>ML</span>
            <span className="text-accent">•</span>
            <span className="text-violet-400">AI</span>
            <span className="text-accent">•</span>
            <span>DATA SCIENCE</span>
          </motion.div>

          {/* Bio statement */}
          <motion.p
            variants={itemVariants}
            className="text-base text-muted-foreground leading-relaxed max-w-lg"
          >
            Turning <span className="text-white font-semibold">raw data into intelligent systems</span> — specializing in machine learning, data science, and AI-driven solutions, with a year of hands-on experience building production applications on the MERN stack.
          </motion.p>

          {/* Animated Carousel Roles */}
          <motion.div variants={itemVariants} className="h-10 flex items-center overflow-hidden">
            <span className="font-mono text-xs text-muted-foreground mr-3 tracking-widest uppercase">
              Role //
            </span>
            <div className="relative h-full flex items-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="font-comfortaa text-xl font-bold tracking-wide text-gradient uppercase"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Action buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-3 pt-2"
          >


            <LinkToButton href="/resume.pdf" target="_blank" className="border-accent/30 bg-accent/5 text-accent hover:bg-accent/10">
              <FileText className="w-4 h-4" /> Resume & CV
            </LinkToButton>

          </motion.div>

          {/* Social links */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-4 mt-6 text-muted-foreground"
          >
            <a href={portfolioData.personal.socials.github} target="_blank" rel="noreferrer" className="hover:text-white transition-colors p-2 glass rounded-full">
              <FaGithub className="w-4.5 h-4.5" />
            </a>
            <a href={portfolioData.personal.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-white transition-colors p-2 glass rounded-full">
              <FaLinkedin className="w-4.5 h-4.5" />
            </a>
            <a href={portfolioData.personal.socials.email} className="hover:text-white transition-colors p-2 glass rounded-full">
              <Mail className="w-4.5 h-4.5" />
            </a>
          </motion.div>
        </div>

        {/* Right Side: Profile Flip Card */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center items-center"
        >
          <ProfileCard />
        </motion.div>
      </motion.div>
    </section>
  );
}

// Button link helper
function LinkToButton({ href, children, className, target }: { href: string; children: React.ReactNode; className?: string; target?: string }) {
  return (
    <a
      href={href}
      target={target}
      rel={target ? "noreferrer" : undefined}
      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-semibold tracking-wide transition-all duration-200 shadow-md ${className}`}
    >
      {children}
    </a>
  );
}
