"use client";

// PROTOTYPE (throwaway branch prototype/event-page): rough, clickable event page
// to react to. Copy is inline on purpose; production copy goes in messages/en_US.json.

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeftIcon,
  CalendarPlusIcon,
  CheckIcon,
  ChevronDownIcon,
  CircleHelpIcon,
  MapPinIcon,
  MegaphoneIcon,
  MessageCircleIcon,
  PencilIcon,
  PlusIcon,
  SendIcon,
  Share2Icon,
  UserRoundIcon,
  UsersIcon,
  XIcon,
  CalendarDaysIcon,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type Viewer = "guest" | "member" | "host";
type DateState = "set" | "tbd";
type Answer = "yes" | "maybe" | "no";

const GUESTS: { name: string; rsvp: Answer | null; linked: boolean; invitedBy?: string }[] = [
  { name: "Jonas Berg", rsvp: "yes", linked: true },
  { name: "Mira Lindqvist", rsvp: "yes", linked: true },
  { name: "Elin Andersson", rsvp: "yes", linked: false },
  { name: "Oskar Nyström", rsvp: "yes", linked: true },
  { name: "Johanna Wallenberg-Svensson", rsvp: "yes", linked: true },
  { name: "Karl-Henrik Öberg", rsvp: "yes", linked: false, invitedBy: "Oskar Nyström" },
  { name: "Maria Johansson", rsvp: "yes", linked: true },
  { name: "Ali Hassan", rsvp: "maybe", linked: true },
  { name: "Freja Holm", rsvp: "maybe", linked: false },
  { name: "Noah Eriksson", rsvp: "no", linked: true },
  { name: "Ida Karlsson", rsvp: null, linked: false },
  { name: "Leo Petersson", rsvp: null, linked: true },
];

const MESSAGES = [
  { name: "Jonas", time: "18:12", body: "Can I bring Catan? It's been ages." },
  { name: "Sara", time: "18:15", body: "Yes please! Wingspan is on the table too.", host: true },
  { name: "Mira", time: "18:20", body: "Running 15 minutes late, start without me." },
  { name: "Ali", time: "18:41", body: "Is there parking nearby or should I bike?" },
];

const POLL = [
  { label: "Fri 14 Mar, 19:00", voters: ["Jonas", "Mira", "Oskar", "Ali"] },
  { label: "Sat 15 Mar, 18:00", voters: ["Jonas", "Elin"] },
  { label: "Fri 21 Mar, 19:00", voters: ["Mira", "Freja", "Oskar"] },
];

const initials = (n: string) => {
  const parts = n.split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : parts[0]?.[1] ?? "")).toUpperCase();
};

export function EventPrototype() {
  const [viewer, setViewer] = useState<Viewer>("guest");
  const [dateState, setDateState] = useState<DateState>("set");
  const [cancelled, setCancelled] = useState(false);
  const [screen, setScreen] = useState<"event" | "chat">("event");
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [votes, setVotes] = useState<number[]>([]);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [updateOpen, setUpdateOpen] = useState(false);
  const [earlierOpen, setEarlierOpen] = useState(false);
  const [rsvpVisible, setRsvpVisible] = useState(true);
  const rsvpRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rsvpRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setRsvpVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [screen, viewer]);

  const isHost = viewer === "host";
  const canWrite = viewer !== "guest";
  const me = isHost ? "Sara" : viewer === "member" ? "Alex" : "Elin";

  return (
    <div data-tint="peach" className="flex min-h-svh flex-col">
      <PrototypeSwitcher
        viewer={viewer}
        setViewer={(v) => { setViewer(v); setAnswer(null); }}
        dateState={dateState}
        setDateState={setDateState}
        cancelled={cancelled}
        setCancelled={setCancelled}
        screen={screen}
        setScreen={setScreen}
      />

      {screen === "chat" ? (
        <ChatScreen canWrite={canWrite && !cancelled} onBack={() => setScreen("event")} viewer={viewer} />
      ) : (
        <>
          <AppBar viewer={viewer} />
          <main className="mx-auto flex w-full max-w-160 flex-1 flex-col pb-24 sm:px-6">
            <article className="flex flex-col gap-8 rounded-t-2xl bg-sheet px-4 pt-6 pb-8 shadow-e1 sm:rounded-2xl sm:px-6">
              {cancelled && (
                <div className="flex items-center gap-2 rounded-xl bg-no-wash px-4 py-3 font-semibold">
                  <XIcon className="size-5 text-no" aria-hidden="true" />
                  Sara cancelled this event. The chat is read-only.
                </div>
              )}

              <header className="flex flex-col gap-4">
                <h1 className={`font-heading text-display ${cancelled ? "text-muted-foreground line-through" : ""}`}>
                  Board game night at Sara&apos;s
                </h1>
                <div className="flex items-center gap-4">
                  <DateBadge tbd={dateState === "tbd"} />
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-title">
                      {dateState === "tbd" ? "Date to be decided" : "Friday 14 March, 19:00–23:00"}
                    </span>
                    <a href="#" className="flex items-center gap-1 text-meta text-muted-foreground underline-offset-2 hover:underline">
                      <MapPinIcon className="size-4 shrink-0" aria-hidden="true" />
                      Sara&apos;s place, Götgatan 12 · Open in maps
                    </a>
                    <span className="text-meta text-muted-foreground">Hosted by Sara</span>
                  </div>
                </div>
              </header>

              {dateState === "tbd" && (
                <DatePoll isHost={isHost} votes={votes} setVotes={setVotes} disabled={cancelled} />
              )}

              <div ref={rsvpRef}>
                {isHost ? (
                  <HostSummary />
                ) : (
                  <Rsvp name={me} answer={answer} setAnswer={setAnswer} disabled={cancelled} tbd={dateState === "tbd"} />
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {dateState === "set" && !cancelled && (
                  <Button variant="secondary" onClick={() => setCalendarOpen(true)}>
                    <CalendarPlusIcon data-icon="inline-start" aria-hidden="true" />
                    Add to calendar
                  </Button>
                )}
                {isHost && (
                  <Button variant="secondary">
                    <Share2Icon data-icon="inline-start" aria-hidden="true" />
                    Share invite link
                  </Button>
                )}
              </div>

              <section className="flex flex-col gap-3" aria-labelledby="updates">
                <div className="flex items-center justify-between">
                  <h2 id="updates" className="font-heading text-headline">Updates</h2>
                  {isHost && !cancelled && (
                    <Button variant="quiet" size="sm" onClick={() => setUpdateOpen(true)}>
                      <PlusIcon data-icon="inline-start" aria-hidden="true" />
                      Post update
                    </Button>
                  )}
                </div>
                <HostUpdate
                  title="Update from Sara"
                  time="2 hours ago"
                  body="Bring your own snacks, I've got drinks covered. Starting at 7 sharp so we can fit in two games."
                  isHost={isHost}
                />
                <button
                  className="flex items-center gap-1 self-start text-meta font-semibold text-primary"
                  onClick={() => setEarlierOpen((o) => !o)}
                >
                  <ChevronDownIcon className={`size-4 transition-transform ${earlierOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                  Earlier updates (1)
                </button>
                {earlierOpen && (
                  <HostUpdate
                    title="Moved to Friday 14 March, 19:00"
                    time="3 days ago"
                    body="Automatic update: the date changed."
                    isHost={isHost}
                    auto
                  />
                )}
              </section>

              <section className="flex flex-col gap-2" aria-labelledby="details">
                <h2 id="details" className="font-heading text-headline">Details</h2>
                <p>
                  Two rounds of whatever we vote on, plus a quick one at the end. Door code is 1234, third floor. Shoes off, slippers provided!
                </p>
              </section>

              <GuestSummary isHost={isHost} />

              <section className="flex flex-col gap-2" aria-labelledby="chat">
                <h2 id="chat" className="font-heading text-headline">Chat</h2>
                <ul className="-mx-4 divide-y divide-border border-y border-border sm:-mx-6">
                  {MESSAGES.slice(-2).map((m) => (
                    <MessageRow key={m.name + m.time} {...m} />
                  ))}
                </ul>
                {canWrite ? (
                  <Button variant="secondary" onClick={() => setScreen("chat")} className="mt-2">
                    <MessageCircleIcon data-icon="inline-start" aria-hidden="true" />
                    Open chat (12)
                  </Button>
                ) : (
                  <div className="mt-2 flex flex-col gap-2">
                    <Button variant="secondary" onClick={() => setScreen("chat")}>
                      Read the chat (12)
                    </Button>
                    <Button>Sign in to join the chat</Button>
                  </div>
                )}
              </section>
            </article>
          </main>

          {!isHost && !answer && !rsvpVisible && !cancelled && (
            <div className="fixed inset-x-0 bottom-0 z-20 bg-sheet px-4 pt-3 pb-[max(env(safe-area-inset-bottom),0.75rem)] shadow-e2">
              <RsvpTiles answer={answer} setAnswer={setAnswer} disabled={false} />
            </div>
          )}

          {viewer !== "guest" && (answer || isHost || rsvpVisible) && <TabBar />}
        </>
      )}

      <Drawer open={calendarOpen} onOpenChange={setCalendarOpen}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Add to calendar</DrawerTitle>
            <DrawerDescription>Friday 14 March, 19:00–23:00</DrawerDescription>
          </DrawerHeader>
          <div className="flex flex-col gap-2 px-4 pb-6">
            <Button variant="secondary">Google Calendar</Button>
            <Button variant="secondary">Apple Calendar (.ics)</Button>
            <Button variant="secondary">Outlook</Button>
          </div>
        </DrawerContent>
      </Drawer>

      <Drawer open={updateOpen} onOpenChange={setUpdateOpen}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Post an update</DrawerTitle>
            <DrawerDescription>Everyone on the guest list sees it, and Members get a notification.</DrawerDescription>
          </DrawerHeader>
          <div className="flex flex-col gap-3 px-4 pb-6">
            <textarea
              className="min-h-28 rounded-lg bg-muted px-4 py-3 outline-none focus-visible:bg-sheet focus-visible:ring-2 focus-visible:ring-ring"
              placeholder="What should everyone know?"
              aria-label="Update"
            />
            <Button onClick={() => setUpdateOpen(false)}>Post update</Button>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}

function AppBar({ viewer }: { viewer: Viewer }) {
  return (
    <div className="mx-auto flex h-14 w-full max-w-160 items-center justify-between px-2 sm:px-6">
      {viewer === "guest" ? (
        <>
          <span className="px-2 font-heading text-title">g2g</span>
          <Button variant="quiet" size="sm">Sign in</Button>
        </>
      ) : (
        <>
          <Button variant="ghost" size="icon" aria-label="Back to your events">
            <ArrowLeftIcon aria-hidden="true" />
          </Button>
          {viewer === "host" ? (
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" aria-label="Guests"><UsersIcon aria-hidden="true" /></Button>
              <Button variant="ghost" size="icon" aria-label="Edit event"><PencilIcon aria-hidden="true" /></Button>
            </div>
          ) : (
            <Button variant="quiet" size="sm">Leave</Button>
          )}
        </>
      )}
    </div>
  );
}

function DateBadge({ tbd }: { tbd: boolean }) {
  return (
    <div className="flex w-16 shrink-0 flex-col overflow-hidden rounded-lg bg-sheet text-center shadow-e1">
      <span className="bg-primary py-1 text-micro text-primary-foreground">{tbd ? "Date" : "Mar"}</span>
      <span className="py-2 font-heading text-numeral tabular-nums">{tbd ? "TBD" : "14"}</span>
    </div>
  );
}

const OPTIONS = [
  { value: "yes", label: "Yes", Icon: CheckIcon, pressed: "aria-pressed:bg-yes aria-pressed:text-yes-foreground" },
  { value: "maybe", label: "Maybe", Icon: CircleHelpIcon, pressed: "aria-pressed:bg-maybe aria-pressed:text-maybe-foreground" },
  { value: "no", label: "No", Icon: XIcon, pressed: "aria-pressed:bg-no aria-pressed:text-no-foreground" },
] as const;

function RsvpTiles({ answer, setAnswer, disabled }: { answer: Answer | null; setAnswer: (a: Answer | null) => void; disabled: boolean }) {
  return (
    <ToggleGroup
      variant="tile"
      size="rsvp"
      spacing={2}
      className="w-full"
      disabled={disabled}
      value={answer ? [answer] : []}
      onValueChange={(v) => setAnswer((v[0] as Answer | undefined) ?? null)}
    >
      {OPTIONS.map(({ value, label, Icon, pressed }) => (
        <ToggleGroupItem key={value} value={value} className={pressed}>
          <Icon aria-hidden="true" />
          {label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

function Rsvp({ name, answer, setAnswer, disabled, tbd }: { name: string; answer: Answer | null; setAnswer: (a: Answer | null) => void; disabled: boolean; tbd: boolean }) {
  const confirm = { yes: tbd ? "You want to come" : "You're going", maybe: "You might come", no: "You can't make it" };
  return (
    <section className="flex flex-col gap-3" aria-label="Your answer">
      <p className="text-title">Hi {name}, are you coming?</p>
      <RsvpTiles answer={answer} setAnswer={setAnswer} disabled={disabled} />
      <p aria-live="polite">
        {answer === "yes" ? (
          <span key="yes" className="marker marker-sweep">{confirm.yes}</span>
        ) : answer ? (
          <span className="font-semibold">{confirm[answer]}</span>
        ) : null}
      </p>
    </section>
  );
}

function HostSummary() {
  return (
    <section className="flex flex-col gap-3" aria-label="Responses">
      <p className="text-title">You&apos;re hosting</p>
      <div className="flex flex-wrap gap-2">
        <Badge variant="yes">Going 4</Badge>
        <Badge variant="maybe">Maybe 2</Badge>
        <Badge variant="no">Can&apos;t go 1</Badge>
        <Badge variant="secondary">Not answered 2</Badge>
      </div>
    </section>
  );
}

function DatePoll({ isHost, votes, setVotes, disabled }: { isHost: boolean; votes: number[]; setVotes: (v: number[]) => void; disabled: boolean }) {
  return (
    <section className="flex flex-col gap-3 rounded-xl bg-accent p-4" aria-labelledby="poll">
      <div className="flex items-center gap-2">
        <CalendarDaysIcon className="size-5 text-primary" aria-hidden="true" />
        <h2 id="poll" className="text-title">{isHost ? "Pick a date" : "Which dates work for you?"}</h2>
      </div>
      <ul className="flex flex-col gap-2">
        {POLL.map((o, i) => {
          const mine = votes.includes(i);
          const count = o.voters.length + (mine ? 1 : 0);
          return (
            <li key={o.label} className="flex items-center gap-3 rounded-lg bg-sheet p-3 shadow-e1">
              {!isHost && (
                <button
                  aria-pressed={mine}
                  disabled={disabled}
                  onClick={() => setVotes(mine ? votes.filter((v) => v !== i) : [...votes, i])}
                  className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-muted aria-pressed:bg-yes aria-pressed:text-yes-foreground"
                  aria-label={`Works for me: ${o.label}`}
                >
                  <CheckIcon className="size-5" aria-hidden="true" />
                </button>
              )}
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="font-semibold">{o.label}</span>
                <span className="truncate text-meta text-muted-foreground">
                  {count} {count === 1 ? "person" : "people"} · {[...o.voters, ...(mine ? ["you"] : [])].join(", ")}
                </span>
              </div>
              {isHost && <Button size="sm" disabled={disabled}>Pick</Button>}
            </li>
          );
        })}
      </ul>
      {isHost && (
        <Button variant="quiet" size="sm" className="self-start">
          <PlusIcon data-icon="inline-start" aria-hidden="true" />
          Add an option
        </Button>
      )}
    </section>
  );
}

function HostUpdate({ title, time, body, isHost, auto }: { title: string; time: string; body: string; isHost: boolean; auto?: boolean }) {
  return (
    <div className="flex flex-col gap-2 rounded-xl bg-accent p-4">
      <div className="flex items-center gap-2">
        <MegaphoneIcon className="size-5 shrink-0 text-primary" aria-hidden="true" />
        <h3 className="flex-1 text-title">{title}</h3>
        {isHost && !auto && (
          <Button variant="ghost" size="icon-sm" aria-label="Edit update"><PencilIcon aria-hidden="true" /></Button>
        )}
      </div>
      <p className="text-meta text-muted-foreground">{time}</p>
      <p>{body}</p>
    </div>
  );
}

function GuestSummary({ isHost }: { isHost: boolean }) {
  const [open, setOpen] = useState(false);
  const going = GUESTS.filter((g) => g.rsvp === "yes");
  const first = (n: string) => n.split(/\s+/)[0];
  const named = going.slice(0, 3).map((g) => first(g.name));
  const rest = going.length - named.length;
  return (
    <section className="flex flex-col gap-3" aria-labelledby="guests">
      <h2 id="guests" className="font-heading text-headline">Who&apos;s coming</h2>
      <div className="flex flex-wrap gap-2">
        <Badge variant="yes">Going {going.length}</Badge>
        <Badge variant="maybe">Maybe {GUESTS.filter((g) => g.rsvp === "maybe").length}</Badge>
        <Badge variant="no">Can&apos;t go {GUESTS.filter((g) => g.rsvp === "no").length}</Badge>
        <Badge variant="secondary">Not answered {GUESTS.filter((g) => g.rsvp === null).length}</Badge>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex -space-x-2">
          {going.slice(0, 5).map((g) => (
            <Avatar key={g.name} className="ring-2 ring-sheet"><AvatarFallback>{initials(g.name)}</AvatarFallback></Avatar>
          ))}
        </div>
        <p className="text-meta text-muted-foreground">
          {named.join(", ")}{rest > 0 ? ` and ${rest} more are going` : " are going"}
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" onClick={() => setOpen(true)}>
          <UsersIcon data-icon="inline-start" aria-hidden="true" />
          See everyone ({GUESTS.length + 1})
        </Button>
        {isHost && (
          <Button variant="quiet">
            <UserRoundIcon data-icon="inline-start" aria-hidden="true" />
            Manage guests
          </Button>
        )}
      </div>
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerContent className="max-h-[85svh]">
          <DrawerHeader>
            <DrawerTitle>Who&apos;s coming</DrawerTitle>
            <DrawerDescription>{GUESTS.length + 1} people on the guest list</DrawerDescription>
          </DrawerHeader>
          <div className="overflow-y-auto px-4 pb-6">
            <GuestList isHost={isHost} />
          </div>
        </DrawerContent>
      </Drawer>
    </section>
  );
}

function GuestList({ isHost }: { isHost: boolean }) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const LIMIT = 5;
  const groups: { label: string; Icon: typeof CheckIcon; tone: string; filter: (g: (typeof GUESTS)[number]) => boolean }[] = [
    { label: "Going", Icon: CheckIcon, tone: "bg-yes-wash text-yes", filter: (g) => g.rsvp === "yes" },
    { label: "Maybe", Icon: CircleHelpIcon, tone: "bg-maybe-wash text-foreground", filter: (g) => g.rsvp === "maybe" },
    { label: "Can't go", Icon: XIcon, tone: "bg-no-wash text-foreground", filter: (g) => g.rsvp === "no" },
    { label: "Not answered yet", Icon: CircleHelpIcon, tone: "bg-muted text-muted-foreground", filter: (g) => g.rsvp === null },
  ];
  return (
    <section className="flex flex-col gap-4" aria-labelledby="guests">
      <div className="flex items-center justify-between">
        <h2 id="guests" className="font-heading text-headline">Who&apos;s coming</h2>
        {isHost && (
          <Button variant="quiet" size="sm">
            <UserRoundIcon data-icon="inline-start" aria-hidden="true" />
            Manage guests
          </Button>
        )}
      </div>

      <div className="flex items-center gap-3">
        <Avatar><AvatarFallback>SL</AvatarFallback></Avatar>
        <span className="min-w-0 flex-1 font-semibold">Sara Lindgren</span>
        <Badge variant="host">Host</Badge>
      </div>

      {groups.map((grp) => {
        const people = GUESTS.filter(grp.filter);
        if (!people.length) return null;
        const open = expanded[grp.label];
        const shown = open ? people : people.slice(0, LIMIT);
        return (
          <div key={grp.label} className="flex flex-col">
            <h3 className="flex items-center gap-2 pb-1 text-meta font-semibold">
              <span className={`flex size-6 items-center justify-center rounded-full ${grp.tone}`}>
                <grp.Icon className="size-3.5" aria-hidden="true" />
              </span>
              {grp.label}
              <span className="text-muted-foreground tabular-nums">{people.length}</span>
            </h3>
            <ul className="divide-y divide-border">
              {shown.map((p) => (
                <li key={p.name} className="flex items-center gap-3 py-2.5">
                  <Avatar><AvatarFallback>{initials(p.name)}</AvatarFallback></Avatar>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="break-words">{p.name}</span>
                    {isHost && p.invitedBy && (
                      <span className="text-meta text-muted-foreground">Invited by {p.invitedBy}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            {people.length > LIMIT && (
              <button
                className="flex items-center gap-1 self-start pt-1 text-meta font-semibold text-primary"
                onClick={() => setExpanded((e) => ({ ...e, [grp.label]: !open }))}
              >
                <ChevronDownIcon className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
                {open ? "Show fewer" : `Show all ${people.length}`}
              </button>
            )}
          </div>
        );
      })}
    </section>
  );
}

function MessageRow({ name, time, body, host }: { name: string; time: string; body: string; host?: boolean }) {
  return (
    <li className="flex gap-3 px-4 py-3 sm:px-6">
      <Avatar><AvatarFallback>{initials(name)}</AvatarFallback></Avatar>
      <div className="flex min-w-0 flex-col">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <span className="font-semibold">{name}</span>
          {host && <span className="text-meta font-semibold text-primary">Host</span>}
          <span className="text-meta text-muted-foreground">{time}</span>
        </div>
        <p>{body}</p>
      </div>
    </li>
  );
}

function ChatScreen({ canWrite, onBack, viewer }: { canWrite: boolean; onBack: () => void; viewer: Viewer }) {
  return (
    <div className="flex min-h-svh flex-col">
      <div className="sticky top-0 z-10 mx-auto flex h-14 w-full max-w-160 items-center gap-1 bg-background/90 px-2 backdrop-blur-sm">
        <Button variant="ghost" size="icon" aria-label="Back to event" onClick={onBack}>
          <ArrowLeftIcon aria-hidden="true" />
        </Button>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-title">Board game night at Sara&apos;s</span>
          <span className="text-meta text-muted-foreground">Chat · 10 people</span>
        </div>
      </div>
      <main className="mx-auto flex w-full max-w-160 flex-1 flex-col rounded-t-2xl bg-sheet shadow-e1">
        <p className="py-3 text-center text-meta text-muted-foreground">Today</p>
        <ul className="divide-y divide-border border-y border-border">
          {MESSAGES.map((m) => <MessageRow key={m.name + m.time} {...m} />)}
        </ul>
        <div className="flex-1" />
      </main>
      <div className="sticky bottom-0 bg-sheet px-3 pt-2 pb-[max(env(safe-area-inset-bottom),0.5rem)] shadow-e2">
        <div className="mx-auto max-w-160">
          {canWrite ? (
            <form className="flex items-center gap-2" onSubmit={(e) => e.preventDefault()}>
              <Input placeholder="Write a message" aria-label="Message" className="rounded-2xl" />
              <Button type="submit" size="icon" aria-label="Send"><SendIcon aria-hidden="true" /></Button>
            </form>
          ) : (
            <Button className="w-full">{viewer === "guest" ? "Sign in to join the chat" : "This event was cancelled"}</Button>
          )}
        </div>
      </div>
    </div>
  );
}

function TabBar() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 flex h-16 items-stretch justify-around bg-sheet pb-[env(safe-area-inset-bottom)] shadow-e2" aria-label="Main">
      {[
        { label: "Events", Icon: CalendarDaysIcon, active: true },
        { label: "New event", Icon: PlusIcon },
        { label: "You", Icon: UserRoundIcon },
      ].map(({ label, Icon, active }) => (
        <a key={label} href="#" className={`flex flex-1 flex-col items-center justify-center gap-1 text-micro ${active ? "text-primary" : "text-muted-foreground"}`}>
          <Icon className="size-6" aria-hidden="true" />
          {label}
        </a>
      ))}
    </nav>
  );
}

function PrototypeSwitcher(p: {
  viewer: Viewer; setViewer: (v: Viewer) => void;
  dateState: DateState; setDateState: (d: DateState) => void;
  cancelled: boolean; setCancelled: (c: boolean) => void;
  screen: "event" | "chat"; setScreen: (s: "event" | "chat") => void;
}) {
  const chip = "rounded-full px-3 py-1 text-meta font-semibold";
  const on = "bg-foreground text-background";
  const off = "bg-sheet text-foreground shadow-e1";
  return (
    <div className="flex flex-wrap items-center gap-1.5 border-b border-dashed border-foreground/30 px-3 py-2 text-meta">
      <span className="font-semibold text-muted-foreground">Prototype:</span>
      {(["guest", "member", "host"] as const).map((v) => (
        <button key={v} className={`${chip} ${p.viewer === v ? on : off}`} onClick={() => p.setViewer(v)}>
          {v === "guest" ? "Guest (link)" : v === "member" ? "Linked Guest" : "Host"}
        </button>
      ))}
      <span className="mx-1 text-muted-foreground">·</span>
      <button className={`${chip} ${p.dateState === "tbd" ? on : off}`} onClick={() => p.setDateState(p.dateState === "tbd" ? "set" : "tbd")}>
        Date TBD + poll
      </button>
      <button className={`${chip} ${p.cancelled ? on : off}`} onClick={() => p.setCancelled(!p.cancelled)}>
        Cancelled
      </button>
      <button className={`${chip} ${p.screen === "chat" ? on : off}`} onClick={() => p.setScreen(p.screen === "chat" ? "event" : "chat")}>
        Chat screen
      </button>
    </div>
  );
}
