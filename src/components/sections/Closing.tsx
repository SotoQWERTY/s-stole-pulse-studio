import { PulseMark } from "@/components/brand/SistoleLogo";
import { CallButton, ContactButton } from "@/components/ContactButton";
import { site } from "@/content/site";

export function Closing() {
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="closing-line" aria-hidden="true" />
      <div className="container closing-inner">
        <PulseMark className="closing-pulse" />
        <div className="closing-copy">
          <p className="closing-slogan" data-reveal>{site.slogan}</p>
          <h2 id="closing-title" className="closing-title" data-reveal>
            {site.closing.title} <span>{site.closing.emphasis}</span>
          </h2>
          <p className="closing-text" data-reveal>{site.closing.text}</p>
          <div className="closing-actions" data-reveal>
            <ContactButton />
            <CallButton label={site.phone.value} />
          </div>
        </div>
      </div>
    </section>
  );
}
