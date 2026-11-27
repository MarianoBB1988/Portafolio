"use client";

import avatar from "@/public/avatar.jpg";
import avatarHover from "@/public/avatar-hover.jpg";
import { Reveal } from "@/components/reveal";
import { CountUp } from "@/components/count-up";
import { skillGroups } from "@/components/skills-section";

const stats: { value: number; label: string; suffix?: string }[] = [
  { value: new Date().getFullYear() - 2008, label: "Años en IT y desarrollo" },
  { value: new Date().getFullYear() - 2012, label: "Años de docencia técnica" },
  { value: 20, suffix: "+", label: "Proyectos" },
  { value: skillGroups.reduce((acc, g) => acc + g.skills.length, 0), label: "Tecnologías" },
];

const techs = [
  "React / JavaScript",
  "PHP / .NET",
  "MySQL / SQL Server",
  "DICOM / CornerstoneJS",
  "APIs REST",
  "WebSockets",
];

export function AboutSection() {
  return (
    <section id="sobre-mi" className="px-6 py-[120px] md:px-10">
      <div className="mx-auto max-w-[1440px]">
        <Reveal className="mb-16">
          <p className="eyebrow">Sobre mí</p>
          <h2 className="heading-lg mt-6 text-platinum">Mi trayectoria</h2>
        </Reveal>

        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-20">
          <Reveal>
            <div className="group w-full max-w-[340px]">
              <div className="relative aspect-square rounded-full p-[3px]">
                {/* Aro luminoso fino que gira al pasar el mouse (sólo alrededor de la foto) */}
                <div className="pointer-events-none absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#00827c,#cbfffc,#fad1ff,#00827c)] opacity-0 transition-[opacity,transform] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-180 group-hover:opacity-90" />
                <div className="relative h-full w-full overflow-hidden rounded-full bg-kelp">
                  {/* Foto fija */}
                  <img
                    src={avatar.src}
                    alt="Mariano Bastarreix"
                    className="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:opacity-0"
                  />
                  {/* Foto que aparece al pasar el mouse */}
                  <img
                    src={avatarHover.src}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:opacity-100"
                  />
                </div>
              </div>
              <div className="pt-8 text-center">
                <p className="text-[20px] font-medium tracking-[-0.02em] text-platinum">Mariano Bastarreix</p>
                <p className="mt-1 text-[12px] uppercase tracking-[0.12em] text-silver">
                  Analista Programador · Full Stack
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="max-w-[640px] space-y-6">
            <p className="text-[24px] leading-[1.3] tracking-[-0.02em] text-mist">
              Analista programador con experiencia en{" "}
              <span className="text-platinum">desarrollo full stack</span> y
              docencia. Fuerte base en sistemas, bases de datos y arquitectura de
              software, con foco en soluciones prácticas y mejora continua.
            </p>
            <p className="text-base leading-[1.5] text-silver">
              Mi enfoque combina habilidades técnicas sólidas con una pasión por
              crear herramientas que realmente resuelvan problemas. Desde{" "}
              <span className="text-mist">aplicaciones web escalables</span> hasta{" "}
              <span className="text-mist">sistemas inteligentes</span> de
              procesamiento de datos, busco siempre la excelencia en cada proyecto.
            </p>
            <p className="text-base leading-[1.5] text-silver">
              Actualmente enfocado en el desarrollo de{" "}
              <span className="text-mist">DentalDoc</span>, un sistema de Historia
              Clínica Electrónica Odontológica con integración de visor DICOM,
              análisis de imágenes con IA, y automatización de comunicaciones.
            </p>
            <div className="pt-6">
              <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.12em] text-mist">
                Tecnologías frecuentes
              </p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {techs.map((tech) => (
                  <li
                    key={tech}
                    className="group flex items-center gap-3 rounded-[6px] bg-kelp/50 px-4 py-3 text-sm text-silver transition-colors duration-300 hover:bg-kelp hover:text-platinum"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-teal transition-colors duration-300 group-hover:bg-[#cbfffc]" />
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Estadísticas */}
        <div className="mt-[120px] grid grid-cols-2 gap-x-8 gap-y-14 border-t border-white/[0.08] pt-16 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100}>
              <p className="stat-number">
                <CountUp value={s.value} />
                {s.suffix}
              </p>
              <p className="stat-label">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
