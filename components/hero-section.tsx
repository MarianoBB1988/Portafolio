"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { BinaryLens } from "@/components/binary-lens";

export function HeroSection() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero-depths relative min-h-[100svh] flex items-center justify-center overflow-hidden px-6 pt-28 pb-36">
      {/* Fondo propio del banner */}
      <BinaryLens className="pointer-events-none absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#000c0b] via-[#000c0b]/80 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-abyss" />

      <div className="relative z-10 mx-auto flex max-w-[860px] flex-col items-center text-center">
        <p className="eyebrow hero-in" style={{ "--d": "100ms" } as React.CSSProperties}>
          Desarrollador Full Stack
        </p>
        <h1
          className="display hero-in mt-8 text-platinum text-balance"
          style={{ "--d": "250ms" } as React.CSSProperties}
        >
          Mariano Bastarreix
        </h1>
        <h2
          className="hero-in mt-6 text-[clamp(1.25rem,0.9rem+1.4vw,1.9rem)] leading-[1.3] tracking-[-0.02em] text-silver text-balance"
          style={{ "--d": "400ms" } as React.CSSProperties}
        >
          Aplicaciones web y sistemas inteligentes
        </h2>
        <p
          className="hero-in mt-8 max-w-[560px] text-base leading-[1.5] text-silver"
          style={{ "--d": "550ms" } as React.CSSProperties}
        >
          Experiencia en desarrollo backend y frontend, enfocado en la creación
          de aplicaciones web escalables y herramientas inteligentes que integran
          procesamiento de datos y automatización.
        </p>
        <div
          className="hero-in mt-12 flex flex-wrap items-center justify-center gap-3"
          style={{ "--d": "700ms" } as React.CSSProperties}
        >
          <button className="btn-aurora" onClick={() => scrollToSection("proyectos")}>
            Ver proyectos
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
          <button className="btn-kelp" onClick={() => scrollToSection("contacto")}>
            Contacto
          </button>
        </div>
      </div>

      {/* Indicador de scroll */}
      <button
        onClick={() => scrollToSection("proyectos")}
        className="hero-in group absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-[10px] uppercase tracking-[0.15em] text-silver hover:text-platinum transition-colors"
        style={{ "--d": "1000ms" } as React.CSSProperties}
        aria-label="Bajar a proyectos"
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-white/10">
          <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent to-[#cbfffc]" />
        </span>
        <ArrowDown className="sr-only" />
      </button>
    </section>
  );
}
