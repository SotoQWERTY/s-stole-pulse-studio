import { site } from "@/content/site";

/** Duración total de la intro completa (ms). Mantener sincronizado con styles.css (--intro-*). */
export const INTRO_DURATION = 2900;
export const INTRO_REDUCED_DURATION = 1100;

/**
 * Script inline que se ejecuta en <head> antes de pintar la página.
 * Decide si la intro se reproduce (html[data-intro="play" | "reduced"]) sin esperar a React,
 * de modo que nunca se vea la portada antes de la intro ni se quede una pantalla negra.
 */
export function introBootScript() {
  const { mode, storageKey } = site.intro;
  // `?intro` en la URL fuerza la reproducción (útil para revisarla).
  return `(function(){try{var d=document.documentElement;var mode=${JSON.stringify(mode)};var force=/[?&]intro(=|&|$)/.test(location.search);if((mode==="off"&&!force)||location.pathname!=="/"){return}var k=${JSON.stringify(storageKey)};var seen=false;try{seen=sessionStorage.getItem(k)==="1"}catch(e){}if(mode==="session"&&seen&&!force){return}var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;d.setAttribute("data-intro",reduced?"reduced":"play");try{sessionStorage.setItem(k,"1")}catch(e){}}catch(e){}})();`;
}
