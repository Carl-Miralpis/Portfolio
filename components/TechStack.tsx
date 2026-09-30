"use client";
import { motion } from "framer-motion";
import { techStack } from "@/data/tech";
import { logoFor } from "@/data/logos";
import { Section, rise, stagger } from "./Motion";
export default function TechStack() {
  return (
    <Section src="components/TechStack.tsx + data/tech.ts, logos.tsx" id="tech" title="Tech stack">
      <div className="space-y-12">
        {techStack.map((g) => (
          <motion.div key={g.category} variants={rise}>
            <h3 className="mb-4 font-mono text-sm uppercase tracking-widest text-muted">{g.category}</h3>
            <motion.ul variants={stagger} className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {g.items.map((t) => { const { Icon: I, color } = logoFor(t.icon); return (
                <motion.li key={t.name} variants={rise} whileHover={{ y: -4 }} className="flex items-center gap-3 rounded-xl border border-line bg-card px-4 py-4 hover:border-accent">
                  <I size={28} aria-hidden className="shrink-0" style={{ color }} /><span className="text-sm font-medium">{t.name}</span>
                </motion.li>); })}
            </motion.ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
