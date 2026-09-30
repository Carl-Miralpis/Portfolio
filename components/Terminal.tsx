"use client";
import { useEffect, useRef, useState } from "react";
import { profile, resumeHref } from "@/data/profile";
import { techStack } from "@/data/tech";
import { skills } from "@/data/skills";
import { projects } from "@/data/projects";
import { certifications } from "@/data/certifications";
import { education } from "@/data/education";
import { newestFirst } from "@/lib/utils";

const go = (id: string, ms = 350) => setTimeout(() => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); window.dispatchEvent(new Event("dock-jump")); }, ms);
const commands: Record<string, () => string[]> = {
  help: () => ["about  tech  skills  projects  certs", "education  contact  resume  theme  whoami  hire-me  clear"],
  about: () => [profile.role, profile.summary, (go("about"), "Jumping to About...")],
  tech: () => [techStack.map((g) => `${g.category}: ${g.items.map((t) => t.name).join(", ")}`).join("\n"), (go("tech"), "Jumping to Tech stack...")],
  skills: () => [...skills.map((g) => `${g.category}: ${g.items.slice(0, 4).join(", ")}`), (go("skills"), "Jumping to Skills...")],
  projects: () => [...newestFirst(projects).map((p) => `${p.title}: ${p.tagline}`), (go("projects"), "Jumping to Projects...")],
  certs: () => [`${certifications.length} certificates. Latest: ${newestFirst(certifications)[0]?.name ?? "none yet"}`, (go("certifications"), "Jumping to Certifications...")],
  education: () => [...education.map((e) => `${e.program}, ${e.school} (${e.start}-${e.end})`), (go("about"), "Jumping to About...")],
  contact: () => [profile.email, profile.github, (go("contact"), "Jumping to Contact...")],
  resume: () => [(window.open(resumeHref, "_blank"), "Opening my resume (PDF)...")],
  theme: () => { const d = document.documentElement.classList.toggle("dark"); try { localStorage.setItem("theme", d ? "dark" : "light"); } catch {} return [`Theme: ${d ? "dark" : "light"}`]; },
  whoami: () => ["visitor. Possibly a recruiter. Welcome."],
  "hire-me": () => ["Quest accepted. Opening contact...", (go("contact", 600), "Good luck, player two.")],
};
type Entry = { cmd: string; out: string[] };
const chips = ["help", "skills", "projects", "hire-me"];

export default function Terminal() {
  const [log, setLog] = useState<Entry[]>([{ cmd: "help", out: commands.help() }]);
  const [used, setUsed] = useState<string[]>(["help"]);
  const [val, setVal] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const run = (raw: string) => {
    const c = raw.trim().toLowerCase();
    if (!c) return;
    if (c === "clear") return setLog([]);
    const fn: (() => string[]) | undefined = Object.prototype.hasOwnProperty.call(commands, c) ? commands[c] : undefined;
    if (fn) setUsed((u) => (u.includes(c) ? u : [...u, c]));
    setLog((l) => [...l, { cmd: c, out: fn ? fn() : [`command not found: ${c}. Try "help".`] }]);
  };
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight }); }, [log]);
  const total = Object.keys(commands).length;
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-card font-mono text-sm shadow-2xl shadow-black/20">
      <div className="flex items-center justify-between border-b border-line px-4 py-3 text-xs text-muted">
        <span>visitor@carl:~</span><span aria-live="polite">{used.length}/{total} commands found</span>
      </div>
      <div ref={box} className="h-64 space-y-3 overflow-y-auto p-4" aria-live="polite">
        {log.map((e, i) => (
          <div key={i}>
            <p><span className="text-accent">$</span> {e.cmd}</p>
            {e.out.map((l, j) => <p key={j} className="whitespace-pre-wrap break-words text-muted">{l}</p>)}
          </div>
        ))}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); run(val); setVal(""); }} className="flex items-center gap-2 border-t border-line px-4">
        <label htmlFor="term" className="text-accent">$</label>
        <input id="term" value={val} onChange={(e) => setVal(e.target.value)} autoComplete="off" autoCapitalize="none" spellCheck={false} placeholder="type a command" className="min-h-12 flex-1 bg-transparent outline-none placeholder:text-muted/60" />
      </form>
      <div className="flex flex-wrap gap-2 border-t border-line p-3">
        {chips.map((c) => <button key={c} onClick={() => run(c)} className="min-h-9 rounded-lg border border-line px-3 text-xs text-muted hover:border-accent hover:text-fg">{c}</button>)}
      </div>
    </div>
  );
}
