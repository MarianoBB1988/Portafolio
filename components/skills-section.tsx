"use client";

import type { ComponentType } from "react";
import {
  Code2, Database, Server, Lightbulb, Network, Terminal, ShieldCheck, Cloud,
  Plug, Zap, ScanLine, ImageIcon, BrainCircuit, Sparkles, Wrench, Cable,
  KeyRound, Flame, Bug, Radar, HardDrive,
  type LucideIcon,
} from "lucide-react";
import {
  SiReact, SiJavascript, SiTypescript, SiHtml5, SiCss, SiTailwindcss,
  SiPhp, SiDotnet, SiNodedotjs, SiMysql, SiPostgresql,
  SiFortinet, SiLinux, SiGnubash, SiWireshark, SiMetasploit,
} from "react-icons/si";
import { FaJava, FaAws, FaWindows } from "react-icons/fa";
import { Reveal, trackPointer } from "@/components/reveal";

type IconType = ComponentType<{ className?: string; strokeWidth?: number }>;

type Skill = {
  name: string;
  icon: IconType;
  /** Color de marca que aparece al pasar el mouse. */
  brand?: string;
};

type SkillGroup = {
  category: string;
  icon: LucideIcon;
  skills: Skill[];
  /** Si existe, se muestra como etiqueta (ej. "En formación"). */
  status?: string;
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    icon: Code2,
    skills: [
      { name: "React", icon: SiReact, brand: "#61DAFB" },
      { name: "JavaScript", icon: SiJavascript, brand: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, brand: "#3178C6" },
      { name: "HTML", icon: SiHtml5, brand: "#E34F26" },
      { name: "CSS", icon: SiCss, brand: "#2965F1" },
      { name: "Tailwind", icon: SiTailwindcss, brand: "#06B6D4" },
    ],
  },
  {
    category: "Backend",
    icon: Server,
    skills: [
      { name: "PHP", icon: SiPhp, brand: "#8892BF" },
      { name: "Java", icon: FaJava, brand: "#ED8B00" },
      { name: ".NET", icon: SiDotnet, brand: "#9B7BF7" },
      { name: "Node.js", icon: SiNodedotjs, brand: "#5FA04E" },
      { name: "APIs REST", icon: Plug },
      { name: "WebSockets", icon: Zap },
    ],
  },
  {
    category: "Bases de datos",
    icon: Database,
    skills: [
      { name: "MySQL", icon: SiMysql, brand: "#4479A1" },
      { name: "SQL Server", icon: Database, brand: "#CC2927" },
      { name: "PostgreSQL", icon: SiPostgresql, brand: "#4169E1" },
    ],
  },
  {
    category: "Especialidades",
    icon: Lightbulb,
    skills: [
      { name: "DICOM", icon: ScanLine },
      { name: "Imágenes", icon: ImageIcon },
      { name: "Sistemas inteligentes", icon: BrainCircuit },
      { name: "Integración IA", icon: Sparkles },
    ],
  },
  {
    category: "Infraestructura y redes",
    icon: Network,
    skills: [
      { name: "Soporte IT", icon: Wrench },
      { name: "Redes", icon: Network },
      { name: "Cableado", icon: Cable },
      { name: "Active Directory", icon: FaWindows, brand: "#0078D4" },
      { name: "Fortinet", icon: SiFortinet, brand: "#EE3124" },
    ],
  },
  {
    category: "Linux y servidores",
    icon: Terminal,
    skills: [
      { name: "Linux", icon: SiLinux, brand: "#FCC624" },
      { name: "Servidores", icon: HardDrive },
      { name: "SSH", icon: KeyRound },
      { name: "Bash", icon: SiGnubash, brand: "#4EAA25" },
      { name: "IPFire", icon: Flame, brand: "#E8431B" },
    ],
  },
  {
    category: "Ciberseguridad",
    icon: ShieldCheck,
    skills: [
      { name: "Pentesting", icon: Bug },
      { name: "Nmap", icon: Radar },
      { name: "Metasploit", icon: SiMetasploit, brand: "#2596CD" },
      { name: "Wireshark", icon: SiWireshark, brand: "#1679A7" },
    ],
  },
  {
    category: "Cloud",
    icon: Cloud,
    skills: [{ name: "AWS", icon: FaAws, brand: "#FF9900" }],
    status: "En formación",
  },
];

export function SkillsSection() {
  return (
    <section id="habilidades" className="px-6 py-[120px] md:px-10">
      <div className="recessed-card mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-[120px]">
        <Reveal className="mb-16 max-w-[600px]">
          <p className="eyebrow">Habilidades</p>
          <h2 className="heading-lg mt-6 text-platinum">Stack tecnológico</h2>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group, i) => {
            const GroupIcon = group.icon;
            return (
              <Reveal key={group.category} delay={i * 90} className="h-full">
                <div
                  onPointerMove={trackPointer}
                  className={`surface-card group h-full p-8 ${group.status ? "is-learning" : ""}`}
                >
                  <div className="mb-8 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <GroupIcon className="h-4 w-4 text-silver" strokeWidth={1.5} />
                      <h3 className="text-[12px] font-medium uppercase tracking-[0.12em] text-mist">
                        {group.category}
                      </h3>
                    </div>
                    {group.status && (
                      <span className="learning-pill inline-flex shrink-0 items-center gap-2 rounded-[6px] px-2.5 py-1 text-[10px] uppercase tracking-[0.15em]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#fad1ff] [animation:pulse-glow_2.8s_ease-in-out_infinite]" />
                        {group.status}
                      </span>
                    )}
                  </div>

                  <ul className="grid grid-cols-3 gap-x-2 gap-y-6">
                    {group.skills.map(({ name, icon: Icon, brand }) => (
                      <li
                        key={name}
                        className="skill-logo"
                        style={{ "--brand": brand ?? "#cbfffc" } as React.CSSProperties}
                      >
                        <Icon className="skill-logo-icon" strokeWidth={1.5} />
                        <span className="skill-logo-name">{name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
