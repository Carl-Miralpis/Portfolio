"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { Award, ChevronLeft, ChevronRight, ExternalLink, X, ZoomIn, ZoomOut } from "lucide-react";
import { certifications } from "@/data/certifications";
import { fmt, img, newestFirst } from "@/lib/utils";
import { Section, rise, spring } from "./Motion";
const LIMIT = 12;
const brand = (issuer: string) => issuer.split(/[\s(]/)[0]; // "LinkedIn Learning" -> "LinkedIn"
export default function Certifications() {
  const everything = newestFirst(certifications);
  const brands = Array.from(new Set(everything.map((c) => brand(c.issuer))));
  const [filter, setFilter] = useState("All");
  const all = filter === "All" ? everything : everything.filter((c) => brand(c.issuer) === filter);
  const [zoom, setZoom] = useState(false);
  const viewable = all.filter((c) => c.image);
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState<string | null>(null); // name of the cert in the viewer
  const scroller = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const [edge, setEdge] = useState({ l: false, r: false });
  const update = () => { const el = scroller.current; if (el) setEdge({ l: el.scrollLeft > 4, r: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 }); };
  const nudge = (d: number) => scroller.current?.scrollBy({ left: d * scroller.current.clientWidth * 0.8, behavior: "smooth" });
  useEffect(() => {
    const el = scroller.current; if (!el) return;
    update(); el.scrollLeft = 0;
    const ro = new ResizeObserver(update); ro.observe(el);
    return () => ro.disconnect();
  }, [filter]);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: scroller, offset: ["start end", "end start"] });
  const last = useRef(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const el = scroller.current, d = v - last.current; last.current = v;
    if (!el || reduce || Math.abs(d) > 0.2) return;
    el.scrollLeft += d * Math.max(el.scrollWidth - el.clientWidth, 0) * 1.4;
  });
  const trigger = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const shown = open ? all : all.slice(0, LIMIT);
  const idx = viewable.findIndex((c) => c.name === sel);
  const cur = idx >= 0 ? viewable[idx] : null;
  const step = (d: number) => { setZoom(false); setSel(viewable[(idx + d + viewable.length) % viewable.length].name); };
  const close = () => { setZoom(false); setSel(null); trigger.current?.focus(); };

  useEffect(() => {
    if (!cur) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", key); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sel]);

  return (
    <Section src="components/Certifications.tsx + data/certifications.ts" id="certifications" title="Certifications">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        {brands.length > 1 ? (
          <div role="group" aria-label="Filter by issuer" className="flex flex-wrap gap-2">
            {["All", ...brands].map((b) => (
              <button key={b} onClick={() => setFilter(b)} aria-pressed={filter === b} className="min-h-11 rounded-xl border border-line px-4 text-sm text-muted hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-onaccent">{b}</button>
            ))}
          </div>
        ) : <span />}
        {(edge.l || edge.r) && (
          <div className="flex gap-2">
            <button onClick={() => nudge(-1)} disabled={!edge.l} aria-label="Previous certificates" className="grid h-11 w-11 place-items-center rounded-xl border border-line hover:border-accent disabled:opacity-30"><ChevronLeft /></button>
            <button onClick={() => nudge(1)} disabled={!edge.r} aria-label="Next certificates" className="grid h-11 w-11 place-items-center rounded-xl border border-line hover:border-accent disabled:opacity-30"><ChevronRight /></button>
          </div>
        )}
      </div>
      {all.length === 0 ? <p className="text-muted">Certifications will appear here.</p> : (
        <div ref={scroller} onScroll={update} tabIndex={0} aria-label="Certificates carousel"
          onPointerDown={(e) => { if (e.pointerType !== "mouse" || !scroller.current) return; drag.current = { down: true, x: e.clientX, left: scroller.current.scrollLeft, moved: false }; }}
          onPointerMove={(e) => { const d = drag.current; if (!d.down || !scroller.current) return; const dx = e.clientX - d.x; if (Math.abs(dx) > 5) d.moved = true; scroller.current.scrollLeft = d.left - dx; }}
          onPointerUp={() => { drag.current.down = false; }} onPointerLeave={() => { drag.current.down = false; }}
          onClickCapture={(e) => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false; } }}
          className="flex gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {all.map((c) => {
            const body = (
              <>
                <span className="relative block aspect-[4/3] overflow-hidden rounded-xl border border-line bg-line/30">
                  {c.image ? <Image src={img(c.image.file)} alt={`${c.name} certificate`} fill draggable={false} sizes="(min-width:1024px) 340px, 82vw" className="object-contain transition-transform duration-300 group-hover:scale-[1.04]" />
                    : <span className="grid h-full place-items-center text-muted"><Award size={32} aria-hidden /></span>}
                </span>
                <span className="mt-4 block font-medium leading-snug">{c.name}</span>
                <span className="mt-1 block text-sm text-muted">{c.issuer}</span>
                <span className="mt-3 block text-sm text-muted">{fmt(c.date)}{c.image && <span className="text-accent">, view certificate</span>}</span>
              </>
            );
            return (
              <div key={c.name + c.date} className="group flex w-[82%] shrink-0 flex-col rounded-2xl border border-line bg-card p-4 transition-transform hover:-translate-y-1 sm:w-[46%] lg:w-[calc((100%-3rem)/3)]">
                {c.image ? <button type="button" aria-haspopup="dialog" onClick={(e) => { trigger.current = e.currentTarget; setSel(c.name); }} className="text-left">{body}</button> : <div>{body}</div>}
                {c.link && <a href={c.link} target="_blank" rel="noreferrer" aria-label={`Verify ${c.name}`} className="mt-3 inline-flex items-center gap-1 text-sm text-muted hover:text-accent">Verify online <ExternalLink size={14} /></a>}
              </div>
            );
          })}
        </div>
      )}

      <AnimatePresence>
        {cur && cur.image && (
          <motion.div role="dialog" aria-modal="true" aria-label={`${cur.name} certificate`} onClick={close}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4 backdrop-blur-sm">
            <motion.div onClick={(e) => e.stopPropagation()} initial={{ scale: 0.95, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.97, opacity: 0 }} transition={spring}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col rounded-2xl border border-line bg-card p-4">
              <div className="absolute right-3 top-3 z-10 flex gap-2">
                <button onClick={() => setZoom(!zoom)} aria-label={zoom ? "Zoom out" : "Zoom in"} className="grid h-11 w-11 place-items-center rounded-xl bg-bg/80 hover:text-accent">{zoom ? <ZoomOut size={20} /> : <ZoomIn size={20} />}</button>
                <button ref={closeBtn} onClick={close} aria-label="Close certificate" className="grid h-11 w-11 place-items-center rounded-xl bg-bg/80 hover:text-accent"><X size={20} /></button>
              </div>
              <div className="h-[58vh] overflow-auto rounded-lg bg-line/30 md:h-[68vh]">
                <div className="relative transition-[width,height] duration-200" style={{ width: zoom ? "180%" : "100%", height: zoom ? "180%" : "100%", cursor: zoom ? "zoom-out" : "zoom-in" }} onClick={() => setZoom(!zoom)}>
                  <Image key={cur.image.file} src={img(cur.image.file)} alt={`${cur.name} certificate, full size`} fill sizes="(min-width:1024px) 900px, 90vw" draggable={false} className="object-contain" />
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3">
                <p><strong className="font-medium">{cur.name}</strong><br /><span className="text-sm text-muted">{cur.issuer}, {fmt(cur.date)}</span></p>
                {viewable.length > 1 && (
                  <div className="flex gap-2">
                    <button onClick={() => step(-1)} aria-label="Previous certificate" className="grid h-11 w-11 place-items-center rounded-xl border border-line hover:border-accent"><ChevronLeft /></button>
                    <button onClick={() => step(1)} aria-label="Next certificate" className="grid h-11 w-11 place-items-center rounded-xl border border-line hover:border-accent"><ChevronRight /></button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
