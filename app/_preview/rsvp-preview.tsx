"use client";

import { useState } from "react";
import { CheckIcon, CircleHelpIcon, XIcon } from "lucide-react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { format } from "@/lib/i18n";
import messages from "@/messages/en_US.json";

type Answer = "yes" | "maybe" | "no";

const t = messages.rsvp;

const options = [
  { value: "yes", label: t.yes, Icon: CheckIcon, pressed: "aria-pressed:bg-yes aria-pressed:text-yes-foreground" },
  { value: "maybe", label: t.maybe, Icon: CircleHelpIcon, pressed: "aria-pressed:bg-maybe aria-pressed:text-maybe-foreground" },
  { value: "no", label: t.no, Icon: XIcon, pressed: "aria-pressed:bg-no aria-pressed:text-no-foreground" },
] as const;

const confirmation: Record<Answer, string> = {
  yes: t.going,
  maybe: t.maybeGoing,
  no: t.notGoing,
};

export function RsvpPreview({ guestName }: { guestName: string }) {
  const [answer, setAnswer] = useState<Answer | null>(null);

  return (
    <div className="flex flex-col gap-3">
      <p className="text-title">{format(t.question, { name: guestName })}</p>
      <ToggleGroup
        variant="tile"
        size="rsvp"
        spacing={2}
        className="w-full"
        value={answer ? [answer] : []}
        onValueChange={(value) => setAnswer((value[0] as Answer | undefined) ?? null)}
      >
        {options.map(({ value, label, Icon, pressed }) => (
          <ToggleGroupItem key={value} value={value} className={pressed}>
            <Icon aria-hidden="true" />
            {label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <p aria-live="polite">
        {answer === "yes" ? (
          <span key="yes" className="marker marker-sweep">
            {confirmation.yes}
          </span>
        ) : answer ? (
          <span className="font-semibold">{confirmation[answer]}</span>
        ) : null}
      </p>
    </div>
  );
}
