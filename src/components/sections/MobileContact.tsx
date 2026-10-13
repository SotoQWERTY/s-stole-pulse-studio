import { useEffect, useState } from "react";
import { CallButton, ContactButton } from "@/components/ContactButton";

/** Barra inferior fija en móvil: aparece tras la portada y se oculta al llegar al cierre y al pie. */
export function MobileContact() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => {
      const hero = document.getElementById("portada");
      const footer = document.getElementById("pie");
      const closing = document.querySelector(".closing");
      const end = closing ?? footer;
      setVisible(Boolean(hero && end && hero.getBoundingClientRect().bottom < 80 && end.getBoundingClientRect().top > window.innerHeight - 40));
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return (
    <div className={`mobile-contact ${visible ? "is-visible" : ""}`} aria-hidden={!visible} inert={!visible || undefined}>
      <ContactButton compact className="mobile-contact-main" />
      <CallButton iconOnly className="mobile-contact-call" />
    </div>
  );
}
