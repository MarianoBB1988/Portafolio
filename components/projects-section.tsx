"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ArrowUpRight, Play, Stethoscope, MonitorPlay, Zap, Code2, TestTube, CreditCard, Github, Layers, Globe, ChevronDown, Activity } from "lucide-react";
import { Reveal, trackPointer } from "@/components/reveal";
import { SanaexProducts } from "@/components/sanaex-products";

export const projects = [
  {
    id: 0,
    featured: true,
    role: "CTO · Co-fundador",
    title: "SanaEX — Suite de sistemas inteligentes",
    description:
      "Emprendimiento donde desarrollamos software de gestión a medida con IA integrada: historias clínicas, agendas y flujos de trabajo para veterinaria, odontología y cualquier operación que necesite orden. Como CTO, estoy a cargo del desarrollo tecnológico, la arquitectura de sistemas y el despliegue de las soluciones.",
    fullDescription:
      "SanaEX diseña y desarrolla software de gestión con SanaIA integrada, trabajando con equipos dedicados y entregas iterativas, con seguridad desde el diseño. La suite comparte una misma base —historias clínicas o registros, agendas, imagenología y una capa de inteligencia artificial— y se compone de cuatro productos: SanaVet (gestión veterinaria), SanaFlow (workflows y automatización de tareas para cualquier área), SanaDental (historia clínica electrónica y odontograma digital) y SanaRX (servidor PACS con visor web de imágenes médicas, implementado a demanda). SanaIA corre en toda la suite: resume historias clínicas, cruza datos para detectar patrones y sugiere próximos pasos. Mi rol como CTO: desarrollo tecnológico, arquitectura de sistemas y despliegue.",
    technologies: [
      "SanaIA",
      "Historia clínica electrónica",
      "Workflows",
      "PACS / DICOM",
      "Agendas",
      "Seguridad desde el diseño",
    ],
    icon: Layers,
    logo: "/sanaex-logo.png",
    hasProducts: true,
    websiteUrl: "https://www.sanaex.uy/",
    features: [
      "SanaVet — gestión veterinaria (en producción)",
      "SanaFlow — workflows y automatización (en producción)",
      "SanaDental — HCE odontológica (en producción)",
      "SanaRX — servidor PACS y visor web (a demanda)",
      "SanaIA — resume, analiza y sugiere",
      "Desarrollo a medida con squads dedicados",
    ],
  },
  {
    id: 8,
    title: "SanaHL7 — Dashboard clínico HL7 FHIR R4",
    description:
      "Dashboard clínico por paciente que lee datos HL7 FHIR R4: lista de pacientes y ficha con alergias, temperaturas, análisis y consultas. Más adelante, una IA propondrá un resumen y el código contrastará cada afirmación con los datos FHIR.",
    fullDescription:
      "Prototipo en desarrollo que lee un servidor HL7 FHIR R4 y arma la ficha de cada paciente con reglas explícitas y verificables: una temperatura o una alergia solo se muestra como válida si cumple los criterios (estado, unidad UCUM, fecha con hora y zona, paciente correcto); lo dudoso se marca \"Requiere revisión\" con su motivo y nunca se oculta. Los errores se tratan como datos: la pantalla muestra qué se pidió, qué estado HTTP volvió y el OperationOutcome. Todo el acceso a FHIR es del lado del servidor, sin caché, sin seguir redirecciones y con paginación validada para evitar SSRF. Incluye servidor HAPI local en Docker con datos ficticios y pruebas unitarias con Vitest. Próximas etapas: dashboard con gráficas, verificador de afirmaciones y resumen generado por IA (Groq) contrastado contra los datos FHIR.",
    technologies: ["Next.js", "TypeScript", "HL7 FHIR R4", "Vitest", "Docker · HAPI", "Tailwind"],
    icon: Activity,
    githubUrl: "https://github.com/MarianoBB1988/SanaHL7",
    features: [
      "Lista de pacientes con búsqueda y paginación FHIR",
      "Ficha: alergias, temperaturas, análisis y consultas",
      "Lo dudoso se marca \"Requiere revisión\", nunca se oculta",
      "Visor FHIR: petición, estado HTTP y JSON original",
      "Acceso solo desde el servidor, protegido contra SSRF",
      "Próximo: resumen con IA verificado contra los datos",
    ],
  },
  {
    id: 1,
    title: "DentalDoc - Historia Clínica Electrónica",
    description:
      "Sistema completo de Historia Clínica Electrónica Odontológica diseñado para transformar la gestión de consultorios. Incluye gestión integral de pacientes, recordatorios vía WhatsApp, visor de archivos DICOM integrado, y asistente de IA para consultas odontológicas.",
    fullDescription:
      "Sistema de gestión clínica con acceso remoto, interfaz intuitiva, cumplimiento de estándares de privacidad y seguridad. Permite adjuntar imágenes, PDFs y archivos DICOM (TACs y radiografías). Integra inteligencia artificial para consultas sobre información odontológica.",
    technologies: [
      "React",
      "PHP",
      "MySQL",
      "DICOM",
      "WhatsApp API",
      "IA",
    ],
    icon: Stethoscope,
    videoPlaceholder: "",
    videoLinkedinUrl: "https://www.linkedin.com/posts/mariano-bastarreix_reactjs-cornerstonejs-dicom-activity-7402452521232809984-fNS5?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAADWUzJkBQyBFzXgt0LGIRbZ4nhoes6v2tp4",
    videoLinkedinEmbed: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7296189275165847552?compact=1",
    githubUrl: "https://github.com/MarianoBB1988/dashboardDental.git",
    backendGithubUrl: "https://github.com/MarianoBB1988/backendDental.git",
    features: [
      "Gestión integral de pacientes",
      "Recordatorios vía WhatsApp",
      "Visor DICOM integrado",
      "Asistente IA odontológico",
    ],
    videoPreviewImg: "/dentaldoc-linkedin-preview.jpg", // Debes poner esta imagen en public/
  },
  {
    id: 2,
    title: "Visualizador DICOM para DentalDoc",
    description:
      "Visualizador completo de archivos DICOM capaz de mostrar desde radiografías simples hasta estudios TAC con sus diferentes cortes. Incorpora herramientas pensadas para facilitar el análisis clínico.",
    fullDescription:
      "Visor DICOM basado en web desarrollado íntegramente para DentalDoc. Permite navegar entre los diferentes cortes de una TAC y visualizar la información de manera clara e intuitiva. Ofrece una experiencia fluida, moderna y accesible directamente desde el sistema, mejorando la gestión clínica y agilizando la interpretación de estudios.",
    technologies: [
      "React",
      "CornerstoneJS",
      "JavaScript",
      "DICOM",
      "Healthcare Tech",
    ],
    icon: MonitorPlay,
    videoPlaceholder: "",
      videoLinkedinUrl: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7402452358049218561/",
    features: [
      "Navegación de cortes TAC",
      "Radiografías simples y complejas",
      "Herramientas de análisis clínico",
      "Integrado con DentalDoc",
    ],
    videoLinkedinEmbed: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7402452358049218561?compact=1",
  },
  {
    id: 3,
    title: "Análisis Automatizado con IA de Imágenes RX",
    description:
      "Sistema de análisis técnico automatizado de imágenes radiográficas integrado en el DICOM Viewer. Evalúa parámetros como contraste, textura, morfología y detecta zonas de interés radiológico.",
    fullDescription:
      "Funcionalidad de análisis automatizado con IA integrada en el DICOM Viewer. El sistema realiza un análisis técnico evaluando: distribución de niveles de gris y contraste, patrones de textura y uniformidad, detección de contornos y estructuras anatómicas, variaciones morfológicas y de densidad, e identificación de asimetrías y zonas de interés radiológico. Aporta información objetiva y reproducible como soporte al diagnóstico, sin sustituir la evaluación clínica ni el diagnóstico médico.",
    technologies: [
      "Procesamiento de Imágenes",
      "Análisis de Contraste",
      "Detección de Contornos",
      "CAD",
      "IA",
    ],
    icon: Stethoscope,
    videoPlaceholder: "",
      videoLinkedinUrl: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7424456817327505408/",
    features: [
      "Análisis de niveles de gris",
      "Detección de estructuras anatómicas",
      "Identificación de asimetrías",
      "Soporte al diagnóstico (CAD)",
    ],
    videoLinkedinEmbed: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7424456817327505408?compact=1",
  },
  {
    id: 4,
    title: "Web App con WebSocket en Tiempo Real",
    description:
      "Aplicación web completamente funcional con comunicación en tiempo real entre múltiples usuarios sin necesidad de recargar la página.",
    fullDescription:
      "Web App desarrollada con React para una interfaz dinámica y reactiva, PHP para la lógica del servidor, MySQL para gestión eficiente de datos, y WebSocket para comunicación en tiempo real. Demuestra el poder de las tecnologías modernas para crear aplicaciones rápidas, interactivas y escalables.",
    technologies: ["React", "PHP", "MySQL", "WebSocket", "API REST"],
    icon: Zap,
    videoPlaceholder: "",
      videoLinkedinUrl: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7236869880493289472/",
    features: [
      "Comunicación en tiempo real",
      "Interfaz dinámica y reactiva",
      "Sincronización multi-usuario",
      "Arquitectura escalable",
    ],
    videoLinkedinEmbed: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7236869880493289472?compact=1",
  },
  {
    id: 5,
    title: "Aplicación React JS Demostrativa",
    description:
      "Proyecto desarrollado en React JS para demostrar habilidades y conocimientos en desarrollo web frontend moderno.",
    fullDescription:
      "Aplicación creada para demostrar competencias en desarrollo web con React. Incluye buenas prácticas de código, componentes reutilizables, manejo de estado y diseño responsive.",
    technologies: ["React", "JavaScript", "CSS", "HTML", "Git"],
    icon: Code2,
    videoPlaceholder: "",
      videoLinkedinUrl: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7222296696137916418/",
    githubUrl: "https://github.com/MarianoBB1988/EntregaFinal-MarianoBastarreix",
    features: [
      "Componentes reutilizables",
      "Diseño responsive",
      "Buenas prácticas",
      "Código limpio",
    ],
    videoLinkedinEmbed: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7222296696137916418?compact=1",
  },
  {
    id: 6,
    title: "Automatización de Casos de Prueba QA con Selenium",
    description:
      "Suite completa de automatización de pruebas desarrollada con Selenium y Python. Automatiza validaciones end-to-end de aplicaciones web, generando reportes detallados y mejorando la eficiencia del proceso QA.",
    fullDescription:
      "Proyecto de automatización QA que implementa un framework robusto de pruebas automatizadas utilizando Selenium WebDriver con Python. Incluye pruebas funcionales, validaciones de elementos UI, manejo de esperas implícitas y explícitas, captura de evidencia mediante screenshots, y generación de reportes HTML detallados. El proyecto demuestra buenas prácticas como el patrón Page Object Model, datos parametrizados, y ejecución paralela de pruebas para optimizar el tiempo de ejecución.",
    technologies: [
      "Selenium",
      "Python",
      "QA Automation",
      "Testing Framework",
      "HTML Reports",
    ],
    icon: TestTube,
    videoPlaceholder: "",
    videoLinkedinUrl: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7424915078258417665/",
    videoLinkedinEmbed: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7424915078258417665?compact=1",
    githubUrl: "https://github.com/MarianoBB1988/Selenium_e-commerce.git",
    features: [
      "Pruebas automatizadas end-to-end",
      "Page Object Model",
      "Pruebas parametrizadas",
      "Reportes HTML detallados",
      "Captura de evidencia",
      "Ejecución paralela",
    ],
  },
  {
    id: 7,
    title: "Deprelo - Aplicación de Amortización",
    description:
      "Aplicación web que reutiliza una base de datos de un sistema de amortización desarrollado en VisualBasic en 2011. Frontend moderno en Next.js diseñado con tecnología IA, incluye integración con Mercado Pago para procesamiento seguro de tarjetas de crédito.",
    fullDescription:
      "Proyecto innovador que demuestra la reutilización inteligente de infraestructura legada. Toma una base de datos robusta de un sistema de amortización original en VisualBasic del 2011 y la expone mediante una interfaz moderna desarrollada en Next.js. La experiencia de usuario fue diseñada utilizando tecnología IA para optimizar usabilidad y diseño. Incluye integración con Mercado Pago Developer en entorno de prueba, permitiendo transacciones seguras con tarjetas de crédito. Demuestra expertise en modernización de sistemas legados y arquitectura de aplicaciones escalables.",
    technologies: [
      "Next.js",
      "React",
      "Mercado Pago API",
      "IA Design",
      "VisualBasic Legacy",
      "MySQL",
      "Database Integration",
    ],
    icon: CreditCard,
    videoPlaceholder: "",
    githubUrl: "https://github.com/MarianoBB1988/Deprelo_v0.git",
    features: [
      "Integración con base de datos legacy",
      "Diseño UI/UX generado con IA",
      "Procesamiento de pagos Mercado Pago",
      "Modernización de sistemas antiguos",
      "Interfaz responsiva Next.js",
      "Entorno de prueba seguro",
    ],
  },
];

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);
  const SelectedIcon = selectedProject?.icon;
  const [productsOpen, setProductsOpen] = useState(false);

  return (
    <section id="proyectos" className="relative px-6 py-[120px] md:px-10">
      <div className="mx-auto max-w-[1440px]">
        <Reveal className="mb-16 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="eyebrow">Proyectos</p>
            <h2 className="heading-lg mt-6 text-platinum">Trabajo destacado</h2>
          </div>
          <p className="max-w-[420px] text-base leading-[1.5] text-silver">
            Sistemas clínicos, visualización médica, tiempo real y automatización
            QA, construidos de punta a punta.
          </p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => {
            const IconComponent = project.icon;
            return (
              <Reveal
                key={project.id}
                delay={(index % 2) * 120}
                className={project.featured ? "md:col-span-2" : undefined}
              >
                <article
                  onPointerMove={trackPointer}
                  className="surface-card group relative flex h-full flex-col p-9 md:p-10"
                >
                  {project.featured && project.logo && (
                    <img
                      src={project.logo}
                      alt={project.title.split(" ")[0]}
                      className="pointer-events-none absolute right-24 top-[220px] hidden h-44 w-44 -translate-y-1/2 rounded-full opacity-90 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:-rotate-6 group-hover:opacity-100 xl:block"
                    />
                  )}
                  <div className="mb-10 flex items-start justify-between gap-6">
                    <div className="flex items-center gap-4">
                      {project.logo ? (
                        <img src={project.logo} alt="" aria-hidden="true" className="h-11 w-11 rounded-full" />
                      ) : (
                        <span className="flex h-11 w-11 items-center justify-center rounded-[6px] bg-abyss/60 text-mist transition-colors duration-300 group-hover:text-[#cbfffc]">
                          <IconComponent className="h-5 w-5" strokeWidth={1.5} />
                        </span>
                      )}
                      {project.role ? (
                        <span className="rounded-[6px] bg-abyss/60 px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] text-phosphor">
                          {project.role}
                        </span>
                      ) : (
                        <span className="text-[10px] uppercase tracking-[0.15em] text-silver">
                          {String(index).padStart(2, "0")} / {String(projects.length - 1).padStart(2, "0")}
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="arrow-btn"
                      aria-label={`Ver detalles de ${project.title}`}
                    >
                      <ArrowUpRight strokeWidth={1.5} />
                    </button>
                  </div>

                  <h3
                    className={`cursor-pointer tracking-[-0.02em] text-platinum ${
                      project.featured ? "text-[clamp(1.75rem,1.3rem+1.6vw,2.4rem)] leading-[1.1]" : "text-[24px] leading-[1.3]"
                    }`}
                    onClick={() => setSelectedProject(project)}
                  >
                    {project.title}
                  </h3>
                  <p className={`mt-4 text-base leading-[1.5] text-silver ${project.featured ? "max-w-[820px]" : ""}`}>
                    {project.description}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span key={tech} className="chip">{tech}</span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="chip">+{project.technologies.length - 4}</span>
                    )}
                  </div>

                  <div className="mt-auto pt-10">
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.08] pt-6">
                      <button onClick={() => setSelectedProject(project)} className="nav-link !text-platinum">
                        Ver detalles
                      </button>
                      {project.hasProducts && (
                        <button
                          onClick={() => setProductsOpen((v) => !v)}
                          aria-expanded={productsOpen}
                          aria-controls="sanaex-productos"
                          className="btn-aurora !py-2.5 !px-4 !text-[12px]"
                        >
                          {productsOpen ? "Ocultar productos" : "Ver productos"}
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-500 ${productsOpen ? "rotate-180" : ""}`}
                            strokeWidth={1.5}
                          />
                        </button>
                      )}
                      {project.websiteUrl && (
                        <a
                          href={project.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="nav-link inline-flex items-center gap-2"
                        >
                          <Globe className="h-3.5 w-3.5" strokeWidth={1.5} />
                          Sitio web
                        </a>
                      )}
                      {project.videoLinkedinUrl && (
                        <a
                          href={project.videoLinkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="nav-link inline-flex items-center gap-2"
                        >
                          <Play className="h-3.5 w-3.5" strokeWidth={1.5} />
                          Video en LinkedIn
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="nav-link inline-flex items-center gap-2"
                        >
                          <Github className="h-3.5 w-3.5" strokeWidth={1.5} />
                          Repositorio
                        </a>
                      )}
                    </div>
                  </div>
                  {project.hasProducts && <SanaexProducts open={productsOpen} />}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        {selectedProject && SelectedIcon && (
          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
            <DialogHeader className="text-left">
              <div className="mb-4 flex items-center gap-4">
                {selectedProject.logo ? (
                  <img src={selectedProject.logo} alt="" aria-hidden="true" className="h-11 w-11 rounded-full" />
                ) : (
                  <span className="flex h-11 w-11 items-center justify-center rounded-[6px] bg-kelp text-[#cbfffc]">
                    <SelectedIcon className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                )}
                <p className="eyebrow">{selectedProject.role ?? "Proyecto"}</p>
              </div>
              <DialogTitle className="pr-8 text-[clamp(1.6rem,1.2rem+1.4vw,2.25rem)] font-medium leading-none tracking-[-0.03em] text-platinum">
                {selectedProject.title}
              </DialogTitle>
              <DialogDescription className="pt-4 text-base leading-[1.5] text-silver">
                {selectedProject.fullDescription}
              </DialogDescription>
            </DialogHeader>

            {selectedProject.features && (
              <div className="mt-6">
                <h4 className="mb-4 text-[12px] font-medium uppercase tracking-[0.12em] text-mist">
                  Características principales
                </h4>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {selectedProject.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 rounded-[6px] bg-kelp/60 px-4 py-3 text-sm text-mist"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#cbfffc]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.08] pt-6">
              {selectedProject.technologies.map((tech) => (
                <span key={tech} className="chip">{tech}</span>
              ))}
            </div>

            {(selectedProject.githubUrl || selectedProject.videoLinkedinUrl || selectedProject.websiteUrl) && (
              <div className="flex flex-wrap gap-3 pt-6">
                {selectedProject.websiteUrl && (
                  <a href={selectedProject.websiteUrl} target="_blank" rel="noopener noreferrer" className="btn-aurora">
                    <Globe className="h-4 w-4" strokeWidth={1.5} />
                    Visitar sitio
                  </a>
                )}
                {selectedProject.videoLinkedinUrl && (
                  <a href={selectedProject.videoLinkedinUrl} target="_blank" rel="noopener noreferrer" className="btn-aurora">
                    <Play className="h-4 w-4" strokeWidth={1.5} />
                    Ver video
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-kelp">
                    <Code2 className="h-4 w-4" strokeWidth={1.5} />
                    {selectedProject.backendGithubUrl ? "Frontend" : "Repositorio"}
                  </a>
                )}
                {selectedProject.backendGithubUrl && (
                  <a href={selectedProject.backendGithubUrl} target="_blank" rel="noopener noreferrer" className="btn-kelp">
                    <Code2 className="h-4 w-4" strokeWidth={1.5} />
                    Backend
                  </a>
                )}
              </div>
            )}
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
