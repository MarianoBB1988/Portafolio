"use client";

import { useEffect, useRef } from "react";

/**
 * Fondo de 0 y 1 en todo el banner.
 * El cursor es una "esfera-lupa" (ojo de pez): agranda, separa e ilumina los dígitos de esa zona.
 * Si el mouse sale del banner o de la ventana, la esfera se desvanece. Click / tap: onda expansiva.
 */
export function BinaryLens({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const host = canvas.parentElement ?? document.body;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // --- Sprites de glifos (nítidos a cualquier escala) ---
    const GLYPH = 64;
    const makeGlyph = (ch: string, color: string) => {
      const c = document.createElement("canvas");
      c.width = c.height = GLYPH;
      const g = c.getContext("2d")!;
      g.font = `500 ${GLYPH * 0.78}px ui-monospace, "JetBrains Mono", Consolas, monospace`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillStyle = color;
      g.fillText(ch, GLYPH / 2, GLYPH / 2 + GLYPH * 0.04);
      return c;
    };
    const palette = {
      dim: ["#cbfffc"],
      white: ["#ffffff"],
      pink: ["#fde9ff"],
    };
    const sprites = {
      dim: [makeGlyph("0", palette.dim[0]), makeGlyph("1", palette.dim[0])],
      white: [makeGlyph("0", palette.white[0]), makeGlyph("1", palette.white[0])],
      pink: [makeGlyph("0", palette.pink[0]), makeGlyph("1", palette.pink[0])],
    };

    let w = 0, h = 0, dpr = 1, cell = 18, cols = 0, rows = 0;
    let bits = new Uint8Array(0);
    let colSpeed = new Float32Array(0);
    let colOffset = new Float32Array(0);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      cell = w < 640 ? 16 : 19;
      cols = Math.ceil(w / cell) + 1;
      rows = Math.ceil(h / cell) + 1;
      bits = new Uint8Array(cols * rows).map(() => (Math.random() > 0.5 ? 1 : 0));
      colSpeed = new Float32Array(cols).map(() => 2 + Math.random() * 5);
      colOffset = new Float32Array(cols).map(() => Math.random() * 200);
    };
    resize();
    window.addEventListener("resize", resize);

    // --- Estado de la lupa ---
    const mouse = { cx: 0, cy: 0, present: false };
    const lens = { x: w / 2, y: h * 0.5, r: 0 };
    const ripples: { x: number; y: number; t: number }[] = [];

    const local = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top, inside: e.clientY >= rect.top && e.clientY <= rect.bottom };
    };
    const onMove = (e: PointerEvent) => {
      mouse.cx = e.clientX;
      mouse.cy = e.clientY;
      mouse.present = true;
    };
    const onOut = (e: MouseEvent) => {
      if (!e.relatedTarget) mouse.present = false; // salió de la ventana
    };
    const onTouchEnd = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") mouse.present = false;
    };
    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a,button")) return;
      const p = local(e);
      ripples.push({ x: p.x, y: p.y, t: 0 });
      // mezclar dígitos cerca del click
      for (let i = 0; i < 120; i++) {
        const c = Math.floor(p.x / cell + (Math.random() - 0.5) * 16);
        const r = Math.floor(p.y / cell + (Math.random() - 0.5) * 16);
        if (c >= 0 && c < cols && r >= 0 && r < rows) bits[r * cols + c] ^= 1;
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("mouseout", onOut);
    window.addEventListener("pointerup", onTouchEnd);
    window.addEventListener("pointercancel", onTouchEnd);
    const onLeaveDoc = () => (mouse.present = false);
    document.documentElement.addEventListener("mouseleave", onLeaveDoc);
    host.addEventListener("pointerdown", onDown);

    let visible = true;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(canvas);

    let raf = 0;
    const t0 = performance.now();
    let last = t0;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const dt = Math.min((now - last) / 16.67, 3);
      last = now;
      const t = (now - t0) / 1000;

      // Lupa: sólo existe mientras el mouse está sobre el banner (recalculado también al hacer scroll)
      const rect = canvas.getBoundingClientRect();
      const mx = mouse.cx - rect.left;
      const my = mouse.cy - rect.top;
      const NAV_H = 80; // sobre el navbar tampoco aparece
      const inside = mouse.present && mx >= 0 && mx <= w && mouse.cy > NAV_H && my >= 0 && my <= h;
      if (inside) {
        if (lens.r < 2) {
          lens.x = mx; // reaparece directamente bajo el cursor
          lens.y = my;
        }
        lens.x += (mx - lens.x) * 0.16 * dt;
        lens.y += (my - lens.y) * 0.16 * dt;
      }
      const targetR = inside ? Math.min(w, h) * 0.12 * (1 + Math.sin(t * 1.4) * 0.03) : 0;
      lens.r += (targetR - lens.r) * (inside ? 0.06 : 0.1) * dt;
      if (lens.r < 0.5) lens.r = 0;
      const R = lens.r;

      // Algunos dígitos cambian solos
      if (!reduceMotion) {
        for (let i = 0; i < 18 * dt; i++) bits[(Math.random() * bits.length) | 0] ^= 1;
      }
      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].t += dt / 60;
        if (ripples[i].t > 1.6) ripples.splice(i, 1);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Esfera: brillo volumétrico suave detrás de los dígitos
      if (R > 1) {
        const glow = ctx.createRadialGradient(lens.x - R * 0.3, lens.y - R * 0.35, R * 0.05, lens.x, lens.y, R * 1.05);
        glow.addColorStop(0, "rgba(203, 255, 252, 0.07)");
        glow.addColorStop(0.55, "rgba(0, 130, 124, 0.06)");
        glow.addColorStop(0.92, "rgba(250, 209, 255, 0.035)");
        glow.addColorStop(1, "rgba(1, 38, 36, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(lens.x, lens.y, R * 1.05, 0, Math.PI * 2);
        ctx.fill();
      }

      const base = cell * 0.62;
      const fallT = reduceMotion ? 0 : t;

      for (let c = 0; c < cols; c++) {
        const x0 = c * cell + cell / 2;
        const fall = fallT * colSpeed[c] + colOffset[c];
        for (let r = 0; r < rows; r++) {
          const y0 = r * cell + cell / 2;
          let x = x0, y = y0, scale = 1;

          // Rastro de lluvia: cada columna tiene una "cabeza" que baja
          const head = 1 - ((((r - fall) % 22) + 22) % 22) / 22;
          let alpha = 0.06 + Math.pow(head, 6) * 0.22;
          let tone: "dim" | "white" | "pink" = "dim";

          // Lente esférica (ojo de pez)
          const dx = x0 - lens.x, dy = y0 - lens.y;
          const d = Math.hypot(dx, dy);
          if (R > 1 && d < R) {
            const u = d / R; // 0 centro → 1 borde
            const k = Math.sin((u * Math.PI) / 2) / Math.max(u, 0.0001); // empuja hacia afuera
            x = lens.x + dx * k;
            y = lens.y + dy * k;
            const m = 1 - u * u;
            scale = 1 + 0.9 * m;
            alpha = Math.max(alpha, 0.1 + 0.3 * m);
            tone = u < 0.35 ? "pink" : u < 0.75 ? "white" : "dim";
          }

          // Onda del click
          for (const rp of ripples) {
            const rr = rp.t * Math.max(w, h) * 0.55;
            const band = Math.abs(Math.hypot(x0 - rp.x, y0 - rp.y) - rr);
            if (band < 40) {
              const s = (1 - band / 40) * (1 - rp.t / 1.6);
              scale = Math.max(scale, 1 + s * 1.2);
              alpha = Math.max(alpha, s * 0.9);
              if (tone === "dim" && s > 0.3) tone = "white";
            }
          }

          if (alpha < 0.03) continue;
          const size = base * scale * (GLYPH / (GLYPH * 0.78));
          ctx.globalAlpha = Math.min(1, alpha);
          ctx.drawImage(sprites[tone][bits[r * cols + c]], x - size / 2, y - size / 2, size, size);
        }
      }
      ctx.globalAlpha = 1;

      if (R > 1) {
        // Borde especular de la esfera
        ctx.strokeStyle = "rgba(203, 255, 252, 0.05)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(lens.x, lens.y, R, 0, Math.PI * 2);
        ctx.stroke();
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("mouseout", onOut);
      window.removeEventListener("pointerup", onTouchEnd);
      window.removeEventListener("pointercancel", onTouchEnd);
      document.documentElement.removeEventListener("mouseleave", onLeaveDoc);
      host.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
