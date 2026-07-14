import Hero from "@/components/Hero";
import ParticleBackground from "@/components/ParticleBackground";
import ProjectCard from "@/components/ProjectCard";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Award } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Home() {
  const featuredProjects = portfolioData.projects.slice(0, 3);
  const { personal } = portfolioData;

  return (
    <>
      <ParticleBackground />
      <Hero />
      
      {/* Interactive Dashboard Grid Section */}
      <section className="py-16 px-6 relative z-10 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
          
          {/* Card 1: Interactive Location Map */}
          <div className="rounded-2xl relative overflow-hidden select-none border border-white/10 bg-[#0c0c0c]/80 min-h-[220px] group transition-all duration-300 hover:border-accent/40">
            <div className="absolute inset-0 z-0 opacity-40 group-hover:opacity-60 transition-opacity duration-300">
              <Image
                src="/india.jpg"
                alt="Location Map"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover filter saturate-50 contrast-125"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
            </div>
            
            <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
              <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] font-mono tracking-widest uppercase">
                <MapPin className="w-3.5 h-3.5 text-accent animate-bounce" />
                Location // Active
              </div>
              
              <div>
                <div className="text-white font-comfortaa font-bold text-3xl mb-1.5 tracking-wide">
                  {personal.location.split(",")[0]}
                  <span className="text-[14px] text-accent font-normal block tracking-widest font-mono mt-1">
                    {personal.location.split(",")[1]?.trim()}
                  </span>
                </div>
                <div className="text-muted-foreground text-[10px] font-mono flex items-center justify-between mt-2">
                  <span>{personal.locationCoords}</span>
                  <span className="text-accent">{personal.timezone}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Persona Description Brief */}
          <div className="rounded-2xl p-6 flex flex-col justify-between gap-4 border border-white/10 bg-[#0c0c0c]/60 backdrop-blur-md">
            <div>
              <div className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase mb-3">
                / Persona Brief
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed font-sans">
                {personal.about}
              </p>
            </div>
            <div className="text-xs italic border-t border-white/10 pt-4 text-muted-foreground flex items-center justify-between">
              <span>"Where logic meets user aesthetics."</span>
              <Award className="w-4 h-4 text-violet-400" />
            </div>
          </div>

        </div>

        {/* Card 3: Focus & Experience Highlight (100% width) */}
        <div className="rounded-2xl p-6 border border-white/10 bg-[#0c0c0c]/65 backdrop-blur-md relative overflow-hidden mb-16">
          <div className="absolute top-0 right-0 pointer-events-none select-none opacity-[0.03] font-mono text-[80px] font-black leading-none m-3 text-accent">
            ML
          </div>

          <div className="flex items-center justify-between flex-wrap gap-4 border-b border-white/5 pb-4 mb-5">
            <div>
              <span className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase">
                Core Focus
              </span>
              <p className="text-white text-xl font-bold font-comfortaa mt-1.5">
                Machine Learning & Data Science
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-muted-foreground font-sans block">
                1 Year MERN Stack Experience
              </span>
              <span className="text-[11px] text-accent font-mono">
                Inceptious Software House, Faisalabad
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {["Machine Learning", "Data Science", "Artificial Intelligence", "Python", "MERN Stack"].map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-mono px-3 py-1.5 rounded-full bg-accent/5 border border-accent/20 text-accent tracking-wide"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Grid Section */}
      <section id="projects" className="py-24 px-6 relative z-10 border-t border-white/5 bg-[#050505]/40 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
            <div>
              <div className="font-mono text-[10px] text-accent/80 tracking-[0.35em] uppercase mb-2">
                Featured Work
              </div>
              <h2 className="text-4xl md:text-5xl font-bold font-comfortaa tracking-tight">
                Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="group flex items-center gap-2 text-accent hover:text-white transition-colors font-medium text-sm tracking-wide"
            >
              View all projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.title} {...project} index={index} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
