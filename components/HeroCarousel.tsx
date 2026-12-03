"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/fabrics";

export function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[index];

  return (
    <section className="relative w-full min-h-[68vh] max-h-[680px] bg-[#1D1A17] text-[#F6F3EE] overflow-hidden flex items-center">
      {HERO_SLIDES.map((slide, i) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === index ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1D1A17]/85 via-[#1D1A17]/45 to-transparent" />
        </div>
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-16 w-full">
        <div className="max-w-xl">
          <p className="text-[11px] tracking-[0.28em] uppercase text-[#C59B5F] mb-4">
            {current.eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.1] font-normal mb-5">
            {current.title}
          </h1>
          <p className="text-sm sm:text-base text-[#F6F3EE]/85 font-light leading-relaxed mb-8">
            {current.subtitle}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={current.ctaHref}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#7A203B] text-[#F6F3EE] text-xs tracking-[0.2em] uppercase hover:bg-[#61182E] transition-colors"
            >
              {current.ctaLabel}
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#mary-design"
              className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#F6F3EE]/35 text-xs tracking-[0.2em] uppercase hover:border-[#F6F3EE] transition-colors"
            >
              Voir Mary Design
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-6 z-20 flex items-center gap-3">
        <button
          type="button"
          onClick={() =>
            setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
          }
          aria-label="Précédent"
          className="w-9 h-9 border border-[#F6F3EE]/30 flex items-center justify-center hover:bg-[#F6F3EE]/10"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => setIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
          aria-label="Suivant"
          className="w-9 h-9 border border-[#F6F3EE]/30 flex items-center justify-center hover:bg-[#F6F3EE]/10"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}