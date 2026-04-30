"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { tutorData } from "@/data/tutorData";
import { fadeUp } from "@/lib/animations";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function Testimonials() {
  const { testimonials } = tutorData;
  const [active, setActive] = useState(0);
  const review = testimonials.reviews[active];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % testimonials.reviews.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [testimonials.reviews.length]);

  return (
    <section id="testimonials" className="section-spacing overflow-hidden bg-gradient-to-b from-white to-brand-50/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
          <p className="section-eyebrow">{testimonials.eyebrow}</p>
          <h2 className="section-title">{testimonials.title}</h2>
          <div className="mt-8 flex gap-3">
            <Button
              type="button"
              variant="secondary"
              aria-label="Previous testimonial"
              className="h-11 w-11 px-0"
              onClick={() => setActive((current) => (current - 1 + testimonials.reviews.length) % testimonials.reviews.length)}
            >
              <ChevronLeft size={18} aria-hidden />
            </Button>
            <Button
              type="button"
              variant="secondary"
              aria-label="Next testimonial"
              className="h-11 w-11 px-0"
              onClick={() => setActive((current) => (current + 1) % testimonials.reviews.length)}
            >
              <ChevronRight size={18} aria-hidden />
            </Button>
          </div>
        </motion.div>

        <Card interactive={false} className="min-h-[22rem] min-w-0 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={review.name}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.45 }}
              className="flex h-full flex-col justify-between"
            >
              <Quote className="h-10 w-10 text-brand-600" aria-hidden />
              <p className="mt-8 text-xl font-semibold leading-9 text-ink sm:text-2xl sm:leading-10">{review.quote}</p>
              <div className="mt-10 border-t border-slate-100 pt-5">
                <p className="font-bold text-ink">{review.name}</p>
                <p className="mt-1 text-sm font-medium text-muted">{review.role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex gap-2" aria-hidden>
            {testimonials.reviews.map((item, index) => (
              <span key={item.name} className={`h-2 rounded-full transition-all ${index === active ? "w-8 bg-brand-600" : "w-2 bg-brand-100"}`} />
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}
