"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Palette, ScanLine, Terminal as TermIcon, X } from "lucide-react";
import Terminal from "./Terminal";
import { builtWith } from "@/data/profile";
import { snappy } from "./Motion";

const tabs = [{ id: "terminal", label: "Terminal", Icon: TermIcon }, { id: "theme", label: "Theme", Icon: Palette }, { id: "build", label: "Build", Icon: ScanLine }];
const swatches = [{ name: "Blue", rgb: [79, 129, 255] }, { name: "Violet", rgb: [139, 92, 246] }, { name: "Emerald", rgb: [16, 185, 129] }, { name: "Amber", rgb: [245, 158, 11] }, { name: "Rose", rgb: [244, 63, 94] }];

export default function Dock() {
  const [open, setOpen] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [tab, setTab] = useState("terminal");
  const [sel, setSel] = useState<number | null>(null);
  const [xray, setXray] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const show = () => { setSheet(window.matchMedia("(max-width: 767px)").matches); setOpen(true); };

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); open ? setOpen(false) : show(); }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);
  useEffect(() => { if (open) closeBtn.current?.focus(); }, [open]);
  useEffect(() => { const j = () => { if (sheet) setOpen(false); }; window.addEventListener("dock-jump", j); return () => window.removeEventListener("dock-jump", j); }, [sheet]);

  const root = () => document.documentElement;
  const pick = (n: number) => {
    setSel(n);
    const [r, g, b] = swatches[n].rgb;
    root().style.setProperty("--accent", `${r} ${g} ${b}`);
    root().style.setProperty("--on-accent", 0.299 * r + 0.587 * g + 0.114 * b > 150 ? "14 16 21" : "255 255 255");
  };
  const reset = () => { setSel(null); root().style.removeProperty("--accent"); root().style.removeProperty("--on-accent"); };
  const toggleX = () => { const on = !xray; setXray(on); root().toggleAttribute("data-xray", on); };
  const toggleDark = () => { const d = root().classList.toggle("dark"); try { localStorage.setItem("theme", d ? "dark" : "light"); } catch {} };
  const off = sheet ? { y: "100%" } : { x: "100%" };

  return (
    <>
      {!open && (
        <button onClick={show} aria-label="Open dev tools (Ctrl+K)" className="fixed right-0 top-1/2 z-40 -translate-y-1/2 rounded-l-xl border border-r-0 border-line bg-card px-3 py-5 text-sm text-muted [writing-mode:vertical-rl] hover:text-accent">
          Dev tools
        </button>
      )}
      <AnimatePresence>
        {open && (
          <motion.aside role="dialog" aria-label="Dev tools" initial={off} animate={{ x: 0, y: 0 }} exit={off} transition={{ type: "spring", stiffness: 300, damping: 34 }}
            className={`fixed z-50 flex flex-col border-line bg-bg/95 shadow-2xl backdrop-blur ${sheet ? "inset-x-0 bottom-0 max-h-[85vh] rounded-t-2xl border-t" : "inset-y-0 right-0 w-[26rem] max-w-full border-l"}`}>
            <div className="flex items-center justify-between border-b border-line p-3">
              <div role="tablist" className="flex gap-1">
                {tabs.map(({ id, label, Icon }) => (
                  <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className="relative flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm text-muted aria-selected:text-fg">
                    {tab === id && <motion.span layoutId="dock-tab" transition={snappy} className="absolute inset-0 -z-10 rounded-lg bg-line/70" />}
                    <Icon size={16} aria-hidden />{label}
                  </button>
                ))}
              </div>
              <button ref={closeBtn} onClick={() => setOpen(false)} aria-label="Close dev tools" className="grid h-11 w-11 place-items-center rounded-xl hover:text-accent"><X size={20} /></button>
            </div>
            <div className="overflow-y-auto p-4">
              <div hidden={tab !== "terminal"}><Terminal /></div>
              {tab === "theme" && (
                <div className="space-y-5">
                  <p className="text-sm text-muted">Change the accent color live. It is one CSS variable that every component reads.</p>
                  <div role="group" aria-label="Accent color" className="flex flex-wrap items-center gap-3">
                    {swatches.map((s, n) => <button key={s.name} onClick={() => pick(n)} aria-label={s.name} aria-pressed={sel === n} style={{ background: `rgb(${s.rgb.join(",")})` }} className={`h-11 w-11 rounded-full ${sel === n ? "ring-2 ring-fg ring-offset-2 ring-offset-bg" : ""}`} />)}
                    <button onClick={reset} className="min-h-11 rounded-xl border border-line px-4 text-sm text-muted hover:border-accent">Reset</button>
                  </div>
                  <button onClick={toggleDark} className="min-h-11 rounded-xl border border-line px-5 text-sm hover:border-accent">Toggle light / dark</button>
                  <pre className="overflow-x-auto rounded-xl border border-line bg-card p-4 text-xs leading-relaxed text-muted"><code>{`:root {\n  --accent: ${sel === null ? "var(--accent)" : swatches[sel].rgb.join(" ")};\n}\n<a className="bg-accent text-onaccent">`}</code></pre>
                </div>
              )}
              {tab === "build" && (
                <div className="space-y-5">
                  <p className="text-sm text-muted">X-ray outlines each section and names the component and data file that build it.</p>
                  <button onClick={toggleX} aria-pressed={xray} className="min-h-11 rounded-xl border border-line px-5 text-sm hover:border-accent aria-pressed:border-accent aria-pressed:text-accent">X-ray {xray ? "on" : "off"}</button>
                  <ul className="divide-y divide-line border-y border-line">{builtWith.map((b) => <li key={b.skill} className="py-3"><p className="font-medium">{b.skill}</p><p className="text-sm text-muted">{b.how}</p></li>)}</ul>
                </div>
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
