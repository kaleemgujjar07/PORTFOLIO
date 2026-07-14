"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Send, User, MessageSquare, CheckCircle2, Phone, AlertCircle, Loader2 } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

// Get your free access key at https://web3forms.com/ (sign up with your email)
// then paste it below. It's safe to be public in client-side code.
const WEB3FORMS_ACCESS_KEY = "9dfa75dc-788e-4956-b3f6-f82109f69cd2";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactPage() {
  const { personal } = portfolioData;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setStatus("sending");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Portfolio message from ${name}`,
          from_name: name,
          email: email,
          message: message,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen pt-12 pb-24 px-6 relative z-10 bg-[#050505] text-white">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-2xl mx-auto"
      >
        <motion.div variants={itemVariants} className="mb-12">
          <div className="font-mono text-[10px] text-accent/80 tracking-[0.35em] uppercase mb-2">
            Transmit A Message
          </div>
          <h1 className="text-5xl md:text-6xl font-bold font-comfortaa mb-6">Mailbox</h1>
          <p className="text-base text-muted-foreground max-w-xl leading-relaxed">
            Got a project, opportunity, or just want to say hi? Drop a message below and it'll land directly in my inbox.
          </p>
        </motion.div>

        <motion.form
          variants={itemVariants}
          onSubmit={handleSend}
          className="rounded-2xl p-6 sm:p-8 glass border border-white/10 space-y-6 relative overflow-hidden"
        >
          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-accent m-3" />
          <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-accent m-3" />
          <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-accent m-3" />
          <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-accent m-3" />

          <div className="space-y-2">
            <label className="flex items-center gap-2 font-mono text-[10px] text-muted-foreground tracking-widest uppercase">
              <User className="w-3.5 h-3.5 text-accent" /> Your Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent/50 transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 font-mono text-[10px] text-muted-foreground tracking-widest uppercase">
              <Mail className="w-3.5 h-3.5 text-accent" /> Your Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jane@example.com"
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent/50 transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 font-mono text-[10px] text-muted-foreground tracking-widest uppercase">
              <MessageSquare className="w-3.5 h-3.5 text-accent" /> Message
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about your project or opportunity..."
              required
              rows={5}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent/50 transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-accent/30 bg-accent/10 text-accent hover:bg-accent/20 disabled:opacity-60 disabled:cursor-not-allowed font-semibold tracking-wide text-sm transition-all duration-200"
          >
            {status === "sending" && (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Sending...
              </>
            )}
            {status === "success" && (
              <>
                <CheckCircle2 className="w-4 h-4" /> Message Sent!
              </>
            )}
            {status === "error" && (
              <>
                <AlertCircle className="w-4 h-4" /> Failed — Try Again
              </>
            )}
            {status === "idle" && (
              <>
                <Send className="w-4 h-4" /> Send Message
              </>
            )}
          </button>

          {status === "success" && (
            <p className="text-[11px] text-center text-emerald-400">
              Thanks for reaching out! I'll get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p className="text-[11px] text-center text-red-400">
              Something went wrong. Please email me directly instead.
            </p>
          )}
        </motion.form>

        {/* Direct contact alternatives */}
        <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
          <a href={personal.socials.email} className="hover:text-accent transition-colors flex items-center gap-2">
            <Mail className="w-4 h-4" /> {personal.socials.email.replace("mailto:", "")}
          </a>
          {personal.socials.phone && (
            <a href={`tel:${personal.socials.phone}`} className="hover:text-accent transition-colors flex items-center gap-2">
              <Phone className="w-4 h-4" /> {personal.socials.phone}
            </a>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
