"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Upload, Wand2, TrendingUp } from "lucide-react";

const steps = [
  { icon: Upload, label: "Upload or build", sub: "One base resume, many roles", count: 1 },
  { icon: Wand2, label: "Tailor in one click", sub: "AI matches keywords", count: 60 },
  { icon: TrendingUp, label: "Track & apply", sub: "Pipeline from offer", count: 3 },
];

function useCountUp(end: number, duration: number, trigger: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start: number;
    const step = (t: number) => {
      if (!start) start = t;
      const progress = Math.min((t - start) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, trigger]);
  return count;
}

function Step({
  icon: Icon,
  label,
  sub,
  index,
  inView,
}: {
  icon: typeof Upload;
  label: string;
  sub: string;
  index: number;
  inView: boolean;
}) {
  const count = useCountUp(index === 0 ? 1 : index === 1 ? 60 : 3, 1200, inView);

  return (
    <div className="relative flex flex-1 flex-col items-center text-center">
      <motion.div
        className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-slate-200 bg-white text-slate-700 shadow-sm"
        initial={false}
        animate={{ scale: inView ? 1 : 0.8 }}
        whileHover={{ scale: 1.08 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <Icon className="h-6 w-6" />
      </motion.div>
      <div className="mt-4">
        <p className="text-2xl font-bold text-brand tabular-nums">{index === 1 ? `${count}s` : index === 2 ? `${count}+` : count}</p>
        <p className="mt-1 font-semibold text-slate-900">{label}</p>
        <p className="text-sm text-slate-500">{sub}</p>
      </div>
    </div>
  );
}

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.section
      ref={ref}
      className="py-24 px-4"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
    >
      <div className="mx-auto max-w-4xl">
        <motion.h2
          className="text-center text-3xl font-bold text-slate-900 sm:text-4xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          How it works
        </motion.h2>
        <motion.p
          className="mx-auto mt-3 max-w-lg text-center text-slate-600"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Three steps from base resume to tailored application.
        </motion.p>

        <div className="relative mt-16 grid grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-8">
          {/* Connecting line (draws left→right when in view) */}
          <div className="absolute left-[16.666%] right-[16.666%] top-7 hidden h-0.5 overflow-hidden sm:block">
            <div className="h-full w-full bg-slate-200" />
            <motion.div
              className="absolute inset-y-0 left-0 bg-brand"
              initial={{ width: "0%" }}
              animate={inView ? { width: "100%" } : { width: "0%" }}
              transition={{ duration: 1, ease: [0.21, 0.47, 0.32, 0.98] }}
            />
          </div>
          {steps.map((step, index) => (
            <Step
              key={step.label}
              icon={step.icon}
              label={step.label}
              sub={step.sub}
              index={index}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
