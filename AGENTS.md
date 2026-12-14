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

## Showroom copies

`jardin/index.html` is the standalone deliverable the zip is built from; `public/showroom/index.html` is the copy the app serves at `/`. Edit both together so the preview and the downloaded folder never drift.

## Storefront architecture
- Keep the standalone showroom copies identical; the React storefront embeds them only as its hero so the existing camera and lighting remain intact.
- Keep perfume data and pure cart rules in src/lib/perfumes.ts and share a client cart context across content routes so product pages and listings use the same prices and bag.
- Treat the storefront as a local shopping experience without checkout; enquiry forms download validated drafts until the owner supplies a delivery address or a connected service.
- Accept showroom cart messages only from its iframe and the current origin so unrelated frames cannot change the bag.
