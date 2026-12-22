# g2g

**Get together without the fuss.** g2g is a mobile-first web app for planning get-togethers with close friends: one event, one page, one conversation.

A Host creates an event in seconds and invites people by name. Every Guest gets a **Personal link**: they can read the plan, answer yes / maybe / no and add it to their calendar without creating an account. Guests who sign in can join the event's group chat and get push notifications for host updates, reminders and new messages. Events can start without a date and let Guests vote on one.

g2g is non-profit, English first with i18n built in, and installable as a PWA.

> **Status:** planning is complete and the v1 build has started. The work lives in GitHub Issues: see [Spec: g2g v1](https://github.com/FKnorring/g2g/issues/19) and its sub-issues.

---

## Contents

- [Where everything lives](#where-everything-lives)
- [Picking up work with your agent](#picking-up-work-with-your-agent)
- [Local development](#local-development)
- [Architecture](#architecture)
- [Main user flows](#main-user-flows)
- [Conventions](#conventions)

---

## Where everything lives

Read these in roughly this order. Each one has a single job, so nothing is said twice.

| Document | What it is for |
|---|---|
| [PRODUCT.md](PRODUCT.md) | Who g2g is for, what it does, and the product principles. |
| [GLOSSARY.md](GLOSSARY.md) | The domain vocabulary (Member, Host, Guest, Linked Guest, Personal link, Invite link, RSVP, Date poll, Host update and so on). Use these words in code, tests, issues and UI. |
| [Spec: g2g v1](https://github.com/FKnorring/g2g/issues/19) | The v1 spec: user stories, schema, access matrix, notification rules, screens, testing decisions, out of scope. |
| [docs/adr/](docs/adr) | Architecture decisions and why they were made. Read these before changing anything structural. |
| [DESIGN.md](DESIGN.md) | The visual system: colours, type, spacing, components, rules. Tokens are implemented in `app/globals.css`. |
| [AGENTS.md](AGENTS.md) | Rules every coding agent follows: when to read which doc, how to build UI, how to test. |
| [docs/agents/](docs/agents) | How agent skills talk to the issue tracker, triage labels and domain docs. |
| [Plan g2g v1](https://github.com/FKnorring/g2g/issues/1) (closed) | The planning map: every decision ticket with its full discussion. Read a ticket when you want the reasoning behind a rule in the spec. |

Reference branches (never merged):

- `prototype/event-page` and `prototype/create-event`: the approved clickable prototypes for the two key screens.
- `research/backend-platform`, `research/web-push`, `research/sign-in-providers`, `research/gdpr`: research notes behind the decisions.

---

## Picking up work with your agent

The build is split into **vertical-slice tickets**: each one delivers a small, demoable piece end to end (database, server, UI, tests). Every ticket is a sub-issue of the spec, labelled `ready-for-agent`, with acceptance criteria and native "blocked by" links.

```mermaid
flowchart LR
    A[Open the spec's sub-issues] --> B{Unblocked and unassigned?}
    B -- no --> A
    B -- yes --> C[Assign it to yourself]
    C --> D[Branch from main]
    D --> E[Point your agent at the issue]
    E --> F[Agent reads AGENTS.md, PRODUCT.md, GLOSSARY.md, ADRs, DESIGN.md]
    F --> G[Test-first: red, green, refactor]
    G --> H[Open a PR that closes the issue]
    H --> I{CI green?}
    I -- no --> G
    I -- yes --> J[Merge to main: migrations run, production deploys]
```

1. **Find a ticket.** Open [Spec: g2g v1](https://github.com/FKnorring/g2g/issues/19) and look at its sub-issues. Pick one that is open, has no open blockers ("Blocked by" in the sidebar) and has no assignee.
   ```bash
   gh issue list --label ready-for-agent --state open
   ```
2. **Claim it** by assigning it to yourself before you start, so nobody else picks it up.
   ```bash
   gh issue edit <number> --add-assignee @me
   ```
3. **Branch from `main`.** Keep branches short-lived.
4. **Hand it to your agent.** Any coding agent that reads `AGENTS.md` works (pi, Claude Code, Codex, Cursor and others). A good opening prompt:
   > Implement GitHub issue #<number> in this repo. Follow AGENTS.md. Work test-first.
5. **Let the agent follow the rules.** `AGENTS.md` tells it to read `PRODUCT.md` before planning, `DESIGN.md` before touching any `.tsx` file, to reuse or install shadcn components before writing new ones, and to keep all user-facing text in `messages/en_US.json`.
6. **Open a PR** that references the issue (`Closes #<number>`). CI must be green to merge. Merging to `main` deploys to production; there are no preview deployments.

Useful agent skills if you have them installed: `tdd` for test-first work, `domain-modeling` when a new term or decision comes up (it updates `GLOSSARY.md` and `docs/adr/`), `impeccable` for UI design work, `code-review` before opening a PR.

**When the spec is unclear or wrong**, don't guess. Comment on the ticket, or open a new issue labelled `needs-triage`. If you make a hard-to-reverse architectural choice, add an ADR.

---

## Local development

**Requirements:** Node.js 24, npm, Git, Docker (for local Supabase), the [Supabase CLI](https://supabase.com/docs/guides/local-development/cli/getting-started) and the [GitHub CLI](https://cli.github.com/).

```bash
git clone https://github.com/FKnorring/g2g.git
cd g2g
npm install
npm run dev        # http://localhost:3000
```

The ticket **Walking skeleton: sign in with Google and see Your events** adds the rest of the setup: local Supabase (`supabase start`), `.env.local` (copy `.env.example` and fill it from `supabase status`), database migrations, and the test commands (Vitest unit and integration, Playwright end to end). This section is updated as part of that ticket.

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server. |
| `npm run build` | Production build. |
| `npm run lint` | ESLint. |

---

## Architecture

The decisions behind this design are in [ADR 0001](docs/adr/0001-supabase-vercel-server-side-data.md) (Supabase + Vercel, server-side data access) and [ADR 0002](docs/adr/0002-personal-link-tokens.md) (Personal link tokens).

### System overview

```mermaid
flowchart TB
    subgraph Device["Phone or desktop browser / installed PWA"]
        UI["Next.js pages<br/>(React, shadcn on Base UI, Tailwind)"]
        SW["Service worker<br/>(push + offline cache)"]
    end

    subgraph Vercel["Vercel Hobby, functions in Stockholm (arn1)"]
        RSC["Server components<br/>and server actions"]
        APP["Application layer<br/>one function per user action<br/>+ access checks"]
        DOMAIN["Domain logic<br/>(pure: timing, reminders, names, access policy)"]
        CRON["Scheduler route<br/>(secret-protected)"]
    end

    subgraph Supabase["Supabase, Stockholm (eu-north-1)"]
        AUTH["Auth<br/>Google + Microsoft"]
        DB[("Postgres<br/>via Drizzle")]
        RT["Realtime<br/>private channel per event"]
        SCHED["Supabase Cron<br/>every few minutes"]
    end

    PUSH["Browser push services<br/>(APNs, FCM, Mozilla)"]
    GOOGLE["Google / Microsoft<br/>OAuth"]

    UI -- "requests, server actions" --> RSC
    RSC --> APP
    APP --> DOMAIN
    APP -- "reads and writes" --> DB
    APP -- "broadcast new messages" --> RT
    APP -- "web-push (VAPID)" --> PUSH
    UI -- "sign in" --> AUTH
    AUTH <--> GOOGLE
    UI -- "subscribe (chat only)" --> RT
    SCHED -- "HTTP + shared secret" --> CRON
    CRON --> APP
    PUSH --> SW
    SW --> UI
```

**Key rules:**

- **Browsers never touch tables.** All reads and writes go through server code (Drizzle), with access checks in TypeScript. Row Level Security is on with no permissive policies, as a safety net.
- **Supabase's browser client** is used for exactly two things: signing in, and joining an event's live chat channel.
- **Chat is server-sent.** After a message is saved, the server broadcasts it on the event's private channel. A single database policy decides who may join that channel (the Host and Linked Guests).
- **Supabase Cron drives all timing** (reminders, batched chat notifications, retention), because Vercel Hobby crons run only once a day.
- **No preview deployments.** Only `main` deploys, straight to production. Migrations must be backward compatible.

### Code layers and test seams

```mermaid
flowchart LR
    subgraph UI["UI (app routes, components)"]
        Pages["Pages, sheets, forms"]
    end
    subgraph Server["Server"]
        Actions["Server actions and<br/>route handlers (thin)"]
        App["Application layer<br/>createEvent, rsvp, claimGuest,<br/>joinViaInviteLink, postMessage,<br/>pickPollOption, runDueJobs, ..."]
        Domain["Domain (pure)"]
    end
    subgraph Ports["Ports (faked in tests)"]
        Clock
        Notifier
        Broadcaster
        RateLimiter
    end
    DB[(Postgres)]

    Pages --> Actions --> App
    App --> Domain
    App --> DB
    App --> Clock
    App --> Notifier
    App --> Broadcaster
    App --> RateLimiter
```

Every user action is an application-layer function that takes **who is acting** (a Member, a Personal link holder, an Invite link visitor) and the input, and returns a result or a typed refusal. That function is the main test seam: integration tests call it directly against local Supabase, with fake ports to control time and capture notifications. Pure domain logic gets unit tests; Playwright covers only the five core paths.

### Data model

```mermaid
erDiagram
    MEMBERS ||--o{ EVENTS : hosts
    MEMBERS ||--o| MEMBER_SETTINGS : has
    MEMBERS ||--o{ GUESTS : "linked as"
    MEMBERS ||--o{ MESSAGES : writes
    MEMBERS ||--o{ PUSH_SUBSCRIPTIONS : has
    EVENTS ||--o{ GUESTS : "guest list"
    EVENTS ||--o{ HOST_UPDATES : has
    EVENTS ||--o{ MESSAGES : "group chat"
    EVENTS ||--o| DATE_POLLS : "while Date TBD"
    DATE_POLLS ||--o{ DATE_POLL_OPTIONS : offers
    DATE_POLL_OPTIONS ||--o{ DATE_POLL_VOTES : receives
    GUESTS ||--o{ DATE_POLL_VOTES : casts
    GUESTS |o--o{ GUESTS : "invited by"

    EVENTS {
        uuid id
        uuid host_member_id
        text title
        date start_date
        time start_time
        text time_zone
        text tint
        text invite_link_token
        bool invite_link_enabled
        timestamptz cancelled_at
        timestamptz ended_at
    }
    GUESTS {
        uuid id
        uuid event_id
        uuid member_id "set when linked"
        text name "one full-name field"
        text personal_link_token
        text rsvp "yes, maybe, no or null"
        uuid invited_by_guest_id
        text joined_via
        timestamptz removed_at
    }
```

The Host is not a Guest row. Connections (Members who have shared an event) are derived, not stored. The full schema and the access matrix are in the spec.

---

## Main user flows

### 1. Host creates an event and invites people

```mermaid
sequenceDiagram
    actor Host
    participant App as g2g
    participant DB as Postgres
    actor Friend as Friend (WhatsApp, Messages)

    Host->>App: Sign in (Google or Microsoft)
    Host->>App: New event: title, when, where, paper colour
    App->>DB: create event (+ Invite link token)
    App-->>Host: Invite people
    Host->>App: Add "Jonas Berg" (typed name)
    App->>DB: create Guest + Personal link token
    Host->>App: Add a Connection
    App->>DB: create Linked Guest
    App-->>Friend: Push: "You're invited to ..."
    Host->>App: Send (share sheet)
    App-->>Host: Prefilled message + Personal link
    Host->>Friend: Sends link in their usual chat app
    App->>DB: mark link sent
```

### 2. Guest answers through a Personal link (no account)

```mermaid
sequenceDiagram
    actor Guest
    participant App as g2g
    participant DB as Postgres

    Guest->>App: Open /p/{token}
    App->>DB: look up Guest by token
    alt token unknown, reset or Guest removed
        App-->>Guest: "This link no longer works"
    else valid
        App-->>Guest: Event page: "Hi Jonas, are you coming?"
        Note over App,Guest: Sets a device cookie for this event.<br/>Opening a link never changes anything.
        Guest->>App: Tap Yes
        App->>DB: save RSVP
        App-->>Guest: Marker sweeps in: "You're going"
        Guest->>App: Add to calendar
        App-->>Guest: Google / Apple (.ics) / Outlook
    end
```

### 3. Turning a Personal link into an account, and forwarded links

```mermaid
flowchart TD
    Open["Someone opens a Personal link"] --> Linked{"Is the Guest linked<br/>to a Member?"}
    Linked -- yes --> Cont["Continue as {name}<br/>(sign-in required)<br/>or I'm someone else"]
    Linked -- no --> Answered{"Has the Guest<br/>already answered?"}
    Answered -- no --> AsGuest["Treated as that Guest"]
    Answered -- yes --> Device{"Same device that<br/>answered?"}
    Device -- yes --> AsGuest
    Device -- no --> AreYou["Are you {name}?"]
    AreYou -- "Yes, that's me" --> AsGuest
    AreYou -- "I'm someone else" --> NewGuest["Type your name: new Guest,<br/>Invited by {name}"]
    Cont -- "I'm someone else" --> NewGuest
    AsGuest -- "Sign in to chat" --> Claim["Guest becomes a Linked Guest<br/>(merged if the Member was<br/>already on this event)"]
```

### 4. Joining through the Invite link

```mermaid
flowchart TD
    Open["Someone opens /i/{token}"] --> Valid{"Link valid and<br/>joining turned on?"}
    Valid -- no --> Stop["This link no longer works /<br/>Joining by link is turned off"]
    Valid -- yes --> Preview["Preview: details, host updates,<br/>guest list (no chat)"]
    Preview --> Signed{"Signed in?"}
    Signed -- yes --> Removed{"Removed by<br/>the Host before?"}
    Removed -- yes --> Stop2["Can't rejoin by link"]
    Removed -- no --> Join1["Join as yourself (one tap)"]
    Signed -- no --> Pick{"Name already<br/>on the list?"}
    Pick -- "yes, unanswered and unlinked" --> Join2["Pick your name"]
    Pick -- no --> Join3["Type your name:<br/>new Guest (rate limited)"]
```

### 5. Group chat (live)

```mermaid
sequenceDiagram
    actor A as Linked Guest A
    participant App as Server (application layer)
    participant DB as Postgres
    participant RT as Supabase Realtime
    actor B as Linked Guest B

    A->>RT: Join private channel for the event
    B->>RT: Join private channel for the event
    Note over RT: Policy allows only the Host and Linked Guests
    A->>App: postMessage("Can I bring Catan?")
    App->>App: check access and rate limit
    App->>DB: save message
    App->>RT: broadcast message
    RT-->>B: new message appears
    RT-->>A: confirms "Sending..." to sent
    Note over B: Connection drops, then returns
    B->>App: fetch messages since last received id
    App-->>B: missed messages (no gaps, no duplicates)
```

Guests without an account can read the chat through their Personal link but can't write. Visitors who haven't joined through the Invite link can't see it at all.

### 6. Date poll

```mermaid
sequenceDiagram
    actor Host
    participant App as g2g
    actor Guests

    Host->>App: Create event with "Not decided" + 3 date options
    App-->>Guests: Push: "Help pick a date for Game night"
    Guests->>App: Tick every option that works
    App-->>Host: Votes and voters, per option
    Host->>App: Pick "Fri 14 Mar, 19:00"
    App->>App: Set the date, close the poll
    App-->>Guests: Automatic host update + push: "Date set: Friday 14 March, 19:00"
    Note over Guests: RSVPs are kept. Calendar and reminders switch on.
```

### 7. Notifications and the scheduler

```mermaid
flowchart LR
    subgraph Immediate["Sent immediately by the action"]
        HU["Host update<br/>(incl. date, time, location changes)"] --> LG1["All Linked Guests"]
        PO["Date poll opened"] --> LG2["All Linked Guests"]
        CN["Added as a Connection"] --> M["That Member"]
    end
    subgraph Scheduled["Sent by the scheduler (Supabase Cron, every few minutes)"]
        R["Reminders: 10:00 the day before<br/>and 2 hours before"] --> GM["Going and Maybe<br/>Linked Guests"]
        CD["Chat digest: max 1 per event<br/>per 15 min"] --> CH["Host + Linked Guests<br/>not viewing the chat"]
        GA["Guest activity digest"] --> H["Host"]
        RET["Retention: delete events 12 months<br/>after they end (notice at 30 days)"] --> H
    end
```

Push goes only to Members who turned it on, filtered by their settings (Reminders, Host updates, Chat, Guest activity, and per-event Mute chat). On iPhone, push needs the app added to the Home Screen first.

### 8. Event lifecycle

```mermaid
stateDiagram-v2
    [*] --> DateTBD: created without a date
    [*] --> Upcoming: created with a date
    DateTBD --> Upcoming: Host sets the date or picks a poll option
    Upcoming --> Upcoming: Host edits (date, time or location change posts a host update)
    Upcoming --> Cancelled: Host cancels
    DateTBD --> Cancelled: Host cancels
    Upcoming --> Ended: end time, 4 am the next day, or End event now
    Ended --> Deleted: 12 months later, or Host deletes
    Cancelled --> Deleted: 12 months later, or Host deletes
    Upcoming --> Deleted: Host deletes
    DateTBD --> Deleted: Host deletes
    Deleted --> [*]
```

After an event ends, RSVPs lock and the page reads "Happened on ..."; the chat stays open until the event is deleted.

---

## Conventions

- **Vocabulary:** use the terms in [GLOSSARY.md](GLOSSARY.md) everywhere. If you need a new one, add it there first.
- **Copy:** every user-facing string goes in `messages/en_US.json`. Format dates, times and plurals with `Intl`. No uppercase via CSS; leave room for longer translations.
- **UI:** read [DESIGN.md](DESIGN.md) first. Reuse `components/ui/` (shadcn only), install from shadcn if needed and adapt it to the design system, otherwise create a component in `components/`.
- **Tests:** test-first. Every feature ships with tests; access-rule changes need both allowed and denied cases.
- **Migrations:** generated from the Drizzle schema; backward compatible (add first, remove in a later release).
- **Decisions:** hard-to-reverse choices get an ADR in [docs/adr/](docs/adr).
- **Scope:** check the spec's Out of scope section before adding features. Ideas for after v1 belong in new issues labelled `needs-triage`.
