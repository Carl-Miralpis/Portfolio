"use client";
import { useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { Shot } from "@/data/projects";
import { img } from "@/lib/utils";
import { snappy } from "./Motion";

// Web UI in a browser frame; a phone frame floats over it when the shot has a mobile view.
export default function ShotSwitcher({ shots, label }: { shots: Shot[]; label: string }) {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const phoneY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40]);
  const s = shots[i], d = shots[0].desktop, hasPhone = shots.some((x) => x.mobile);
  return (
    <div ref={ref}>
      {shots.length > 1 && (
        <div role="tablist" aria-label={`${label} screens`} className="mb-5 flex flex-wrap gap-1">
          {shots.map((x, n) => (
            <button key={x.id} role="tab" id={`${uid}-${x.id}`} aria-selected={n === i} aria-controls={`${uid}-panel`} tabIndex={n === i ? 0 : -1}
              onClick={() => setI(n)}
              onKeyDown={(e) => { if (e.key === "ArrowRight") setI((i + 1) % shots.length); if (e.key === "ArrowLeft") setI((i - 1 + shots.length) % shots.length); }}
              className="relative min-h-11 rounded-lg px-4 text-sm text-muted aria-selected:text-fg">
              {n === i && <motion.span layoutId={`tab-${uid}`} transition={snappy} className="absolute inset-0 -z-10 rounded-lg bg-line/70" />}
              {x.label}
            </button>
          ))}
        </div>
      )}
      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-${s.id}`} className={`relative ${hasPhone ? "mb-10 md:mb-14" : ""}`}>
        <div className="overflow-hidden rounded-xl border border-line bg-card shadow-2xl shadow-black/20">
          <div className="flex h-8 items-center gap-1.5 border-b border-line px-3" aria-hidden>
            <i className="h-2.5 w-2.5 rounded-full bg-line" /><i className="h-2.5 w-2.5 rounded-full bg-line" /><i className="h-2.5 w-2.5 rounded-full bg-line" />
          </div>
          <div className="relative" style={{ aspectRatio: `${d.w} / ${d.h}` }}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={s.id} className="absolute inset-0" initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                <Image src={img(s.desktop.file)} alt={s.alt} fill sizes="(min-width:1152px) 1100px, 92vw" className="object-cover object-top-left" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        {hasPhone && s.mobile && (
          <motion.div style={{ y: phoneY }} className="absolute -bottom-8 right-3 w-[20%] min-w-[84px] max-w-[190px] overflow-hidden rounded-[1.4rem] border-[5px] border-fg/90 bg-card shadow-2xl md:-bottom-10 md:right-8" >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={s.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} style={{ aspectRatio: `${s.mobile.w} / ${s.mobile.h}` }} className="relative">
                <Image src={img(s.mobile.file)} alt={`Phone view of the ${s.label} screen`} fill sizes="190px" className="object-cover object-top" />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}

