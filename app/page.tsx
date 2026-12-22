import { CalendarPlusIcon, MapPinIcon, MegaphoneIcon, SendIcon, Share2Icon } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { format } from "@/lib/i18n";
import messages from "@/messages/en_US.json";

import { RsvpPreview } from "./_preview/rsvp-preview";

const p = messages.preview;
const e = messages.event;

export default function Home() {
  return (
    <main data-tint="lilac" className="flex min-h-svh flex-col items-center sm:px-6 sm:py-8">
      <p className="w-full max-w-160 px-4 py-3 text-meta text-muted-foreground sm:px-0">{p.notice}</p>

      <article className="flex w-full max-w-160 flex-col gap-8 rounded-t-2xl bg-sheet px-4 py-6 shadow-e1 sm:rounded-2xl sm:px-6">
        <header className="flex flex-col gap-4">
          <h1 className="font-heading text-display">{p.eventTitle}</h1>
          <div className="flex items-center gap-4">
            <div className="flex w-16 shrink-0 flex-col overflow-hidden rounded-lg bg-sheet text-center shadow-e1">
              <span className="bg-primary py-1 text-micro text-primary-foreground">{p.eventMonth}</span>
              <span className="py-2 font-heading text-numeral tabular-nums">{p.eventDay}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-title">{p.eventWhen}</span>
              <span className="flex items-center gap-1 text-meta text-muted-foreground">
                <MapPinIcon className="size-4" aria-hidden="true" />
                {p.eventWhere}
              </span>
            </div>
          </div>
        </header>

        <RsvpPreview guestName={p.guestName} />

        <div className="flex flex-wrap gap-2">
          <Button variant="secondary">
            <CalendarPlusIcon data-icon="inline-start" aria-hidden="true" />
            {e.addToCalendar}
          </Button>
          <Button variant="secondary">
            <Share2Icon data-icon="inline-start" aria-hidden="true" />
            {e.shareInvite}
          </Button>
        </div>

        <section className="flex flex-col gap-2 rounded-xl bg-accent p-4">
          <div className="flex items-center gap-2">
            <MegaphoneIcon className="size-5 text-primary" aria-hidden="true" />
            <h2 className="text-title">{format(e.updateFrom, { name: p.hostName })}</h2>
          </div>
          <p className="text-meta text-muted-foreground">{p.updateTime}</p>
          <p>{p.updateBody}</p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-heading text-headline">{e.whoIsComing}</h2>
          <div className="flex flex-wrap gap-2">
            <Badge variant="yes">{p.goingCount}</Badge>
            <Badge variant="maybe">{p.maybeCount}</Badge>
            <Badge variant="no">{p.noCount}</Badge>
          </div>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="font-heading text-headline">{e.chat}</h2>
          <ul className="-mx-4 divide-y divide-border border-y border-border sm:-mx-6">
            {p.messages.map((m) => (
              <li key={m.name + m.time} className="flex gap-3 px-4 py-3 sm:px-6">
                <Avatar>
                  <AvatarFallback>{m.initials}</AvatarFallback>
                </Avatar>
                <div className="flex min-w-0 flex-col">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-semibold">{m.name}</span>
                    {"isHost" in m && m.isHost ? (
                      <span className="text-meta font-semibold text-primary">{e.host}</span>
                    ) : null}
                    <span className="text-meta text-muted-foreground">{m.time}</span>
                  </div>
                  <p>{m.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <form className="flex items-center gap-2 pt-2">
            <Input aria-label={e.messagePlaceholder} placeholder={e.messagePlaceholder} className="rounded-2xl" />
            <Button type="submit" size="icon" aria-label={e.send}>
              <SendIcon aria-hidden="true" />
            </Button>
          </form>
        </section>

        <section className="flex flex-col gap-4 border-t border-border pt-8">
          <Field>
            <FieldLabel htmlFor="name">{p.nameLabel}</FieldLabel>
            <Input id="name" autoComplete="name" />
            <FieldDescription>{p.nameHelp}</FieldDescription>
          </Field>
          <h2 className="font-heading text-headline">{p.buttonsTitle}</h2>
          <div className="flex flex-wrap items-center gap-2">
            <Button>{p.primary}</Button>
            <Button variant="secondary">{p.secondary}</Button>
            <Button variant="quiet">{p.quiet}</Button>
          </div>
        </section>
      </article>
    </main>
  );
}
