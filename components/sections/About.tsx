"use client";

import { motion } from "framer-motion";
import { tutorData } from "@/data/tutorData";
import { fadeUp, slideInLeft, staggerContainer } from "@/lib/animations";
import { Card } from "@/components/ui/Card";

export function About() {
  const { about } = tutorData;

  return (
    <section id="about" className="section-spacing">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={slideInLeft}>
          <p className="section-eyebrow">{about.eyebrow}</p>
          <h2 className="section-title">{about.title}</h2>
          <div className="mt-6 space-y-5 text-base leading-8 text-muted">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </motion.div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={staggerContainer} className="grid gap-4">
          {about.principles.map((principle) => (
            <motion.div key={principle.title} variants={fadeUp}>
              <Card>
                <div className="flex gap-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600">
                    <principle.icon className="h-6 w-6" aria-hidden />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-ink">{principle.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-muted">{principle.text}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
