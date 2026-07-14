"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Terminal, Bot, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "PROJECTS", path: "/projects" },
    { name: "CREDENTIALS", path: "/credentials" },
    { name: "FORGE", path: "/skills" },
    { name: "PERSONA", path: "/about" },
    { name: "MAILBOX", path: "/contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100, x: "-50%" }}
      animate={{ y: 0, x: "-50%" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-[10000] w-[90%] max-w-4xl"
    >
      <div className="relative rounded-2xl glass border border-white/10 px-6 py-3 flex items-center justify-between shadow-2xl shadow-cyan-950/10">
        {/* Brand logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <Terminal className="w-5 h-5 text-accent group-hover:scale-110 transition-transform duration-200" />
          <span className="font-mono font-bold tracking-wider text-lg text-white">
            KALEEM<span className="text-accent cyan-glow">CMD</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          <Link
            href="/"
            className={`relative overflow-hidden text-xs font-semibold tracking-wider px-3 py-1.5 rounded-xl transition-colors duration-200 ${
              pathname === "/" ? "bg-accent/10 text-accent" : "text-muted-foreground hover:text-white"
            }`}
          >
            HOME
          </Link>
          <div className="w-px h-4 bg-white/10 mx-2" />
          
          {links.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`relative overflow-hidden text-xs font-semibold tracking-wider px-3 py-1.5 rounded-xl transition-colors duration-200 ${
                pathname === link.path ? "bg-accent/10 text-accent" : "text-muted-foreground hover:text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}

        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-white"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Links overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden mt-2 p-4 rounded-2xl glass border border-white/10 flex flex-col gap-3"
        >
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold tracking-wider ${
              pathname === "/" ? "bg-accent/15 text-accent" : "text-muted-foreground"
            }`}
          >
            HOME
          </Link>
          {links.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              onClick={() => setIsOpen(false)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold tracking-wider ${
                pathname === link.path ? "bg-accent/15 text-accent" : "text-muted-foreground"
              }`}
            >
              {link.name}
            </Link>
          ))}

        </motion.div>
      )}
    </motion.nav>
  );
}
