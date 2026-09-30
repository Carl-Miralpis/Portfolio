"use client";
import { MotionConfig, motion, type Variants } from "framer-motion";
export const spring = { type: "spring", stiffness: 260, damping: 26 } as const;
export const snappy = { type: "spring", stiffness: 500, damping: 30 } as const;
export const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
export const rise: Variants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: spring } };
export default function Motion({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
export function Section({ id, title, src, children }: { id: string; title: string; src?: string; children: React.ReactNode }) {
  return (
    <section id={id} data-src={src} className="relative scroll-mt-16 border-t border-line py-24 md:py-32">
      <motion.div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-12" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
        <motion.h2 variants={rise} className="mb-12 font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl">{title}</motion.h2>
        {children}
      </motion.div>
    </section>
  );
}
