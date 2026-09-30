"use client";
import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

const glyphs = ["{ }", "</>", "=>", "[ ]", "#", "( )", "&&", "//", "0x", "fn", "<>", "::"];
const items = Array.from({ length: 24 }, (_, i) => ({
  g: glyphs[i % glyphs.length], left: (i * 37 + 11) % 95, top: (i * 53 + 7) % 92, size: 18 + ((i * 7) % 24), layer: i % 2,
  d: 8 + ((i * 5) % 8), delay: -((i * 3) % 10), r: ((i * 13) % 40) - 20, dx: ((i * 17) % 70) - 35, dy: ((i * 29) % 80) - 40,
}));

export default function FloatingSymbols() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 20 }), sy = useSpring(my, { stiffness: 50, damping: 20 });
  const rot = [useTransform(scrollY, (v) => v * 0.006), useTransform(scrollY, (v) => v * -0.009)];
  const px = [useTransform(sx, (v) => v * -14), useTransform(sx, (v) => v * -34)];
  const py = [useTransform(sy, (v) => v * -14), useTransform(sy, (v) => v * -34)];
  useEffect(() => {
    if (reduce) return;
    const move = (e: PointerEvent) => { mx.set(e.clientX / innerWidth - 0.5); my.set(e.clientY / innerHeight - 0.5); };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, mx, my]);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {[0, 1].map((l) => (
        <motion.div key={l} className="absolute inset-0" style={reduce ? undefined : { x: px[l], y: py[l], rotate: rot[l] }}>
          {items.map((it, i) => it.layer === l && (
            <span key={i} className={`drift absolute font-mono text-accent ${i >= 10 ? "hidden md:block" : ""}`}
              style={{ left: `${it.left}%`, top: `${it.top}%`, fontSize: it.size, opacity: l ? 0.13 : 0.08, "--r": `${it.r}deg`, "--dx": `${it.dx}px`, "--dy": `${it.dy}px`, "--d": `${it.d}s`, "--delay": `${it.delay}s` } as React.CSSProperties}>
              {it.g}
            </span>
          ))}
        </motion.div>
      ))}
    </div>
  );
}
