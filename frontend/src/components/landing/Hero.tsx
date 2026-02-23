"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth-context";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export function Hero() {
  const { isAuthenticated, isLoading } = useAuth();

  const scrollToFeatures = () => {
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[85vh] flex flex-col items-center justify-center overflow-hidden px-4">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/80 via-white to-white" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(238_69%_95%),transparent)]" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200/60 to-transparent" />

      <motion.div
        className="relative z-10 mx-auto max-w-4xl text-center"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.h1
          variants={item}
          className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Tailor your resume for every job in{" "}
          <span className="text-brand">60 seconds</span>
        </motion.h1>
        <motion.p
          variants={item}
          className="mt-6 text-lg text-slate-600 sm:text-xl max-w-2xl mx-auto"
        >
          AI-powered resume tailoring + job tracking for new grads
        </motion.p>
        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          {!isLoading && (
            <>
              {isAuthenticated ? (
                <Button
                  asChild
                  size="lg"
                  className="h-12 px-8 text-base bg-brand hover:bg-brand/90 text-white shadow-lg shadow-brand/25 transition-all duration-200 hover:scale-[1.02] hover:shadow-xl hover:shadow-brand/30"
                >
                  <Link href="/dashboard">Go to dashboard</Link>
                </Button>
              ) : (
                <Button
                  asChild
                  size="lg"
                  className="h-12 px-8 text-base bg-brand hover:bg-brand/90 text-white shadow-lg shadow-brand/25 transition-all duration-200 hover:scale-[1.05] hover:shadow-xl hover:shadow-brand/30"
                >
                  <Link href="/login">Get Started Free</Link>
                </Button>
              )}
              <Button
                variant="outline"
                size="lg"
                className="h-12 px-8 text-base border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400"
                onClick={scrollToFeatures}
              >
                Watch demo
              </Button>
            </>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}
