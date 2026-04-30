"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { tutorData } from "@/data/tutorData";
import { accordion, fadeUp, staggerContainer } from "@/lib/animations";

export function FAQ() {
  const { faq } = tutorData;
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section-spacing bg-brand-50/55">
      <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp} className="text-center">
          <p className="section-eyebrow">{faq.eyebrow}</p>
          <h2 className="section-title">{faq.title}</h2>
        </motion.div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={staggerContainer} className="mt-10 space-y-4">
          {faq.items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div key={item.question} variants={fadeUp} className="rounded-lg border border-white/70 bg-white/80 shadow-soft backdrop-blur-xl">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-base font-bold text-ink"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  {item.question}
                  <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }} className="shrink-0 text-brand-600">
                    <ChevronDown size={20} aria-hidden />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div initial="collapsed" animate="open" exit="collapsed" variants={accordion} className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-7 text-muted">{item.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
