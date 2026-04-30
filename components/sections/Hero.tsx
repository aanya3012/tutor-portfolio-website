"use client";

import { ArrowRight, CalendarDays } from "lucide-react";
import { motion } from "framer-motion";
import { tutorData } from "@/data/tutorData";
import { heroText, scaleIn, staggerContainer } from "@/lib/animations";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const { hero, cta } = tutorData;

  return (
    <section id="home" className="relative isolate scroll-mt-24 overflow-hidden pt-24 sm:pt-32 lg:pt-36">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(39,119,216,0.18),transparent_34%),linear-gradient(180deg,#ffffff_0%,#eff8ff_58%,#ffffff_100%)]" />
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 pb-20 sm:px-6 lg:min-h-[calc(100vh-5rem)] lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:px-8">
        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="min-w-0 max-w-3xl">
          <motion.p variants={heroText} className="mb-5 inline-flex rounded-full border border-brand-100 bg-white/80 px-4 py-2 text-sm font-semibold text-brand-700 shadow-sm">
            {hero.eyebrow}
          </motion.p>
          <motion.h1 variants={heroText} className="text-balance text-4xl font-bold leading-[1.08] tracking-normal text-ink sm:text-6xl lg:text-7xl">
            {hero.headline}
          </motion.h1>
          <motion.p variants={heroText} className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            {hero.subheadline}
          </motion.p>
          <motion.div variants={heroText} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={cta.primaryHref}>
              <CalendarDays size={18} aria-hidden />
              {cta.primary}
            </Button>
            <Button href={cta.secondaryHref} variant="secondary">
              {cta.secondary}
              <ArrowRight size={18} aria-hidden />
            </Button>
          </motion.div>
          <motion.div variants={staggerContainer} className="mt-10 grid gap-4 sm:grid-cols-3">
            {hero.stats.map((stat) => (
              <motion.div key={stat.label} variants={scaleIn} className="rounded-lg border border-white/70 bg-white/72 p-4 shadow-soft backdrop-blur-xl">
                <div className="text-3xl font-bold text-brand-700">{stat.value}</div>
                <div className="mt-1 text-sm font-medium text-muted">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={scaleIn} className="relative mx-auto w-full min-w-0 max-w-xl">
          <div className="rounded-[2rem] border border-white/80 bg-white/70 p-4 shadow-glow backdrop-blur-xl">
            <div className="rounded-[1.5rem] bg-gradient-to-br from-brand-600 via-sky-500 to-cyan-400 p-1">
              <div className="rounded-[1.25rem] bg-white p-6 sm:p-8">
                <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
                  <div className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-50 text-2xl font-bold text-brand-700">
                    {tutorData.site.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-ink">{tutorData.site.name}</h2>
                    <p className="mt-1 text-sm font-semibold text-muted">{tutorData.site.title}</p>
                  </div>
                </div>
                <div className="mt-6 space-y-3">
                  {hero.highlights.map((item) => (
                    <div key={item.label} className="flex items-center gap-3 rounded-lg bg-brand-50/80 p-4">
                      <item.icon className="h-5 w-5 text-brand-600" aria-hidden />
                      <span className="text-sm font-semibold text-ink">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
