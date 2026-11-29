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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- The app is a design board: src/routes/index.tsx renders every EcoSousse screen in 390x844 phone frames; screens live in src/components/eco/. Why: the user asked for a Figma-style screen set, delivered as a clickable prototype.
- Copy is inline via the `useT()` helper `t(en, fr, ar)` from src/components/eco/i18n.tsx; each Phone sets dir="rtl" for Arabic. Why: three languages per string without a key registry.
- Use logical spacing (ms/me/start/end) and `rtl:` variants for arrows. Why: Arabic frames must mirror.
- Bulle AI assistant lives in src/components/eco/bulle.tsx; its on/off state is BulleCtx provided by the board, and answers are scripted (no live AI). Why: prototype only; lavender (--ai) is reserved for AI surfaces.
