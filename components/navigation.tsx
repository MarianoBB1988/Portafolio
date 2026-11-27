"use client";

import { useState, useEffect } from "react";
import { Menu, X, Github, Linkedin, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Proyectos", href: "#proyectos" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "CV", href: "/cv" },
];

const socialLinks = [
  { icon: Github, href: "https://github.com/MarianoBB1988?tab=stars", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/mariano-bastarreix/", label: "LinkedIn" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const sections = ["proyectos", "habilidades", "sobre-mi", "contacto"]
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      io.disconnect();
    };
  }, []);

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 border-b",
        isScrolled || isMobileMenuOpen
          ? "bg-abyss/75 backdrop-blur-xl border-white/[0.06]"
          : "bg-transparent border-transparent"
      )}
    >
      <nav className="max-w-[1440px] mx-auto px-6 md:px-10 h-20 grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center">
        <a
          href="#"
          className="group flex items-center w-fit"
          aria-label="Mariano Bastarreix — ir al inicio"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <img
            src="/firma.png"
            alt="Mariano Bastarreix"
            width={640}
            height={240}
            className="h-12 w-auto opacity-90 transition-[opacity,transform,filter] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:drop-shadow-[0_0_10px_rgba(203,255,252,0.45)]"
          />
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
            link.href.startsWith("#") ? (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="nav-link"
                data-active={active === link.href}
              >
                {link.label}
              </button>
            ) : (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            )
          )}
        </div>

        <div className="hidden md:flex items-center justify-end gap-2">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-[6px] text-silver hover:text-platinum hover:bg-kelp transition-colors duration-300"
              aria-label={social.label}
            >
              <social.icon className="h-4 w-4" strokeWidth={1.5} />
            </a>
          ))}
          <button onClick={() => scrollToSection("#contacto")} className="btn-aurora ml-3 !py-2.5 !px-4 !text-[12px]">
            Contacto
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden flex h-10 w-10 items-center justify-center rounded-[6px] bg-kelp text-platinum active:scale-95 transition-transform"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "md:hidden grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isMobileMenuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
        )}
      >
        <div className="overflow-hidden">
          <div className="px-6 pb-8 pt-2 flex flex-col">
            {[...navLinks, { label: "Contacto", href: "#contacto" }].map((link, i) => {
              const cls =
                "flex items-center justify-between py-4 border-b border-white/[0.06] text-[24px] font-medium tracking-[-0.02em] text-platinum transition-[transform,opacity] duration-500";
              const style = {
                transitionDelay: isMobileMenuOpen ? `${80 + i * 50}ms` : "0ms",
                transform: isMobileMenuOpen ? "none" : "translateY(-8px)",
                opacity: isMobileMenuOpen ? 1 : 0,
              };
              const inner = (
                <>
                  {link.label}
                  <span className="arrow-btn">
                    <ArrowUpRight strokeWidth={1.5} />
                  </span>
                </>
              );
              return link.href.startsWith("#") ? (
                <button key={link.href} onClick={() => scrollToSection(link.href)} className={cn(cls, "group text-left")} style={style}>
                  {inner}
                </button>
              ) : (
                <a key={link.href} href={link.href} className={cn(cls, "group")} style={style}>
                  {inner}
                </a>
              );
            })}
            <div className="flex items-center gap-3 pt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-[6px] bg-kelp text-silver hover:text-platinum transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
