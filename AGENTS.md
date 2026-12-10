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

- The Supabase schema is the user's own and pre-existing: build on its tables as they are; no new tables, no policy or grant changes unless the user asks. Why: the user forbade duplicates and security changes.
- Data is read and written from the browser with `@/integrations/supabase/client` so the database's row-level security decides access; query definitions live in `src/lib/appraisal-data.ts`. Why: keeps one source of truth for permissions.
- Signed-in pages live under `src/routes/_authenticated/`; components there read the person's organization and role with `useMembership()` and gate add/edit controls with `canEditRecords` (`src/lib/permissions.ts`). Why: one place for the view-only rule.
- "Appraisal job" in the UI is the `assignments` table. Why: the user's wording differs from the schema.
- Rules that decide how jobs are grouped (outstanding, in progress, overdue) live in `src/lib/job-rules.ts` with tests in `src/test/job-rules.test.ts`; pages call them instead of comparing stages inline. Why: one definition for every screen.
- The signed-in landing page is `/home`; `/` and sign-in redirect there. Why: the user asked for a home/overview page.
