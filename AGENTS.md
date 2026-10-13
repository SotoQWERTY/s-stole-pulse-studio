<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Site architecture
- Keep all editorial content in `src/content/site.ts` and all photography in `src/content/images.ts`; one registry makes confirmation and replacement auditable.
- Use `isVisible` for development/production disclosure and verified destinations; unconfirmed content must never leak into production.
- Keep this site a single anchored index with focused section components and separate legal routes; the brief explicitly requires in-page navigation.
- Keep presentation tokens and responsive rules in `src/styles.css`; components consume semantic styles and Button variants.
- Do not add a backend or tracking; the confirmed contact flow is an external social destination.
- The logo is a vector trace in `src/components/brand/logo-paths.ts` (the client only supplied a 225 px PNG); render it through `SistoleLogo`, never as retyped text. Replace the paths if an official SVG arrives.
- The brand intro is CSS-driven so it starts before hydration: `introBootScript` sets `html[data-intro]` in `<head>`, `styles.css` (INTRO block) owns the timeline, `BrandIntro` only handles skip/cleanup. Keep `INTRO_DURATION` in sync with the CSS timeline.
- Section numbers come from `sectionNumber()` so they stay consecutive when unconfirmed sections are hidden in production.
- Lovable syncs this repo with bun (`bun.lock`); do not commit a `package-lock.json`.
