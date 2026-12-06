"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { MARY_DESIGN_URL } from "@/data/fabrics";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F6F3EE]/95 backdrop-blur-md border-b border-[#1D1A17]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3.5 group" aria-label="Beit Argaman · Shilo — accueil">
          {/* Emblème Woven Shin (remplace l'ancien carré « BA ») */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-woven-shin.svg"
            alt=""
            className="w-11 h-11 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5"
          />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-base sm:text-lg tracking-[0.2em] text-[#1D1A17] uppercase">
              Beit Argaman <span className="text-[#7A203B]">•</span> Shilo
            </span>
            <span className="text-[10px] tracking-[0.28em] text-[#8A8178] uppercase mt-1.5">
              Maison de tissus
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-xs tracking-[0.18em] uppercase text-[#1D1A17]/80">
          <a href="#catalogue" className="hover:text-[#7A203B] transition-colors">
            Nos Tissus
          </a>
          <a href="#maison" className="hover:text-[#7A203B] transition-colors">
            La Maison
          </a>
          <a href="#mary-design" className="hover:text-[#7A203B] transition-colors">
            Sur-Mesure
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={MARY_DESIGN_URL}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 border border-[#1D1A17]/20 text-[11px] tracking-[0.18em] uppercase text-[#1D1A17] hover:border-[#7A203B] hover:text-[#7A203B] transition-colors"
          >
            Mary Design
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Ouvrir le menu"
            className="md:hidden p-2 text-[#1D1A17]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#F6F3EE] border-b border-[#1D1A17]/10 px-6 py-6 flex flex-col gap-4 text-xs tracking-[0.2em] uppercase">
          <a href="#catalogue" onClick={() => setMobileOpen(false)} className="py-2">
            Nos Tissus
          </a>
          <a href="#maison" onClick={() => setMobileOpen(false)} className="py-2">
            La Maison
          </a>
          <a href="#mary-design" onClick={() => setMobileOpen(false)} className="py-2">
            Sur-Mesure
          </a>
          <a
            href={MARY_DESIGN_URL}
            onClick={() => setMobileOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 py-3 bg-[#7A203B] text-[#F6F3EE]"
          >
            Découvrir Mary Design
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}
