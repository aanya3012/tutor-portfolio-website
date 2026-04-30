"use client";

import { motion } from "framer-motion";
import { tutorData } from "@/data/tutorData";
import { fadeUp, scaleIn, staggerContainer } from "@/lib/animations";
import { Card } from "@/components/ui/Card";

export function Qualifications() {
  const { qualifications } = tutorData;

  return (
    <section id="qualifications" className="section-spacing bg-brand-50/55">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp} className="max-w-3xl">
          <p className="section-eyebrow">{qualifications.eyebrow}</p>
          <h2 className="section-title">{qualifications.title}</h2>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={staggerContainer} className="mt-10 grid gap-5 md:grid-cols-3">
          {qualifications.metrics.map((metric) => (
            <motion.div key={metric.label} variants={scaleIn}>
              <Card className="h-full">
                <metric.icon className="h-7 w-7 text-brand-600" aria-hidden />
                <div className="mt-5 text-4xl font-bold text-ink">{metric.value}</div>
                <p className="mt-2 text-sm font-semibold text-muted">{metric.label}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={staggerContainer} className="relative mt-12 space-y-5 before:absolute before:left-4 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-brand-100 md:before:left-1/2">
          {qualifications.items.map((item, index) => (
            <motion.div key={`${item.year}-${item.title}`} variants={fadeUp} className={`relative grid gap-5 md:grid-cols-2 ${index % 2 === 1 ? "md:[&>div]:col-start-2" : ""}`}>
              <div className="ml-10 md:ml-0">
                <Card className="h-full">
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-brand-600 px-3 py-1 text-xs font-bold uppercase tracking-normal text-white">{item.year}</span>
                    <span className="text-xs font-bold uppercase tracking-normal text-brand-700">{item.type}</span>
                  </div>
                  <h3 className="text-xl font-bold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-muted">{item.institution}</p>
                  <p className="mt-4 text-sm leading-7 text-muted">{item.detail}</p>
                </Card>
              </div>
              <span className="absolute left-2 top-6 h-5 w-5 rounded-full border-4 border-white bg-brand-600 shadow-md md:left-1/2 md:-translate-x-1/2" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
