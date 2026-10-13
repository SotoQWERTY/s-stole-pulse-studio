import { useEffect, useRef, useState } from "react";
import { SistoleLogo } from "@/components/brand/SistoleLogo";
import { site } from "@/content/site";
import { INTRO_DURATION, INTRO_REDUCED_DURATION } from "./introScript";

type Phase = "pending" | "playing" | "done";

/**
 * Intro cinematográfica: el logotipo aparece, la señal recorre el latido de la «Í»,
 * el logo late dos veces y el impulso abre la portada desde el propio latido.
 * La coreografía es CSS (empieza antes de hidratar, ver styles.css · INTRO);
 * React solo gestiona «Saltar intro» y retira la capa al terminar.
 * El atributo html[data-intro] se conserva: la entrada de la portada depende de él.
 */
export function BrandIntro() {
  const [phase, setPhase] = useState<Phase>("pending");
  const playing = useRef(false);

  useEffect(() => {
    const root = document.documentElement;
    const mode = root.getAttribute("data-intro");
    if (mode !== "play" && mode !== "reduced") {
      setPhase("done");
      return;
    }
    playing.current = true;
    setPhase("playing");
    const finish = () => { playing.current = false; setPhase("done"); };
    // Solo desarrollo: `?intro=hold` mantiene la capa montada para revisar la animación fotograma a fotograma.
    const hold = import.meta.env.DEV && new URLSearchParams(window.location.search).get("intro") === "hold";
    const timer = hold ? 0 : window.setTimeout(finish, mode === "reduced" ? INTRO_REDUCED_DURATION : INTRO_DURATION);
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") skip(); };
    function skip() {
      if (!playing.current) return;
      playing.current = false;
      root.setAttribute("data-intro", "skipped");
      window.clearTimeout(timer);
      window.setTimeout(() => setPhase("done"), 420);
    }
    skipRef.current = skip;
    window.addEventListener("keydown", onKey);
    return () => { window.clearTimeout(timer); window.removeEventListener("keydown", onKey); };
  }, []);

  const skipRef = useRef<() => void>(() => {});

  if (phase === "done") return null;

  return (
    <div className="intro" aria-hidden={phase !== "playing"}>
      <div className="intro-stage">
        <div className="intro-logo">
          <span className="intro-glow" />
          <SistoleLogo signal title={`${site.name} Entrenamiento Funcional`} />
          <span className="intro-ring" />
          <span className="intro-ring intro-ring-2" />
        </div>
      </div>
      <p className="intro-slogan">{site.slogan}</p>
      <button type="button" className="intro-skip" onClick={() => skipRef.current()}>
        Saltar intro
      </button>
    </div>
  );
}
