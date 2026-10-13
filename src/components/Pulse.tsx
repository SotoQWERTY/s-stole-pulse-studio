export function Pulse({ className = "" }: { className?: string }) {
  return <svg className={`pulse ${className}`} viewBox="0 0 240 65" fill="none" aria-hidden="true"><path d="M0 34H82L94 27L100 42L110 4L116 61L126 24L135 34H240" /></svg>;
}