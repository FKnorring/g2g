# g2g

Mobile-first Next.js app for planning events with close friends.

- **Product**: read [PRODUCT.md](PRODUCT.md) before planning or building any feature: users, flows, confirmed decisions, constraints.
- **Design**: read [DESIGN.md](DESIGN.md) before editing any `.tsx` file. Its tokens live in `app/globals.css`; use the theme classes (`bg-primary`, `text-meta`, `shadow-e1`, `marker`) over raw values.
- **Copy**: every user-facing string lives in `messages/en_US.json` (fill placeholders with `format()` from `lib/i18n.ts`); components read from it.

## Building UI for new functionality

Take the first rung that fits:

1. **Reuse** a component from `components/ui/`.
2. **Install** from shadcn: find a fit with `npx shadcn@latest search @shadcn -q <term>` and `npx shadcn@latest docs <name>`, add it with `npx shadcn@latest add <name>`, then adapt the generated file to DESIGN.md (sizes, radius, colours, focus ring) the way the existing `components/ui/` files are adapted.
3. **Create** a new component in `components/`, composed from `components/ui/` parts.

`components/ui/` holds shadcn-installed components only; everything g2g-specific goes in `components/`.

## Testing

Work test-first with the `tdd` skill. Every feature ships with tests:

- **Unit** (Vitest): pure logic such as time zones, reminders, name display, access rules.
- **Integration** (Vitest against local Supabase): server actions and queries. Any change to an access rule needs a test proving both the allowed and the denied case.
- **End-to-end** (Playwright, phone viewport): the five core paths only (create + invite, RSVP via Personal link, join via Invite link, sign in + chat, date poll + pick).

Migrations are generated from the Drizzle schema into `supabase/migrations/` and must stay backward compatible (expand first, contract in a later release): `main` deploys straight to production with no previews.

## Agent skills

### Issue tracker

GitHub Issues on FKnorring/g2g, via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` + `docs/adr/` at the repo root, created lazily. See `docs/agents/domain.md`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
