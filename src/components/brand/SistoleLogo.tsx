import { DESCRIPTOR_D, DESCRIPTOR_STROKE, LETTERS_D, LOGO_VIEWBOX, PULSE_D, PULSE_STROKE } from "./logo-paths";

type Props = {
  className?: string;
  /** Muestra «ENTRENAMIENTO FUNCIONAL». */
  descriptor?: boolean;
  /** Nombre accesible; vacío = decorativo. */
  title?: string;
  /** Añade una capa de señal sobre el latido (usada por la intro). */
  signal?: boolean;
};

/** Logotipo oficial de SÍSTOLE en vector, con el latido como trazo animable. */
export function SistoleLogo({ className = "", descriptor = true, title = "SÍSTOLE Entrenamiento Funcional", signal = false }: Props) {
  const viewBox = descriptor ? LOGO_VIEWBOX : "136 272 1544 860";
  return (
    <svg className={`sistole-logo ${className}`} viewBox={viewBox} role={title ? "img" : undefined} aria-label={title || undefined} aria-hidden={title ? undefined : true} focusable="false">
      <path className="logo-letters" d={LETTERS_D} fill="currentColor" fillRule="evenodd" />
      <path className="logo-pulse" d={PULSE_D} pathLength={1} fill="none" stroke="currentColor" strokeWidth={PULSE_STROKE} strokeLinecap="round" strokeLinejoin="round" />
      {signal && <path className="logo-signal" d={PULSE_D} pathLength={1} fill="none" strokeWidth={PULSE_STROKE * 1.35} strokeLinecap="round" strokeLinejoin="round" />}
      {descriptor && <path className="logo-descriptor" d={DESCRIPTOR_D} fill="none" stroke="currentColor" strokeWidth={DESCRIPTOR_STROKE} strokeLinecap="square" />}
    </svg>
  );
}

/** Solo el latido del logotipo, como recurso gráfico. */
export function PulseMark({ className = "" }: { className?: string }) {
  return (
    <svg className={`pulse-mark ${className}`} viewBox="340 290 170 860" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">
      <path className="pulse-mark-base" d={PULSE_D} pathLength={1} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path className="pulse-mark-signal" d={PULSE_D} pathLength={1} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
