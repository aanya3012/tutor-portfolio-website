"use client";

import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { tutorData } from "@/data/tutorData";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const { scrollYProgress } = useScroll();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    window.history.scrollRestoration = "manual";

    if (!window.location.hash || window.location.hash === "#home") {
      const resetScroll = () => window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      resetScroll();
      window.requestAnimationFrame(resetScroll);
    }
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/60 bg-white/76 backdrop-blur-xl">
      <motion.div className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand-600" style={{ scaleX: scrollYProgress }} />
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8" aria-label="Primary">
        <a href="#home" className="text-base font-extrabold text-ink">
          {tutorData.site.name}
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {tutorData.nav.map((item) => (
            <a key={item.href} href={item.href} className="rounded-lg px-4 py-2 text-sm font-semibold text-muted transition hover:bg-brand-50 hover:text-brand-700">
              {item.label}
            </a>
          ))}
        </div>
        <div className="hidden md:block">
          <Button href={tutorData.cta.primaryHref} className="min-h-10 px-4 py-2">
            {tutorData.cta.primary}
          </Button>
        </div>
        <button type="button" className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-ink md:hidden" onClick={() => setOpen((current) => !current)} aria-expanded={open} aria-label="Toggle navigation">
          {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
        </button>
      </nav>
      {open ? (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="border-t border-slate-100 bg-white px-5 py-4 md:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {tutorData.nav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-lg px-4 py-3 text-sm font-semibold text-ink hover:bg-brand-50">
                {item.label}
              </a>
            ))}
            <Button href={tutorData.cta.primaryHref} className="mt-2" onClick={() => setOpen(false)}>
              {tutorData.cta.primary}
            </Button>
          </div>
        </motion.div>
      ) : null}
    </header>
  );
}
