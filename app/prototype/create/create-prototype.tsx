"use client";

// PROTOTYPE (throwaway branch prototype/create-event): rough, clickable
// create-event + invite flow to react to. Copy is inline on purpose.

import { useState } from "react";
import {
  ArrowLeftIcon,
  CalendarDaysIcon,
  CheckIcon,
  CopyIcon,
  LinkIcon,
  PlusIcon,
  SearchIcon,
  Share2Icon,
  UserPlusIcon,
  XIcon,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type When = "datetime" | "date" | "tbd";
type Tint = "mint" | "lilac" | "peach" | "sky" | "rose";
type Guest = { name: string; connection: boolean };

const TINTS: { value: Tint; label: string; swatch: string }[] = [
  { value: "mint", label: "Mint", swatch: "bg-[#cfeedd]" },
  { value: "lilac", label: "Lilac", swatch: "bg-[#e3d8ff]" },
  { value: "peach", label: "Peach", swatch: "bg-[#ffdcc4]" },
  { value: "sky", label: "Sky", swatch: "bg-[#d3e4ff]" },
  { value: "rose", label: "Rose", swatch: "bg-[#ffd3d8]" },
];

const CONNECTIONS = [
  "Jonas Berg",
  "Mira Lindqvist",
  "Oskar Nyström",
  "Johanna Wallenberg-Svensson",
  "Ali Hassan",
  "Noah Eriksson",
  "Leo Petersson",
];

const initials = (n: string) => {
  const p = n.trim().split(/\s+/);
  return ((p[0]?.[0] ?? "") + (p.length > 1 ? p[p.length - 1][0] : p[0]?.[1] ?? "")).toUpperCase();
};

export function CreatePrototype() {
  const [step, setStep] = useState<"form" | "invite" | "done">("form");
  const [title, setTitle] = useState("");
  const [tint, setTint] = useState<Tint>("peach");
  const [guests, setGuests] = useState<Guest[]>([]);

  return (
    <div data-tint={step === "form" ? undefined : tint} className="flex min-h-svh flex-col">
      <div className="flex flex-wrap items-center gap-1.5 border-b border-dashed border-foreground/30 px-3 py-2 text-meta">
        <span className="font-semibold text-muted-foreground">Prototype:</span>
        {(["form", "invite", "done"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setStep(s)}
            className={`rounded-full px-3 py-1 font-semibold ${step === s ? "bg-foreground text-background" : "bg-sheet shadow-e1"}`}
          >
            {s === "form" ? "1 · Event" : s === "invite" ? "2 · Invite people" : "3 · Event page"}
          </button>
        ))}
      </div>

      {step === "form" && (
        <EventForm
          title={title}
          setTitle={setTitle}
          tint={tint}
          setTint={setTint}
          onCreate={() => setStep("invite")}
        />
      )}
      {step === "invite" && (
        <InviteStep title={title || "Board game night"} guests={guests} setGuests={setGuests} onDone={() => setStep("done")} />
      )}
      {step === "done" && (
        <div className="mx-auto flex w-full max-w-160 flex-1 flex-col items-start gap-3 rounded-t-2xl bg-sheet p-6 shadow-e1 sm:mt-6 sm:rounded-2xl">
          <p className="text-meta text-muted-foreground">(Lands on the event page; see the event page prototype.)</p>
          <h1 className="font-heading text-display">{title || "Board game night"}</h1>
          <p>{guests.length} guests invited.</p>
        </div>
      )}
    </div>
  );
}

function AppBar({ title, onBack }: { title: string; onBack?: () => void }) {
  return (
    <div className="mx-auto flex h-14 w-full max-w-160 items-center gap-1 px-2 sm:px-6">
      <Button variant="ghost" size="icon" aria-label="Back" onClick={onBack}>
        <ArrowLeftIcon aria-hidden="true" />
      </Button>
      <span className="text-title">{title}</span>
    </div>
  );
}

function Field({ label, hint, children, htmlFor }: { label: string; hint?: string; children: React.ReactNode; htmlFor?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-meta font-semibold">{label}</label>
      {children}
      {hint && <p className="text-meta text-muted-foreground">{hint}</p>}
    </div>
  );
}

function EventForm(p: {
  title: string; setTitle: (s: string) => void;
  tint: Tint; setTint: (t: Tint) => void;
  onCreate: () => void;
}) {
  const [when, setWhen] = useState<When>("datetime");
  const [hasEnd, setHasEnd] = useState(false);
  const [poll, setPoll] = useState(false);
  const [pollOptions, setPollOptions] = useState(["Fri 14 Mar, 19:00", "Sat 15 Mar, 18:00"]);
  const [showMore, setShowMore] = useState(false);

  return (
    <>
      <AppBar title="New event" />
      <main className="mx-auto flex w-full max-w-160 flex-1 flex-col pb-28 sm:px-6">
        <form className="flex flex-col gap-6 rounded-t-2xl bg-sheet px-4 py-6 shadow-e1 sm:rounded-2xl sm:px-6" onSubmit={(e) => { e.preventDefault(); p.onCreate(); }}>
          <Field label="What's happening?" htmlFor="title">
            <Input id="title" value={p.title} onChange={(e) => p.setTitle(e.target.value)} placeholder="Board game night" autoFocus className="h-14 font-heading text-headline" />
          </Field>

          <fieldset className="flex flex-col gap-3">
            <legend className="pb-1.5 text-meta font-semibold">When?</legend>
            <ToggleGroup variant="tile" size="lg" spacing={1} className="w-full" value={[when]} onValueChange={(v) => v[0] && setWhen(v[0] as When)}>
              <ToggleGroupItem value="datetime" className="flex-1 text-meta aria-pressed:bg-primary aria-pressed:text-primary-foreground">Date & time</ToggleGroupItem>
              <ToggleGroupItem value="date" className="flex-1 text-meta aria-pressed:bg-primary aria-pressed:text-primary-foreground">Date only</ToggleGroupItem>
              <ToggleGroupItem value="tbd" className="flex-1 text-meta aria-pressed:bg-primary aria-pressed:text-primary-foreground">Not decided</ToggleGroupItem>
            </ToggleGroup>

            {when !== "tbd" && (
              <div className="grid grid-cols-2 gap-3">
                <Field label="Date" htmlFor="date"><Input id="date" type="date" defaultValue="2027-03-14" /></Field>
                {when === "datetime" && <Field label="Starts" htmlFor="start"><Input id="start" type="time" defaultValue="19:00" /></Field>}
              </div>
            )}
            {when === "datetime" && (
              hasEnd ? (
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Ends (date)" htmlFor="enddate"><Input id="enddate" type="date" defaultValue="2027-03-14" /></Field>
                  <Field label="Ends" htmlFor="end"><Input id="end" type="time" defaultValue="23:00" /></Field>
                </div>
              ) : (
                <Button type="button" variant="quiet" size="sm" className="self-start" onClick={() => setHasEnd(true)}>
                  <PlusIcon data-icon="inline-start" aria-hidden="true" /> Add end time
                </Button>
              )
            )}

            {when === "tbd" && (
              <div className="flex flex-col gap-3 rounded-xl bg-accent p-4">
                <label className="flex items-center gap-3">
                  <input type="checkbox" checked={poll} onChange={(e) => setPoll(e.target.checked)} className="size-5 accent-[var(--primary)]" />
                  <span className="flex flex-col">
                    <span className="font-semibold">Let guests vote on a date</span>
                    <span className="text-meta text-muted-foreground">Suggest a few options; you pick the winner.</span>
                  </span>
                </label>
                {poll && (
                  <div className="flex flex-col gap-2">
                    {pollOptions.map((o, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CalendarDaysIcon className="size-5 shrink-0 text-primary" aria-hidden="true" />
                        <Input defaultValue={o} aria-label={`Option ${i + 1}`} />
                        <Button type="button" variant="ghost" size="icon-sm" aria-label="Remove option" onClick={() => setPollOptions(pollOptions.filter((_, j) => j !== i))}>
                          <XIcon aria-hidden="true" />
                        </Button>
                      </div>
                    ))}
                    <Button type="button" variant="quiet" size="sm" className="self-start" onClick={() => setPollOptions([...pollOptions, ""])}>
                      <PlusIcon data-icon="inline-start" aria-hidden="true" /> Add option
                    </Button>
                  </div>
                )}
              </div>
            )}
          </fieldset>

          <Field label="Where?" htmlFor="where" hint="Optional. We'll add an 'Open in maps' link.">
            <Input id="where" placeholder="Sara's place, Götgatan 12" />
          </Field>

          {showMore ? (
            <Field label="Details" htmlFor="desc" hint="Optional. Door codes, what to bring, anything else.">
              <Textarea id="desc" placeholder="Bring your own snacks…" />
            </Field>
          ) : (
            <Button type="button" variant="quiet" size="sm" className="self-start" onClick={() => setShowMore(true)}>
              <PlusIcon data-icon="inline-start" aria-hidden="true" /> Add details
            </Button>
          )}

          <fieldset className="flex flex-col gap-2">
            <legend className="pb-1.5 text-meta font-semibold">Paper colour</legend>
            <div className="flex gap-3">
              {TINTS.map((t) => (
                <button
                  type="button"
                  key={t.value}
                  aria-label={t.label}
                  aria-pressed={p.tint === t.value}
                  onClick={() => p.setTint(t.value)}
                  className={`flex size-11 items-center justify-center rounded-full ${t.swatch} shadow-e1 outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:ring-2 aria-pressed:ring-foreground aria-pressed:ring-offset-2 aria-pressed:ring-offset-sheet`}
                >
                  {p.tint === t.value && <CheckIcon className="size-5 text-[#29353c]" aria-hidden="true" />}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="fixed inset-x-0 bottom-0 z-10 bg-sheet px-4 pt-3 pb-[max(env(safe-area-inset-bottom),0.75rem)] shadow-e2">
            <div className="mx-auto max-w-160">
              <Button type="submit" className="w-full" disabled={!p.title.trim()}>Create and invite people</Button>
            </div>
          </div>
        </form>
      </main>
    </>
  );
}

function InviteStep({ title, guests, setGuests, onDone }: { title: string; guests: Guest[]; setGuests: (g: Guest[]) => void; onDone: () => void }) {
  const [name, setName] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  const q = name.trim().toLowerCase();
  const added = new Set(guests.map((g) => g.name));
  const matches = CONNECTIONS.filter((c) => !added.has(c) && (!q || c.toLowerCase().includes(q)));

  const add = (n: string, connection: boolean) => {
    if (!n.trim() || added.has(n.trim())) return;
    setGuests([{ name: n.trim(), connection }, ...guests]);
    setName("");
  };
  const copy = (key: string) => { setCopied(key); setTimeout(() => setCopied(null), 1500); };

  return (
    <>
      <AppBar title="Invite people" />
      <main className="mx-auto flex w-full max-w-160 flex-1 flex-col gap-4 pb-28 sm:px-6">
        <section className="flex flex-col gap-3 rounded-t-2xl bg-sheet px-4 py-6 shadow-e1 sm:rounded-2xl sm:px-6">
          <h1 className="font-heading text-headline">Who&apos;s invited to {title}?</h1>

          <form className="flex flex-col gap-1.5" onSubmit={(e) => { e.preventDefault(); add(name, false); }}>
            <label htmlFor="guest" className="text-meta font-semibold">Add a guest</label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <SearchIcon className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                <Input id="guest" value={name} onChange={(e) => setName(e.target.value)} placeholder="First and last name" className="ps-11" autoComplete="off" />
              </div>
              <Button type="submit" size="icon" aria-label="Add guest" disabled={!name.trim()}>
                <UserPlusIcon aria-hidden="true" />
              </Button>
            </div>
            <p className="text-meta text-muted-foreground">Type anyone&apos;s name, or pick from people you&apos;ve been on events with.</p>
          </form>

          {matches.length > 0 && (
            <div className="flex flex-col">
              <h2 className="pb-1 text-meta font-semibold text-muted-foreground">{q ? "Matching connections" : "From your events"}</h2>
              <ul className="divide-y divide-border">
                {matches.slice(0, q ? 5 : 4).map((c) => (
                  <li key={c} className="flex items-center gap-3 py-2">
                    <Avatar><AvatarFallback>{initials(c)}</AvatarFallback></Avatar>
                    <span className="min-w-0 flex-1">{c}</span>
                    <Button variant="secondary" size="sm" onClick={() => add(c, true)}>
                      <PlusIcon data-icon="inline-start" aria-hidden="true" /> Add
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <section className="flex flex-col gap-3 bg-sheet px-4 py-6 shadow-e1 sm:rounded-2xl sm:px-6">
          <h2 className="text-title">Invited ({guests.length})</h2>
          {guests.length === 0 ? (
            <p className="text-muted-foreground">Nobody yet. Added people show up here with their own personal link.</p>
          ) : (
            <ul className="divide-y divide-border">
              {guests.map((g) => (
                <li key={g.name} className="flex items-center gap-3 py-2.5">
                  <Avatar><AvatarFallback>{initials(g.name)}</AvatarFallback></Avatar>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="break-words">{g.name}</span>
                    <span className="text-meta text-muted-foreground">
                      {g.connection ? "On g2g · notified now" : "Send them their personal link"}
                    </span>
                  </div>
                  {!g.connection && (
                    <Button variant="secondary" size="sm" onClick={() => copy(g.name)}>
                      {copied === g.name ? <CheckIcon data-icon="inline-start" aria-hidden="true" /> : <CopyIcon data-icon="inline-start" aria-hidden="true" />}
                      {copied === g.name ? "Copied" : "Copy link"}
                    </Button>
                  )}
                  <Button variant="ghost" size="icon-sm" aria-label={`Remove ${g.name}`} onClick={() => setGuests(guests.filter((x) => x.name !== g.name))}>
                    <XIcon aria-hidden="true" />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="flex flex-col gap-3 rounded-b-none bg-sheet px-4 py-6 shadow-e1 sm:rounded-2xl sm:px-6">
          <div className="flex items-center gap-2">
            <LinkIcon className="size-5 text-primary" aria-hidden="true" />
            <h2 className="text-title">Or share one link with the group</h2>
          </div>
          <p className="text-muted-foreground">Anyone with this link can join by picking or typing their name. You can remove people later.</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={() => copy("invite")}>
              {copied === "invite" ? <CheckIcon data-icon="inline-start" aria-hidden="true" /> : <CopyIcon data-icon="inline-start" aria-hidden="true" />}
              {copied === "invite" ? "Copied" : "Copy invite link"}
            </Button>
            <Button variant="secondary">
              <Share2Icon data-icon="inline-start" aria-hidden="true" /> Share…
            </Button>
          </div>
        </section>

        <div className="fixed inset-x-0 bottom-0 z-10 bg-sheet px-4 pt-3 pb-[max(env(safe-area-inset-bottom),0.75rem)] shadow-e2">
          <div className="mx-auto max-w-160">
            <Button className="w-full" onClick={onDone}>{guests.length ? "Done" : "Skip for now"}</Button>
          </div>
        </div>
      </main>
    </>
  );
}
