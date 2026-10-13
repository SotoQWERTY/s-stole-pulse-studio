import { useEffect, type ReactNode } from "react";

/**
 * Revelado al hacer scroll para todo elemento con [data-reveal].
 * Sin JS o con movimiento reducido, el contenido se muestra directamente (ver styles.css).
 */
export function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    // Lo que ya está en pantalla no se oculta (evita parpadeos al hidratar).
    elements.forEach(element => { if (element.getBoundingClientRect().top < window.innerHeight * 0.94) element.classList.add("is-in"); });
    root.classList.add("reveal-on");
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    elements.filter(element => !element.classList.contains("is-in")).forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return null;
}

export function SectionLabel({ index, children, tone = "dark" }: { index: string; children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <p className={`section-label section-label-${tone}`} data-reveal>
      <span className="section-index">{index}</span>
      <span className="section-rule" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export function DraftNote({ children = "Por confirmar" }: { children?: ReactNode }) {
  if (!import.meta.env.DEV) return null;
  return <span className="draft-note">{children}</span>;
}
