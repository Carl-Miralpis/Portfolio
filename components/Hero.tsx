"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { profile, resumeHref } from "@/data/profile";
import { projects } from "@/data/projects";
import { certifications } from "@/data/certifications";
import { techStack } from "@/data/tech";
import { rise, snappy, stagger } from "./Motion";

const lines = ["AI ENGINEER", "& FULL-STACK", "DEVELOPER"];
function Letter({ ch, i, p }: { ch: string; i: number; p: MotionValue<number> }) {
  const y = useTransform(p, [0, 1], [0, (i % 2 ? 1 : -1) * (30 + ((i * 11) % 60))]);
  const rotate = useTransform(p, [0, 1], [0, (i % 3 - 1) * 8]);
  const opacity = useTransform(p, [0, 0.85], [1, 0.1]);
  return (
    <motion.span style={{ y, rotate, opacity }} className="inline-block">
      <motion.span className="inline-block" initial={{ y: "60%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 180, damping: 22, delay: 0.15 + i * 0.03 }}>{ch}</motion.span>
    </motion.span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  let n = 0;
  const stats = [
    { v: projects.length, l: projects.length === 1 ? "Project" : "Projects" },
    { v: certifications.length, l: "Certifications" },
    { v: techStack.reduce((a, g) => a + g.items.length, 0), l: "Technologies" },
  ];
  return (
    <section ref={ref} className="mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-center px-6 py-24 sm:px-8 lg:px-12">
      <motion.div variants={stagger} initial="hidden" animate="show">
        <motion.p variants={rise} className="mb-6 font-display text-2xl text-fg md:text-4xl">{profile.name}</motion.p>
        <h1 aria-label={lines.join(" ")} className="font-display text-[clamp(3.4rem,14vw,12rem)] leading-[0.9]">
          {lines.map((line) => (
            <span key={line} aria-hidden className="block">
              {line.split(" ").map((word) => (
                <span key={word + n} className="mr-[0.22em] inline-block whitespace-nowrap">{word.split("").map((ch) => <Letter key={n} ch={ch} i={n++} p={p} />)}</span>
              ))}
            </span>
          ))}
        </h1>
        <motion.p variants={rise} className="mt-8 max-w-2xl text-xl text-muted">{profile.intro}</motion.p>
        <motion.div variants={rise} className="mt-10 flex flex-wrap gap-3">
          <motion.a href="#projects" whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }} transition={snappy} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent px-6 font-medium text-onaccent">View projects <ArrowDown size={16} /></motion.a>
          <motion.a href={resumeHref} download={profile.resumeFile} whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }} transition={snappy} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-6 font-medium hover:border-accent"><Download size={16} />Download resume</motion.a>
        </motion.div>
        <motion.dl variants={rise} className="mt-14 flex flex-wrap gap-x-12 gap-y-6">
          {stats.map((s) => (<div key={s.l}><dt className="sr-only">{s.l}</dt><dd className="font-display text-4xl font-semibold">{s.v}</dd><dd className="text-sm text-muted">{s.l}</dd></div>))}
        </motion.dl>
        <motion.p variants={rise} className="mt-8 text-sm text-muted">{profile.availability}</motion.p>
      </motion.div>
    </section>
  );
}
