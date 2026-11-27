"use client";

import { Github, Linkedin, Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import { Reveal, trackPointer } from "@/components/reveal";

const contactLinks = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    href: "https://wa.me/59898190178",
    text: "+598 98 190 178",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:mariano.bastarreix@gmail.com",
    text: "mariano.bastarreix@gmail.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mariano-bastarreix/",
    text: "/in/mariano-bastarreix",
  },
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/MarianoBB1988?tab=stars",
    text: "/MarianoBB1988",
  },
];

export function ContactSection() {
  return (
    <>
      <section id="contacto" className="relative overflow-hidden px-6 py-[120px] md:px-10">
        <div className="atmosphere pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-[1440px]">
          <Reveal className="mx-auto max-w-[760px] text-center">
            <p className="eyebrow">Contacto</p>
            <h2 className="display mt-8 text-platinum text-balance">Trabajemos juntos</h2>
            <p className="mx-auto mt-8 max-w-[560px] text-base leading-[1.5] text-silver">
              Si tienes un proyecto en mente, trabajas en el ámbito odontológico y
              te interesa DentalDoc, o simplemente quieres conectar, estoy
              disponible para conversar.
            </p>
            <a
              href="https://wa.me/59898190178?text=Hola%20Mariano,%20vi%20tu%20portfolio%20y%20me%20gustaría%20contactarte."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-aurora mt-12"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              Enviar mensaje por WhatsApp
            </a>
          </Reveal>

          <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactLinks.map((link, i) => (
              <Reveal key={link.label} delay={i * 80} className="h-full">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onPointerMove={trackPointer}
                  className="surface-card group flex h-full flex-col p-9"
                >
                  <div className="mb-10 flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-[6px] bg-abyss/60 text-mist transition-colors duration-300 group-hover:text-[#cbfffc]">
                      <link.icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <span className="arrow-btn">
                      <ArrowUpRight strokeWidth={1.5} />
                    </span>
                  </div>
                  <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-silver">{link.label}</p>
                  <p className="mt-2 break-all text-base text-platinum">{link.text}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-deep px-6 py-[120px] md:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-[clamp(2.2rem,1.5rem+3vw,4rem)] font-medium leading-none tracking-[-0.046em] text-platinum">
              Mariano Bastarreix
            </p>
            <p className="mt-4 text-[12px] uppercase tracking-[0.12em] text-silver">
              Desarrollador Full Stack · Uruguay
            </p>
          </div>
          <div className="flex flex-col gap-2 text-[12px] uppercase tracking-[0.12em] text-silver md:items-end">
            <p>© {new Date().getFullYear()} Mariano Bastarreix</p>
            <p>Desarrollado con Next.js y React</p>
          </div>
        </div>
      </footer>
    </>
  );
}
