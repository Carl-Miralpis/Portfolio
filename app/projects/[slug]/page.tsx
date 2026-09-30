import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Github } from "lucide-react";
import { projects } from "@/data/projects";
import ShotSwitcher from "@/components/ShotSwitcher";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: `${p.title} | Carl Von Alexi B. Miralpis`, description: p.description } : {};
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <main id="main" className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-12">
      <Link href="/#projects" className="inline-flex min-h-11 items-center gap-2 text-muted hover:text-fg"><ArrowLeft size={18} />All projects</Link>
      <p className="mt-10 text-muted">{p.role}</p>
      <h1 className="font-display text-5xl font-semibold tracking-tight md:text-7xl">{p.title}</h1>
      <p className="mt-3 text-xl text-muted">{p.tagline}</p>
      {p.screenshots.length > 0 && <div className="mt-12"><ShotSwitcher shots={p.screenshots} label={p.title} /></div>}
      <div className="mt-12 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-6">
          <p className="text-lg leading-relaxed text-muted">{p.description}</p>
          <ul className="list-disc space-y-2 pl-5 text-muted marker:text-accent">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
        </div>
        <div className="space-y-6">
          <ul className="flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="rounded-md bg-line/50 px-2.5 py-1 text-sm text-muted">{t}</li>)}</ul>
          <div className="flex flex-wrap gap-3">
            {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-4 hover:border-accent"><Github size={16} />Code</a>}
          </div>
        </div>
      </div>
    </main>
  );
}
