"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { techStack } from "@/data/tech";
import { logoFor } from "@/data/logos";
const all = techStack.flatMap((g) => g.items);
function Row({ reverse }: { reverse?: boolean }) {
  const { scrollYProgress } = useScroll();
  const x = useTransform(scrollYProgress, [0, 1], reverse ? ["-45%", "0%"] : ["0%", "-45%"]);
  const row = [...all, ...all, ...all];
  return (
    <motion.ul style={{ x }} className="flex w-max gap-4">
      {row.map((t, i) => { const { Icon: I, color } = logoFor(t.icon); return <li key={i} className="flex items-center gap-3 rounded-xl border border-line bg-card/70 px-5 py-3 text-muted"><I size={22} aria-hidden style={{ color }} /><span className="whitespace-nowrap text-sm">{t.name}</span></li>; })}
    </motion.ul>
  );
}
export default function TechMarquee() {
  return <div aria-hidden className="space-y-4 overflow-hidden border-y border-line py-8"><Row /><Row reverse /></div>;
}
