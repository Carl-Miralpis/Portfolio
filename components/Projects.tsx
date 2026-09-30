"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { img } from "@/lib/utils";
import { Section, rise } from "./Motion";
const LIMIT = 8;
export default function Projects() {
  const all = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured) || b.date.localeCompare(a.date));
  const [more, setMore] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const shown = more ? all : all.slice(0, LIMIT);
  const x = useSpring(useMotionValue(0), { stiffness: 300, damping: 30 }), y = useSpring(useMotionValue(0), { stiffness: 300, damping: 30 });
  const preview = all.find((p) => p.slug === hover)?.screenshots[0];
  const track = (e: React.PointerEvent) => { if (e.pointerType !== "mouse") return; x.set(e.clientX + 24); y.set(e.clientY - 90); };
  return (
    <Section src="components/Projects.tsx + data/projects.ts" id="projects" title="Projects">
      {all.length === 0 ? <p className="text-muted">Projects will appear here.</p> : (
        <ul className="divide-y divide-line border-y border-line" onPointerMove={track} onPointerLeave={() => setHover(null)}>
          {shown.map((p, i) => (
            <motion.li key={p.slug} variants={rise}>
              <Link href={`/projects/${p.slug}`} onPointerEnter={(e) => { if (e.pointerType === "mouse") { x.jump(e.clientX + 24); y.jump(e.clientY - 90); setHover(p.slug); } }} onPointerLeave={() => setHover(null)} onFocus={() => setHover(p.slug)} onBlur={() => setHover(null)} className="group grid items-center gap-4 py-8 md:grid-cols-[4rem_1fr]">
                <span className="font-mono text-sm text-muted">_{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="flex items-center gap-3 font-display text-4xl transition-colors group-hover:text-accent md:text-6xl">{p.title}<ArrowUpRight className="opacity-0 transition group-hover:opacity-100" aria-hidden /></span>
                  <span className="mt-2 block text-muted">{p.tagline}</span>
                  <span className="mt-3 flex flex-wrap gap-2">{p.tech.slice(0, 5).map((t) => <span key={t} className="rounded-md bg-line/50 px-2.5 py-1 text-xs text-muted">{t}</span>)}</span>
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>
      )}
      {all.length > LIMIT && <button onClick={() => setMore(!more)} className="mt-8 min-h-11 rounded-xl border border-line px-5 hover:border-accent">{more ? "Show fewer" : `Show all ${all.length}`}</button>}
      <AnimatePresence>
        {preview && (
          <motion.div aria-hidden style={{ x, y }} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.15 }}
            className="pointer-events-none fixed left-0 top-0 z-30 hidden aspect-video w-72 overflow-hidden rounded-xl border border-line bg-card shadow-2xl md:block">
            <Image src={img(preview.desktop.file)} alt="" fill sizes="288px" className="object-cover object-top-left" />
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
