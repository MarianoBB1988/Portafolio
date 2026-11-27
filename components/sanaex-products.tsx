"use client";

import { FileText, BarChart3, Lightbulb, Github } from "lucide-react";
import { cn } from "@/lib/utils";
import { trackPointer } from "@/components/reveal";

type Product = {
  name: string;
  status: "En producción" | "A demanda" | "En desarrollo";
  area: string;
  image: string;
  imageAlt: string;
  description: string;
  features: string[];
  tech?: string[];
  repoUrl?: string;
  /** Ocupa el ancho completo, con imagen y texto lado a lado. */
  wide?: boolean;
};

const products: Product[] = [
  {
    name: "SanaVet",
    status: "En producción",
    area: "Veterinaria y salud animal",
    image: "/sanaex/sanavet.webp",
    imageAlt: "Captura de pantalla de SanaVet",
    description:
      "Gestión inteligente para veterinarios y todo profesional de la salud veterinaria: historias clínicas, agendas y seguimiento de pacientes en un solo sistema.",
    features: [
      "Historias clínicas digitales y trazables",
      "Agenda y turnos por profesional",
      "Resumido y analizado por SanaIA",
    ],
  },
  {
    name: "SanaFlow",
    status: "En producción",
    area: "Workflow y automatización",
    image: "/sanaex/sanaflow.webp",
    imageAlt: "Captura de pantalla de SanaFlow",
    description:
      "Workflow para controlar y automatizar tareas en cualquier área de la empresa. Se modifica según la necesidad de cada cliente: estudios de diseño, restaurantes, o el área que sea.",
    features: [
      "Flujos configurables por área o equipo",
      "Seguimiento de tareas en tiempo real",
      "Se adapta a cualquier industria",
    ],
  },
  {
    name: "SanaDental",
    status: "En producción",
    area: "Odontología",
    image: "/sanaex/sanadental.webp",
    imageAlt: "Captura de pantalla de SanaDental",
    description:
      "Gestión e historia clínica electrónica, agenda y todo lo necesario para el consultorio odontológico moderno, con SanaIA incorporada desde el primer día.",
    features: [
      "Historia clínica electrónica por paciente",
      "Agenda de consultorio",
      "Odontograma digital por paciente",
    ],
  },
  {
    name: "SanaRX",
    status: "A demanda",
    area: "Imagenología y radiología",
    image: "/sanaex/sanarx.webp",
    imageAlt: "Demo de SanaRX: lista de estudios y recorrido por los cortes de una tomografía",
    description:
      "Servidor PACS con visor de imágenes médicas: almacena radiografías, tomografías y demás estudios de imagenología, y los muestra en un visor web para recorrer cortes, medir y comparar. No viene hosteado: se implementa a pedido, donde lo necesites.",
    features: [
      "Almacenamiento PACS de estudios (RX, TAC, RM, ecografía)",
      "Visor web: cortes, zoom, mediciones y paletas",
      "Disponible a demanda — se solicita e implementa a medida",
    ],
  },
];

const statusStyle: Record<Product["status"], { pill: string; dot: string }> = {
  "En producción": { pill: "bg-abyss/80 text-[#cbfffc]", dot: "bg-[#cbfffc]" },
  "A demanda": { pill: "bg-[#fad1ff]/90 text-abyss", dot: "bg-abyss" },
  "En desarrollo": { pill: "bg-[#cbfffc]/90 text-abyss", dot: "bg-abyss" },
};

const aiCapabilities = [
  { icon: FileText, title: "Resume", text: "Convierte historias clínicas y registros largos en lo esencial, al instante." },
  { icon: BarChart3, title: "Analiza", text: "Cruza datos de agenda, pacientes y tareas para detectar patrones útiles." },
  { icon: Lightbulb, title: "Sugiere decisiones", text: "Propone próximos pasos y prioridades, con vos siempre al mando." },
];

/** Panel desplegable con los productos de SanaEX. Las tarjetas entran escalonadas al abrir. */
export function SanaexProducts({ open }: { open: boolean }) {
  // Entrada escalonada al abrir; al cerrar, todo sale junto
  const stagger = (i: number) => ({
    transitionDelay: open ? `${180 + i * 110}ms` : "0ms",
  });
  const enter = cn(
    "transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
    open ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-6 blur-[4px]"
  );

  return (
    <div
      id="sanaex-productos"
      className={cn(
        "grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
      )}
      aria-hidden={!open}
      inert={!open}
    >
      <div className="overflow-hidden">
        <div className="pt-10">
          <div className={cn("mb-8 max-w-[680px]", enter)} style={stagger(0)}>
            <p className="eyebrow">Productos</p>
            <h4 className="mt-5 text-[clamp(1.5rem,1.1rem+1.3vw,2.1rem)] font-medium leading-[1.1] tracking-[-0.03em] text-platinum">
              Un sistema para cada operación clínica y de negocio
            </h4>
            <p className="mt-4 text-base leading-[1.5] text-silver">
              Cuatro productos, una misma base: historias clínicas o registros, agendas,
              imagenología y una capa de inteligencia artificial que ordena todo lo demás.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {products.map((p, i) => {
              const st = statusStyle[p.status];
              return (
                <article
                  key={p.name}
                  onPointerMove={trackPointer}
                  className={cn(
                    "product-card group/product",
                    p.wide && "md:col-span-2 md:grid md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:items-center",
                    enter
                  )}
                  style={stagger(i + 1)}
                >
                  <div className="relative aspect-[16/8] overflow-hidden rounded-[10px] bg-abyss">
                    <img
                      src={p.image}
                      alt={p.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/product:scale-[1.04]"
                    />
                    <span
                      className={cn(
                        "absolute left-3 top-3 inline-flex items-center gap-2 rounded-[6px] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.15em] backdrop-blur-md",
                        st.pill
                      )}
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-full [animation:pulse-glow_2.8s_ease-in-out_infinite]", st.dot)} />
                      {p.status}
                    </span>
                  </div>
                  <div className="p-6 md:p-7">
                    <p className="text-[10px] uppercase tracking-[0.15em] text-silver">{p.area}</p>
                    <h5 className="mt-2 text-[24px] font-medium leading-[1.2] tracking-[-0.02em] text-platinum">
                      {p.name}
                    </h5>
                    <p className="mt-3 text-[15px] leading-[1.5] text-silver">{p.description}</p>
                    <ul className="mt-5 space-y-2">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-start gap-3 text-sm text-mist">
                          <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#cbfffc]" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    {p.tech && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {p.tech.map((t) => (
                          <span key={t} className="chip">{t}</span>
                        ))}
                      </div>
                    )}
                    {p.repoUrl && (
                      <a
                        href={p.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nav-link mt-6 inline-flex items-center gap-2"
                      >
                        <Github className="h-3.5 w-3.5" strokeWidth={1.5} />
                        Ver repositorio
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* SanaIA: el motor de la suite */}
          <div
            className={cn("mt-4 rounded-[16px] bg-abyss/60 p-7 md:p-9", enter)}
            style={stagger(products.length + 1)}
          >
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:items-center">
              <div>
                <p className="eyebrow">El motor detrás de toda la suite</p>
                <h5 className="mt-5 text-[24px] font-medium leading-[1.2] tracking-[-0.02em] text-platinum">
                  SanaIA piensa con vos, no en tu lugar
                </h5>
                <p className="mt-3 text-[15px] leading-[1.5] text-silver">
                  Integrada en SanaVet, SanaFlow y SanaDental, SanaIA lee historias clínicas,
                  resume información, detecta patrones y te ayuda a decidir — sin salir del
                  sistema que ya usás.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["Historias clínicas", "Agendas", "Flujos de trabajo", "Reportes"].map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {aiCapabilities.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="rounded-[10px] bg-kelp p-5 transition-colors duration-300 hover:bg-[#024a46]">
                    <Icon className="h-5 w-5 text-phosphor" strokeWidth={1.5} />
                    <p className="mt-4 text-[15px] font-medium text-platinum">{title}</p>
                    <p className="mt-2 text-sm leading-[1.45] text-silver">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
