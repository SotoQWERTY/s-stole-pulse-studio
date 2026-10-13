import { site } from "@/content/site";
import { isVisible } from "@/content/visibility";
export function Method() {
  return <section className="method section-pad" aria-labelledby="method-title"><h2 className="micro" id="method-title">{site.method.label}</h2><div className="method-grid">{site.method.items.filter(isVisibleItem => isVisible(isVisibleItem)).map((item, index) => <article key={item.title}><span className="method-number">0{index + 1}</span><h3>{item.title}<span>.</span></h3><p>{item.text}</p></article>)}</div></section>;
}