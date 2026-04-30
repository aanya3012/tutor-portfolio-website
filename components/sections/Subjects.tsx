"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { tutorData } from "@/data/tutorData";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { Card } from "@/components/ui/Card";

export function Subjects() {
  const { subjects } = tutorData;

  return (
    <section id="subjects" className="section-spacing">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp} className="mx-auto max-w-3xl text-center">
          <p className="section-eyebrow">{subjects.eyebrow}</p>
          <h2 className="section-title">{subjects.title}</h2>
        </motion.div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={staggerContainer} className="mt-10 grid gap-5 md:grid-cols-2">
          {subjects.cards.map((subject) => (
            <motion.div key={subject.title} variants={fadeUp}>
              <Card className="h-full overflow-hidden p-0">
                <div className={`h-2 bg-gradient-to-r ${subject.accent}`} />
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-ink">{subject.title}</h3>
                  <p className="mt-2 text-sm font-semibold text-brand-700">{subject.levels}</p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {subject.topics.map((topic) => (
                      <div key={topic} className="flex items-center gap-2 text-sm font-medium text-muted">
                        <CheckCircle2 className="h-4 w-4 text-brand-600" aria-hidden />
                        {topic}
                      </div>
                    ))}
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
