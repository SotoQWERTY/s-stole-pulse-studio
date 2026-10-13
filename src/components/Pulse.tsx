/** Línea de latido horizontal: misma secuencia que la «Í» del logo (subida, muesca, pico, caída y rebote). */
export const PULSE_LINE_D = "M0 40H112L118 31L123 35L132 4L141 70L147 50L153 40H260";

export function Pulse({ className = "" }: { className?: string }) {
  return (
    <svg className={`pulse ${className}`} viewBox="0 0 260 74" fill="none" aria-hidden="true" focusable="false">
      <path d={PULSE_LINE_D} pathLength={1} />
    </svg>
  );
}
