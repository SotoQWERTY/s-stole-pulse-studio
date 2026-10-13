import { useEffect, useState } from "react";
import { ContactButton } from "@/components/ContactButton";
export function MobileContact() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => {
      const hero = document.getElementById("portada");
      const footer = document.getElementById("pie");
      setVisible(Boolean(hero && footer && hero.getBoundingClientRect().bottom < 0 && footer.getBoundingClientRect().top > window.innerHeight));
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return <div className={`mobile-contact ${visible ? "is-visible" : ""}`} aria-hidden={!visible}>{visible && <ContactButton compact />}</div>;
}