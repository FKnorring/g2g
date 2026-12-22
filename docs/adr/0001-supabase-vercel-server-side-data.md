# Supabase (Stockholm) + Vercel Hobby, server-side data access

g2g runs on Supabase in `eu-north-1` (Postgres, Auth, Realtime, Cron) and is hosted on Vercel Hobby with functions pinned to `arn1`. Supabase was the only option with database, third-party sign-in, guest-to-account linking, realtime and a sub-daily scheduler all on a free tier with Swedish data residency; it also stays standard Postgres, so lock-in is low.

## Consequences

- **Data access is server-side only.** Next.js server components and server actions read and write through Drizzle, with authorization in TypeScript. `supabase-js` is used only for Auth and Realtime. RLS is enabled with no permissive policies on app tables, as a backstop: browsers never touch tables directly.
- **Chat is Realtime Broadcast on a private channel per event**, sent by the server after a message is saved. The only RLS policy needed is on `realtime.messages`, deciding who may join an event's channel. Clients never subscribe to Postgres Changes.
- **Supabase Cron drives all timing.** Vercel Hobby crons run at most daily, so a Supabase Cron job calls a secret-protected Next.js route every few minutes; that route sends due reminders with `web-push`. The same job keeps the free project from pausing after a week idle.
- **Environments:** local Supabase via the CLI (Docker) with migrations in the repo; one hosted project for production. Vercel preview deployments are disabled: only `main` deploys, straight to production, so new code never runs against an un-migrated schema or real data from a preview.
- **Sign-in:** Google and Microsoft at launch. Apple later (USD 99/yr Developer Program unless g2g becomes a non-profit legal entity); Facebook later (Meta requires business verification before Facebook Login can go live).
- **Known risks:** Vercel Hobby is "non-commercial" only and can be terminated without notice; Supabase Free has no backups. Both are accepted for v1; Postgres + Next.js keep a move to another host contained.

## Considered options

- **Neon + Better Auth + Pusher/Ably**: more moving parts; Neon Realtime is beta and Frankfurt-only in the EU.
- **Convex**: non-SQL with high lock-in, Facebook sign-in unsupported, and live data is client-only, which clashes with the server-first Next 16 design.
- **Firebase**: scheduled functions need the paid Blaze plan, Auth processes data only in the US, and no Postgres.
