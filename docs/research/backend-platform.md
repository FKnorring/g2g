# Research: Backend platform options for g2g on free tiers

**Date checked:** during this research run. The fetched official pages show "last updated" stamps up to 2026-12-18, so the figures below reflect that period. Pricing pages change often, so re-check them before committing.
**Scope:** Supabase; Neon (+ Drizzle) + Auth.js/Better Auth + Pusher/Ably; Convex; Firebase. All are assumed to be hosted alongside a Next.js 16 app on Vercel Hobby.
**Evidence labels:** **[D]** means the source states it directly. **[I]** means it is my inference or interpretation.

## Summary

Supabase, Neon + Better Auth (+ Neon Realtime or Pusher/Ably) and Convex can all run g2g at $0. Firebase can run the data, auth and realtime parts on its free Spark plan, but Cloud Functions, including scheduled ones, need the Blaze plan, which requires a billing account. Firebase is also NoSQL rather than Postgres.

Vercel Hobby limits every option the same way:
- Hobby allows personal or non-commercial use only.
- Cron jobs can run at most once a day.
- Functions run in a single region, which defaults to `iad1` in the US.

Hourly or precise reminders therefore need the backend's own scheduler. Supabase Cron, Convex scheduled functions/crons and Neon Function Triggers all provide one.

The free-tier limit most likely to break first differs by option:
- **Supabase:** projects pause after a week of low activity.
- **Neon:** each project gets 100 compute-unit hours (CU-hours) a month, and compute always scales to zero after 5 minutes idle.
- **Convex:** team-wide caps of 0.5 GB database and 1 GB/month egress.
- **Pusher:** 100 concurrent connections.
- **Ably:** 500 monthly active users (MAU).
- **Firebase:** daily Firestore quotas, and no functions at all on the free plan.

## Comparison table

| | Supabase Free | Neon Free + Better Auth (+ Neon Realtime or Pusher/Ably) | Convex Free | Firebase Spark |
|---|---|---|---|---|
| Data model | Postgres, 500 MB per project | Postgres, 1 GB per project; Drizzle works **[I]** | Document DB with TypeScript functions, 0.5 GB per team | NoSQL Firestore/RTDB, 1 GiB. Postgres (SQL Connect) is only a 3-month trial |
| Apple / Google / Facebook sign-in | All three listed | Self-hosted Better Auth: Apple and Facebook docs confirmed, Google assumed **[I]**. Neon *Managed* Better Auth docs name only Google | Convex Auth officially supports Google and Apple. Facebook only as an "unsupported" Auth.js provider, or via Clerk/Auth0/custom OIDC | Google and Facebook documented, Apple has its own guide |
| Realtime for a per-event thread | Realtime: 200 concurrent connections, 100 msg/s, 2M msgs/month | Neon Realtime (beta, free, EU only in Frankfurt), or Pusher Sandbox (100 connections, 200k msgs/day), or Ably Free (500 MAU) | Built-in reactive queries, 1,000 concurrent sessions; subscription updates count as function calls (1M/month) | Firestore listeners (50K reads/day), RTDB (100 simultaneous connections) |
| Scheduled reminders | Supabase Cron (pg_cron), every second up to yearly | Neon Functions with cron Function Triggers. Vercel Hobby cron is daily only | Scheduled functions and cron jobs are on the Free plan | Scheduled functions need Blaze (Cloud Scheduler $0.10/job/month; 3 jobs free per Google account) |
| Next.js 16 App Router | `@supabase/ssr`; docs cover Next 16 `proxy.ts` | Better Auth says it is "fully compatible with Next.js 16"; Neon Auth has a Next server SDK | App Router documented. Live data needs Client Components; server-side auth via Clerk/Auth0 SDKs | Web SDK documented. No App Router guidance found in the pages fetched |
| EU / Sweden region | Stockholm `eu-north-1`, plus other EU regions | Frankfurt `aws-eu-central-1` (Postgres, Auth, Functions, Realtime); London has Postgres and Auth only. Pusher `eu` cluster is in Ireland; Ably EU routing is not on its free plan | EU West (Ireland), with no free-limit penalty | Firestore in `europe-north2` (Stockholm) or `eur3` |
| What breaks first on free | Pause after 7 days of low activity; 2 active projects; 5 GB egress | 100 CU-hours/project/month, then compute suspends; scale-to-zero cannot be disabled (cold starts **[I]**); Pusher 100 connections | 0.5 GB DB and 1 GB egress per team; after that, writes "may fail" and HTTP errors are possible | 20K writes/50K reads per day; product shuts off for the rest of the month; no functions |
| Lock-in | Low to medium: standard Postgres, Docker self-host available | Low: standard Postgres, open-source Better Auth. Realtime/Functions are Neon-specific | Medium to high: proprietary data/function model, though the backend is FSL-licensed and self-hostable | High: proprietary NoSQL and Google Cloud services |
| Viability for g2g at $0 | **Viable** | **Viable**, with more moving parts and beta pieces | **Viable**, if a non-SQL model and Facebook via a third party are acceptable | **Conditionally viable**: reminders need Blaze (card on file) or an external trigger, and there is no Postgres |

## Cross-cutting: Vercel Hobby (applies to every option)

- **[D]** "You shall only use the Services under a Hobby plan for your personal or non-commercial use." Vercel may also "shut down and terminate projects or deployments using the Hobby plan without notice for any reason or no reason." ([Vercel Terms](https://vercel.com/legal/terms))
  - **[I]** A non-profit app with no revenue looks like non-commercial use, but the terms do not define "non-commercial". Treat this as a residual risk.
- **[D]** Cron on Hobby:
  - Limited to "Once per day"; more frequent expressions "will fail during deployment".
  - Precision is "Within the scheduled UTC hour".
  - Up to 100 cron jobs per project.
  - Cron Jobs are "legacy" and "will be migrated to Schedules".

  ([Vercel cron usage & pricing](https://vercel.com/docs/cron-jobs/usage-and-pricing))
- **[D]** Hobby includes 1,000,000 function invocations, 4 hours of Active CPU, 100 GB Fast Data Transfer and a 300 s maximum function duration. If you exceed a limit you "wait until 30 days have passed" before using that feature again. ([Vercel Hobby](https://vercel.com/docs/plans/hobby))
- **[D]** A paused Hobby team "doesn't resume on its own". ([Vercel fair use](https://vercel.com/docs/limits/fair-use-guidelines))
- **[D]** Functions on Hobby run in a "Single region"; "New projects default to Washington, D.C., USA (`iad1`)". ([Vercel regions](https://vercel.com/docs/functions/configuring-functions/region))
  - **[I]** Change the default to an EU region close to the chosen database region.

## Per-option facts

### 1. Supabase (Free)

**Limits**
- **[D]** 500 MB database per project and 2 active projects. ([pricing](https://supabase.com/pricing))
- **[D]** 50,000 MAU, plus 50,000 Third-Party MAU. ([pricing](https://supabase.com/pricing))
- **[D]** 5 GB egress, 1 GB file storage, 500,000 Edge Function invocations, and no backups or point-in-time recovery. ([pricing](https://supabase.com/pricing))

**Pausing**
- **[D]** "Free projects are paused after 1 week of inactivity." ([pricing](https://supabase.com/pricing))
- **[D]** "A few user requests to the database each day" usually prevents a pause. A paused project can be restored "for up to 1 year". ([Project Pausing](https://supabase.com/docs/guides/platform/free-project-pausing))
- An older changelog said 90 days; see Contradictions.

**Realtime**
- **[D]** Free limits: 200 concurrent connections, 100 messages/s, 100 channel joins/s, 100 channels per connection, 256 KB broadcast payload. ([Realtime limits](https://supabase.com/docs/guides/realtime/limits))
- **[D]** 2M messages/month. ([pricing](https://supabase.com/pricing))
- **[I]** One channel per event fits g2g's small groups.

**Auth**
- **[D]** Apple, Facebook and Google are all listed social providers. ([Social login](https://supabase.com/docs/guides/auth/social-login))

**Scheduling**
- **[D]** Supabase Cron (pg_cron) jobs can "run anywhere from every second to once a year". They can run SQL or "make an HTTP request". Recommended: no more than 8 concurrent jobs, each under 10 minutes. ([Cron](https://supabase.com/docs/guides/cron))
- **[I]** This could call a Vercel route or an Edge Function to send web-push reminders, which gets around Vercel Hobby's once-a-day cron limit.

**Next.js 16**
- **[D]** `@supabase/ssr` provides cookie sessions and needs `proxy.ts`. The docs say: "Next.js renamed this file in version 16." ([Next.js SSR guide](https://supabase.com/docs/guides/auth/server-side/nextjs))

**EU region**
- **[D]** "North EU (Stockholm), `eu-north-1`" is available. Regions can't be changed later. The general "Europe" region includes non-EU London and Zurich, so pick a specific region for residency. ([Regions](https://supabase.com/docs/guides/platform/regions))

**Lock-in**
- **[D]** Can be self-hosted via Docker. It is "community-supported", and some managed features are missing. ([Self-hosting](https://supabase.com/docs/guides/self-hosting))

### 2. Neon (Free) + Drizzle + Better Auth / Auth.js + realtime

**Database limits**
- **[D]** 100 projects; 1 GB storage per project (20 GB total); 5 GB public transfer per project per month. ([Neon plans](https://neon.com/docs/introduction/plans))
- **[D]** 100 CU-hours per project per month. When they run out, "compute is suspended until the next billing period".
- **[D]** Scale-to-zero: "5 min inactivity; cannot disable".
- **[D]** "None of these limits delete your data."

**Neon Managed Better Auth**
- **[D]** Up to 60,000 MAU per project on Free. Runs in the same region as the database. ([About Managed Better Auth](https://neon.com/docs/auth/about))
- **[D]** The shared Google client is "for development only". Apple and Facebook are not named in Neon's auth docs. ([Auth overview](https://neon.com/docs/auth/overview))

**Self-hosted Better Auth**
- **[D]** Docs exist for Apple (needs an Apple Developer account; no localhost/non-HTTPS; client secret must be rotated at most every 6 months; email is returned only on first sign-in). ([Better Auth Apple](https://www.better-auth.com/docs/authentication/apple))
- **[D]** Docs exist for Facebook. ([Better Auth Facebook](https://www.better-auth.com/docs/authentication/facebook))
- **[D]** "Better Auth is fully compatible with Next.js 16" (the middleware file is now `proxy`). ([Better Auth Next.js](https://www.better-auth.com/docs/integrations/next))
- **[I]** Google support is assumed. Its provider page was not fetched.

**Auth.js**
- **[D]** The docs cover `next-auth@5.0.0-beta` and link to "Migrate to Better Auth". ([Auth.js](https://authjs.dev/getting-started))
- **[I]** v5 is still labelled beta, and the docs steer users to Better Auth. That is a maintenance-direction signal against choosing Auth.js now.

**Realtime: Neon Realtime (beta)**
- **[D]** "Free to use during the beta". Database compute and egress are still billed. Queries must be deterministic (no `now()`). In the EU, only `aws-eu-central-1` is available. ([Neon Realtime](https://neon.com/docs/realtime/overview))
- **[D]** The SDK says "APIs are subject to change". ([TS SDK](https://neon.com/docs/realtime/sdks/typescript))

**Realtime: Pusher Sandbox (free)**
- **[D]** 200k messages/day and 100 concurrent connections. Publishing 1 message to 50 subscribers counts as 51 messages. ([Pusher pricing](https://pusher.com/channels/pricing/))
- **[D]** EU cluster `eu` in Ireland. ([Pusher clusters](https://pusher.com/docs/channels/miscellaneous/clusters/))

**Realtime: Ably Free**
- **[D]** 500 MAU, and every Ably user who connects counts. "Regional constraints (EU/US/AUS routing)" is not included on Free. ([Ably pricing](https://ably.com/pricing))

**Scheduling**
- **[D]** Neon Functions can be invoked "on a cron schedule" via Function Triggers. In the EU they are available only in Frankfurt. They "aren't a job queue". ([Neon Functions](https://neon.com/docs/compute/functions/overview))
- **[D]** The Free plan includes 1M invocations per project. ([Neon pricing](https://neon.com/pricing))

**EU region**
- **[D]** Frankfurt and London are available. There is no Stockholm region. Region is fixed per project. ([Neon regions](https://neon.com/docs/introduction/regions))

**Lock-in**
- **[I]** Low for Postgres, Drizzle and Better Auth. Higher if you adopt Neon Realtime or Functions.

### 3. Convex (Free)

**Limits**
- **[D]** 0.5 GB database storage; 1 GB/month DB I/O; 1M function calls/month; 1 GB file storage; 1 GB/month egress. ([pricing](https://www.convex.dev/pricing), [limits](https://docs.convex.dev/production/state/limits))
- **[D]** Usage is "shared across all projects and regions on a team".
- **[D]** 1,000 concurrent sessions; 8 concurrent scheduled jobs.
- **[D]** Function calls include "scheduled executions, subscription updates".
- **[D]** The Free plan is "For personal projects and prototypes". The FAQ says it suits "a personal project to use with friends". ([pricing FAQ](https://www.convex.dev/pricing/faq))

**Over limit**
- **[D]** After the limits are hit, "new mutations… may fail" and the deployment "may return HTTP errors". Convex will "never delete a record" written by a successful mutation. ([limits](https://docs.convex.dev/production/state/limits), [FAQ](https://www.convex.dev/pricing/faq))
- No inactivity pausing is documented in the pages fetched. Only manual pausing is documented: [Pausing a Deployment](https://docs.convex.dev/production/pause-deployment).

**Auth**
- **[D]** Convex Auth "supports using GitHub, Google and Apple". Other Auth.js providers can be tried, but "we don't provide support". ([Convex Auth OAuth](https://labs.convex.dev/auth/config/oauth))
- **[D]** Clerk, Auth0, WorkOS and custom OIDC are also documented. ([Convex auth](https://docs.convex.dev/auth))

**Scheduling**
- **[D]** Scheduled functions can run "minutes, days, and even months in the future", and cron jobs run on a recurring basis. ([Scheduling](https://docs.convex.dev/scheduling))
- **[I]** This maps naturally to a per-event reminder.

**Next.js**
- **[D]** App Router is documented. Reactive data "must happen on the client". Server-side `ctx.auth` "need[s] the Next.js specific SDKs provided by Clerk and Auth0". ([Convex Next.js](https://docs.convex.dev/client/nextjs/app-router/))
- **[I]** This may sit awkwardly with a Cache Components / server-first design and with Convex Auth on the server. Needs a check.

**EU region**
- **[D]** `aws-eu-west-1` (Ireland) is available. Paid usage outside the US is billed at 1.3×; free limits are the same in every region. Region can't be changed later. ([Regions](https://docs.convex.dev/production/regions), [pricing](https://www.convex.dev/pricing))

**Lock-in**
- **[D]** The backend is open source under FSL Apache 2.0, converting to Apache-2.0 after 2 years, and can be self-hosted. ([Self-hosting](https://docs.convex.dev/self-hosting))
- **[I]** The data and function model is proprietary, so migrating off means a rewrite.

### 4. Firebase (Spark)

**Data model**
- **[D]** Firestore Standard: 1 GiB stored, 50K reads/day, 20K writes/day, 20K deletes/day, 10 GiB/month egress. ([Firebase pricing](https://firebase.google.com/pricing))
- **[D]** SQL Connect / Cloud SQL Postgres is only a "3 month no-cost trial", after which the instance is archived and later deleted.

**Over limit**
- **[D]** Usage of that product is "shut off for the remainder of that month", for all apps in the project. ([Pricing plans](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans))

**Auth**
- **[D]** 50K MAU. Google and Facebook are documented; Apple has its own web guide. ([pricing](https://firebase.google.com/pricing), [Auth web](https://firebase.google.com/docs/auth/web/start), [Apple](https://firebase.google.com/docs/auth/web/apple))

**Realtime**
- **[D]** Realtime Database allows 100 simultaneous connections on Spark. Cloud Messaging (FCM) is no-cost. ([pricing](https://firebase.google.com/pricing))

**Scheduling**
- **[D]** Cloud Functions on Spark: "Not applicable". ([pricing](https://firebase.google.com/pricing))
- **[D]** "Cloud Functions for Firebase requires that your project be on the Blaze pricing plan." ([Functions FAQ](https://firebase.google.com/docs/functions/faq-and-troubleshooting))
- **[D]** Scheduled functions use Cloud Scheduler at $0.10/job/month, with 3 jobs free per Google account. ([Schedule functions](https://firebase.google.com/docs/functions/schedule-functions?gen=2nd))
- **[I]** On Spark, reminders would need a Vercel daily cron or an external trigger.

**EU region**
- **[D]** Firestore regional `europe-north2` (Stockholm) is available, and multi-region `eur3`. Location can't be changed later. ([Firestore locations](https://firebase.google.com/docs/firestore/locations))

**Next.js App Router**
- No primary-source guidance was found in the pages fetched.

**Lock-in**
- **[I]** High: proprietary NoSQL and Google Cloud services.

## Contradictions

- **Supabase restore window.** The current docs say a paused Free project can be restored "for up to 1 year" ([pausing docs](https://supabase.com/docs/guides/platform/free-project-pausing)). A June 2024 changelog said 90 days ([changelog](https://supabase.com/changelog/27497-paused-free-plan-projects-are-restorable-for-90-days)). I'm treating the current docs as authoritative.
- **Neon inactivity deletion.** The regions page says Free projects inactive for 90+ days "are subject to deletion as of October 5, 2026", but only in the deprecated-Azure note ([Neon regions](https://neon.com/docs/introduction/regions)). The plans page says no limit deletes data. The Neon pricing FAQ "Does Neon pause Free plan projects when they are inactive?" had no answer text in the extracted content.

## Open risks / missing evidence

- **Vercel "non-commercial".** It is undefined in the terms. Hobby can also be terminated "without notice", which is a platform risk for every option.
- **Neon Managed Better Auth with Apple/Facebook.** Not confirmed. Self-hosted Better Auth (running on Vercel) does support both.
- **Neon Realtime** is beta, with APIs subject to change and pricing after the beta unknown.
- **Convex server-side auth.** How Convex Auth works with Next.js server-side and Cache Components is unverified; the docs point to Clerk/Auth0 for server-side auth.
- **Postgres connection limits.** Supabase/Neon free-tier connection or pooler limits under Vercel serverless were not checked.
- **Web Push delivery.** No platform provides browser Web Push directly except Firebase FCM. **[I]** With the others, the app sends VAPID pushes itself from Vercel or backend functions. Not researched here.
- **Commercial-use clauses.** None found in the Supabase, Neon, Convex or Firebase free-tier pages that were extracted. Their terms of service were not read.

## Sources

**Kept (official, all fetched or searched during this run)**

Vercel:
- [Terms](https://vercel.com/legal/terms)
- [Hobby plan](https://vercel.com/docs/plans/hobby)
- [Cron pricing](https://vercel.com/docs/cron-jobs/usage-and-pricing)
- [Fair use](https://vercel.com/docs/limits/fair-use-guidelines)
- [Function regions](https://vercel.com/docs/functions/configuring-functions/region)

Supabase:
- [Pricing](https://supabase.com/pricing)
- [Pausing](https://supabase.com/docs/guides/platform/free-project-pausing)
- [Regions](https://supabase.com/docs/guides/platform/regions)
- [Realtime limits](https://supabase.com/docs/guides/realtime/limits)
- [Cron](https://supabase.com/docs/guides/cron)
- [Social login](https://supabase.com/docs/guides/auth/social-login)
- [Next.js SSR](https://supabase.com/docs/guides/auth/server-side/nextjs)
- [Self-hosting](https://supabase.com/docs/guides/self-hosting)

Neon:
- [Pricing](https://neon.com/pricing)
- [Plans](https://neon.com/docs/introduction/plans)
- [Regions](https://neon.com/docs/introduction/regions)
- [Auth overview](https://neon.com/docs/auth/overview)
- [About Managed Better Auth](https://neon.com/docs/auth/about)
- [Realtime](https://neon.com/docs/realtime/overview)
- [Functions](https://neon.com/docs/compute/functions/overview)

Better Auth:
- [Next.js](https://www.better-auth.com/docs/integrations/next)
- [Apple](https://www.better-auth.com/docs/authentication/apple)
- [Facebook](https://www.better-auth.com/docs/authentication/facebook)

Auth.js:
- [Getting started](https://authjs.dev/getting-started)

Pusher:
- [Pricing](https://pusher.com/channels/pricing/)
- [Clusters](https://pusher.com/docs/channels/miscellaneous/clusters/)

Ably:
- [Pricing](https://ably.com/pricing)

Convex:
- [Pricing](https://www.convex.dev/pricing)
- [Pricing FAQ](https://www.convex.dev/pricing/faq)
- [Limits](https://docs.convex.dev/production/state/limits)
- [Regions](https://docs.convex.dev/production/regions)
- [Auth](https://docs.convex.dev/auth)
- [Convex Auth OAuth](https://labs.convex.dev/auth/config/oauth)
- [Scheduling](https://docs.convex.dev/scheduling)
- [Next.js App Router](https://docs.convex.dev/client/nextjs/app-router/)
- [Self-hosting](https://docs.convex.dev/self-hosting)

Firebase:
- [Pricing](https://firebase.google.com/pricing)
- [Pricing plans](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans)
- [Firestore locations](https://firebase.google.com/docs/firestore/locations)
- [Auth web](https://firebase.google.com/docs/auth/web/start)
- [Apple auth](https://firebase.google.com/docs/auth/web/apple)
- [Schedule functions](https://firebase.google.com/docs/functions/schedule-functions?gen=2nd)
- [Functions FAQ](https://firebase.google.com/docs/functions/faq-and-troubleshooting)

**Rejected / deprioritized**
- RapidDev, Crontap, DeepWiki and Zenn articles: third-party, not primary.
- Convex Discord thread on pausing: community content, not docs.
- Pusher 2016 blog: stale; the clusters docs page supersedes it.
