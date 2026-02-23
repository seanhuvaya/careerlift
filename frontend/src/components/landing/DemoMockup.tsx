"use client";

import { motion } from "framer-motion";

const steps = [
  { label: "Base resume", sub: "Upload or build" },
  { label: "Tailor", sub: "AI matches job" },
  { label: "Result", sub: "ATS-ready" },
];

export function DemoMockup() {
  return (
    <motion.section
      className="relative py-24 overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      {/* Gradient wave background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50/50 to-white" />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background: "radial-gradient(circle at 30% 50%, hsl(238 69% 95%) 0%, transparent 50%), radial-gradient(circle at 70% 50%, hsl(200 80% 95%) 0%, transparent 50%)",
          backgroundSize: "200% 200%",
          animation: "gradient-shift 8s ease infinite",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-4">
        <motion.h2
          className="text-center text-3xl font-bold text-slate-900 sm:text-4xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          See it in action
        </motion.h2>
        <motion.p
          className="mx-auto mt-3 max-w-xl text-center text-slate-600"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          Stepper → tailor → result. One flow, 60 seconds.
        </motion.p>

        {/* Laptop frame with floating content */}
        <motion.div
          className="mx-auto mt-12 max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <motion.div
            className="rounded-xl border border-slate-200/80 bg-white shadow-2xl shadow-slate-200/50 overflow-hidden"
            animate={{ y: [0, -10, 0] }}
            transition={{ y: { duration: 3, repeat: Infinity, ease: "easeInOut" } }}
          >
            {/* Browser chrome */}
            <div className="flex items-center gap-2 border-b border-slate-200/80 bg-slate-50/80 px-4 py-3">
              <div className="flex gap-1.5">
                <div className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <div className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <div className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              </div>
              <div className="flex-1 rounded-md bg-white border border-slate-200/80 px-3 py-1.5 text-xs text-slate-400 mx-4">
                careerlift.app/builder
              </div>
            </div>
            {/* Inner content: stepper mock */}
            <div className="flex items-stretch min-h-[280px]">
              {/* Stepper sidebar */}
              <div className="w-32 shrink-0 border-r border-slate-100 bg-slate-50/50 p-4">
                {steps.map((s, i) => (
                  <div key={s.label} className="flex items-center gap-2 py-2">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-[10px] font-medium text-white">
                      {i + 1}
                    </div>
                    <span className="text-xs font-medium text-slate-700">{s.label}</span>
                  </div>
                ))}
              </div>
              {/* Main content area */}
              <div className="flex-1 p-6">
                <div className="h-4 w-32 rounded bg-slate-200/80 mb-4" />
                <div className="space-y-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-3 rounded bg-slate-100" style={{ width: `${60 + i * 15}%` }} />
                  ))}
                </div>
                <div className="mt-6 flex gap-2">
                  <div className="h-9 w-24 rounded-lg bg-brand/20" />
                  <div className="h-9 w-24 rounded-lg border border-slate-200" />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
