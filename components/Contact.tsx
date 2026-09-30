"use client";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { Section, snappy } from "./Motion";
export default function Contact() {
  const links = [
    { icon: Github, label: "GitHub", href: profile.github },
    ...(profile.linkedin ? [{ icon: Linkedin, label: "LinkedIn", href: profile.linkedin }] : []),
    { icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  ];
  return (
    <Section src="components/Contact.tsx + data/profile.ts" id="contact" title="Have a project in mind?">
      <p className="max-w-prose text-xl text-muted">The best way to reach me is by email. Tell me about your project or role and I'll get back to you.</p>
      <motion.a href={`mailto:${profile.email}`} whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} transition={snappy}
        className="mt-8 inline-flex min-h-11 max-w-full items-center gap-3 break-all rounded-2xl bg-accent px-6 py-4 text-lg font-medium text-onaccent sm:text-2xl">
        <Mail aria-hidden className="shrink-0" />{profile.email}
      </motion.a>
      <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2">
        {links.map(({ icon: I, label, href }) => (
          <li key={label}><a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-muted hover:text-fg"><I size={18} className="text-accent" aria-hidden />{label}</a></li>
        ))}
      </ul>
    </Section>
  );
}
