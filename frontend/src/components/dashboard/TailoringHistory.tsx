"use client";

import { motion } from "framer-motion";
import { History } from "lucide-react";

export function TailoringHistory() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-lg border border-dashed border-slate-200 bg-slate-50/50 py-12 text-center"
    >
      <History className="mx-auto h-10 w-10 text-slate-400" />
      <p className="mt-2 font-medium text-slate-700">Tailoring history</p>
      <p className="text-sm text-slate-500">
        Past tailoring runs will appear here. Use &quot;Tailor now&quot; or tailor from a job to get started.
      </p>
    </motion.div>
  );
}
