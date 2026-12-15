<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Presentation dependencies
- Keep Framer Motion and the Three.js stack declared in package.json; use Fiber 9 and Drei 10 with React 19 so animation imports and JSX scene types resolve in clean builds.

## Assistant availability
- Return handled provider outages as a successful chat envelope with `available: false`, not HTTP 503, so preview infrastructure does not misclassify a displayed fallback as a compilation failure.

## Cinematic visual architecture
- Reuse existing Framer Motion rather than installing a duplicate animation package; the public presentation must not alter working Cloud or Groq handlers.
- Keep procedural programme scenes in src/components/3d and reusable visibility handling in src/hooks; offscreen/hidden scenes stop rendering and programme canvases animate only on interaction to cap GPU work.
- Use BeamsBackground for decorative canvas lighting; CSS-pixel coordinates, capped DPR, ResizeObserver and reduced-motion/visibility handling prevent scaling errors and wasted frames.
- The initial preloader exits on hydration readiness, not an artificial timer, and does not replay during navigation.
