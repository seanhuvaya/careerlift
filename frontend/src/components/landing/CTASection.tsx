"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth-context";

const TARGET = 10000;
const DURATION = 2000;
const INTERVAL = 40;

function useCountUp(trigger: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    const step = TARGET / (DURATION / INTERVAL);
    let current = 0;
    const id = setInterval(() => {
      current += step;
      if (current >= TARGET) {
        setCount(TARGET);
        clearInterval(id);
      } else {
        setCount(Math.floor(current));
      }
    }, INTERVAL);
    return () => clearInterval(id);
  }, [trigger]);
  return count;
}

export function CTASection() {
  const { isAuthenticated, isLoading } = useAuth();
  const [refVisible, setRefVisible] = useState(false);
  const count = useCountUp(refVisible);

  return (
    <motion.section
      className="relative py-28 px-4"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      onViewportEnter={() => setRefVisible(true)}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-brand/10 via-brand/5 to-slate-100/80" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_100%,hsl(238_69%_90%_/_.4),transparent)]" />

      <div className="relative mx-auto max-w-3xl text-center">
        <motion.h2
          className="text-3xl font-bold text-slate-900 sm:text-4xl md:text-5xl"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Ready to land your first role?
        </motion.h2>
        <motion.p
          className="mt-4 text-lg text-slate-600"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Join{" "}
          <span className="font-semibold text-brand tabular-nums">
            {count.toLocaleString()}+
          </span>{" "}
          new grads already tailoring with Careerlift.
        </motion.p>
        {!isLoading && (
          <motion.div
            className="mt-10"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {isAuthenticated ? (
              <Button
                asChild
                size="lg"
                className="h-14 px-10 text-lg bg-brand hover:bg-brand/90 text-white shadow-xl shadow-brand/25 hover:scale-[1.02] hover:shadow-2xl hover:shadow-brand/30 transition-all duration-200"
              >
                <Link href="/dashboard">Go to dashboard</Link>
              </Button>
            ) : (
              <Button
                asChild
                size="lg"
                className="h-14 px-10 text-lg bg-brand hover:bg-brand/90 text-white shadow-xl shadow-brand/25 hover:scale-[1.05] hover:shadow-2xl hover:shadow-brand/30 transition-all duration-200"
              >
                <Link href="/login">Sign in with Google</Link>
              </Button>
            )}
          </motion.div>
        )}
      </div>
    </motion.section>
  );
}
