# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

Mobile first: design and verify for phone screens first, then scale up. Installable as a PWA so it can send push notifications.

## Stack

Next.js (user's stated plan), with PWA capabilities for web push and third-party sign-in (Apple, Google, Facebook, etc.). Built with i18n in mind from the start: all static UI text lives in translation files (`en_US.json` first), never hardcoded in components. English only at launch. Hosting, data layer, and real-time messaging transport are undecided.

## Users

- **Hosts:** people who want to bring their close friends together for a party, dinner, game night, competition, or similar gathering. They create the event, invite friends, post updates, and keep the conversation in one place instead of spread across several chats. Hosts always have an account.
- **Attendees:** close friends invited by a host. There are two levels of involvement:
  - **Guests without an account** get a personal link with their name or ID already filled in. They read the details, answer yes, maybe, or no, and add the event to their calendar. They never have to sign up.
  - **Attendees with an account** also join the event's group thread (writing to everyone on the event, including the host), receive host updates, and turn on push notifications for the approaching date, host updates, and messages.

## Product Purpose

g2g ("get 2 gether") is an event planning product. It gathers your friends in one place and keeps every conversation about the event in that same place. Messaging is a core part of the product, not an add-on: the event page is where the group talks. Success means creating an event and responding to one both feel effortless, guests understand the event and answer right away, and the chat around the event happens in g2g rather than scattered across group chats.

## Positioning

g2g does events and nothing else: no feeds, no discovery, no social network, no distractions. Each event comes with its own conversation, so the details, the guest list, and the talk around it live together. Signing up is optional for guests. Thanks to the personal link, a guest can respond and save the event to their calendar without an account; an account is only for joining the conversation and getting notifications. g2g is completely non-profit.

## Operating Context

- Hosts send invitations as personal links or a general invite link, most likely through existing messaging apps, so a guest usually first sees the event on a phone, straight from a link.
- Signing in happens with an account people already have (Apple, Google, Facebook, etc.), so there is no new password to create.
- Guests use their own calendar apps through "add to calendar".
- Attendees with an account install the PWA and get push notifications for date reminders, host updates, and messages.
- Events are among close friends, not public or ticketed.

## Capabilities and Constraints

**Confirmed:**

- Hosts need an account. They create events (party, dinner, game night, competition, etc.) and invite people.
- Sign-in uses third-party providers first (Apple, Google, Facebook, etc.) for the smoothest start.
- Each invitee gets a personal link with their name or ID already filled in, so they can respond without signing up. A guest can always turn their personal link into an account.
- Hosts can also share a general invite link. Someone opening it either types their own name or picks it from the event's name list; if they are signed in, their account is used.
- If a personal link that has already been used to respond is opened again (for example, after being forwarded), the new person is asked to add their name. They are recorded as invited by the original link holder.
- Hosts build the event's name list (used for prefilled personal links and for picking a name on the general invite link) by searching:
  - their phone contacts;
  - their Facebook friends, if they signed in with or connected Facebook;
  - people they are connected to through other g2g events.

  Hosts can always type names in by hand as well, so building the list works even when no contact source is available.
- Known platform limits on contact sources: the web Contact Picker API works in Chrome on Android but not in Safari on iOS, and the Facebook API only returns friends who also use g2g.
- RSVP options: yes, maybe, no.
- Guests without an account can view the event, respond, and add it to their calendar.
- Messaging is one group thread per event, open to the host and attendees with an account. There are no direct messages. The host chats in the thread like anyone else; those messages are not host updates.
- Host updates are separate from messaging. They are official announcements from the host, shown clearly on the event page (so guests without an account can read them too), and they trigger their own push notification.
- Attendees with an account can subscribe to push notifications for date reminders, host updates, and messages.
- Push notifications are delivered through the PWA (web push).
- Sign-in is third-party only for now; there is no email or password fallback.
- No recurring events at launch (possible later).
- English only at launch, with i18n built in from the start so more languages can be added without code changes.
- No limits on event size or number of events for now.
- Completely non-profit: no monetization, ads, or premium tiers.

## Brand Commitments

- **Name:** g2g, short for "get 2 gether".
- **Voice:** clean, clear, and simple, with a fun tone. Personality must never get in the way of creating or attending an event.
- No logo, visual assets, or established brand yet.

## Evidence on Hand

None. This is a new product with no real content, users, testimonials, metrics, screenshots, or press. Do not invent any of these.

## Product Principles

1. **Nothing gets in the way.** Creating an event, responding to one, and talking about it are the critical paths. Every step, field, and prompt has to earn its place.
2. **Signing up is optional for guests.** Reading, responding, and adding to a calendar never require an account. An account unlocks the conversation and never stands in the way of responding.
3. **One place per event.** Details, attendees, host updates, and the group thread live together with the event. Host updates and chat stay separate, so announcements never get buried in conversation.
4. **Focused on events only.** Leave out feeds, discovery, and any feature that pulls attention away from the event itself.
5. **Clear first, fun second.** The fun tone supports understanding and never replaces it.

## Accessibility & Inclusion

No formal standard has been confirmed yet. Readability and understandability are core product goals, so treat WCAG 2.2 AA as the working baseline until the user decides otherwise (this is an inference).

Layouts and copy must handle translation: longer strings, different date, time, and name formats, and pluralization through the i18n layer.
