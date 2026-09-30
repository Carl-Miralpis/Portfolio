"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { profile, resumeHref } from "@/data/profile";
import { snappy } from "./Motion";
import ThemeToggle from "./ThemeToggle";
const links = [["About", "about"], ["Tech", "tech"], ["Skills", "skills"], ["Projects", "projects"], ["Certifications", "certifications"], ["Contact", "contact"]];
export default function Nav() {
  const [hover, setHover] = useState<string | null>(null);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6 sm:px-8 lg:px-12" aria-label="Main">
        <a href="/#" className="font-display text-lg font-semibold">{profile.firstName}</a>
        <ul className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setHover(null)}>
          {links.map(([l, id]) => (
            <li key={id}>
              <a href={`/#${id}`} onMouseEnter={() => setHover(id)} onFocus={() => setHover(id)} className="relative block px-3 py-2 text-sm text-muted hover:text-fg">
                {hover === id && <motion.span layoutId="nav-pill" transition={snappy} className="absolute inset-0 -z-10 rounded-lg bg-line/60" />}{l}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href={resumeHref} download={profile.resumeFile} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-4 text-sm hover:border-accent"><Download size={16} /><span className="hidden sm:inline">Resume</span></a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
