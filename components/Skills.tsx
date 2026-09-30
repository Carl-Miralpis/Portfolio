"use client";
import { motion } from "framer-motion";
import { skills } from "@/data/skills";
import { Section, rise, stagger } from "./Motion";
export default function Skills() {
  return (
    <Section src="components/Skills.tsx + data/skills.ts" id="skills" title="Skills">
      <motion.div variants={stagger} className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g) => (
          <motion.div key={g.category} variants={rise}>
            <h3 className="mb-4 font-display text-xl font-medium">{g.category}</h3>
            <ul className="space-y-2 border-l border-line pl-4 text-muted">{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
