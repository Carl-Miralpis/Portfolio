import { GraduationCap } from "lucide-react";
import { profile } from "@/data/profile";
import { education } from "@/data/education";
import { Section } from "./Motion";
import ScrollWords from "./ScrollText";
export default function About() {
  return (
    <Section src="components/About.tsx + data/profile.ts, education.ts" id="about" title="About">
      <ScrollWords text={profile.statement} />
      <div className="mt-16 grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div className="max-w-prose space-y-5 text-lg leading-relaxed text-muted">{profile.about.map((p) => <p key={p}>{p}</p>)}</div>
        <div className="space-y-4">
          {education.map((e) => (
            <div key={e.school} className="rounded-2xl border border-line bg-card p-6">
              <GraduationCap className="mb-4 text-accent" aria-hidden />
              <p className="text-sm text-muted">Education, {e.start} to {e.end}</p>
              <h3 className="mt-1 font-display text-xl font-semibold">{e.program}</h3>
              <p className="text-muted">{e.school}</p>
              {e.notes && <p className="mt-3 text-sm text-muted">{e.notes}</p>}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
