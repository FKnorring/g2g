# Research: Web push notifications for an installable Next.js 16 PWA (g2g)

## Summary
Standard W3C Web Push (a service worker, the Push API, the Notifications API and VAPID) works in the browser tab on Android and desktop, and it needs no paid service. On iOS/iPadOS it works only once the site has been added to the Home Screen as a web app, on 16.4 or later. The permission request must come from a user tap, and every push must show a notification or Safari may revoke the subscription. The official Next.js PWA guide already covers the parts g2g would need: `app/manifest.ts`, a service worker, and the `web-push` library called from server actions with self-generated VAPID keys. Hosted options exist: FCM is listed as "No-cost", and OneSignal's free plan has a cap of 10,000 subscribers per send. Both add a vendor SDK, but the delivery transport underneath is the same.

## Platform support

| Platform | Install required for push? | Permission | Notes | Source |
|---|---|---|---|---|
| iOS/iPadOS 16.4+ | **Yes.** Only Home Screen web apps get push, not Safari tabs. | Must be a response to a direct user action, such as tapping a subscribe button. | The manifest needs `display: standalone` or `fullscreen`, otherwise the site is saved as a plain bookmark. Notifications appear on the Lock Screen, in Notification Center and on Apple Watch. Delivery goes through APNs, with no Apple Developer membership needed. Badging is available via `setAppBadge`, and Focus modes are honoured. | [WebKit 16.4 blog](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/) |
| iOS/iPadOS 18.4+ | Yes (Home Screen web app) | Same as above | Adds **Declarative Web Push**: a JSON payload (`"web_push": 8030`) is displayed without running service-worker code, which avoids silent-push penalties. | [Meet Declarative Web Push](https://webkit.org/blog/16535/meet-declarative-web-push/) |
| iOS 26+ | Yes | Same | According to OneSignal, the "Open as Web App" setting must stay on (it is on by default). This is vendor documentation, not Apple. | [OneSignal iOS setup](https://documentation.onesignal.com/docs/en/web-push-for-ios) |
| macOS Safari 16+ (Ventura+) | No (works in Safari) | Explicit user gesture | `userVisibleOnly: true` is mandatory, and violations lead to the subscription being revoked. | [Meet Web Push](https://webkit.org/blog/12945/meet-web-push/), [Next.js guide](https://nextjs.org/docs/app/guides/progressive-web-apps) |
| Android Chrome / desktop Chrome, Edge | No (works in the browser tab) | `Notification.requestPermission()`. Chrome shows a "quieter" UI or a permission chip in some cases. | Chrome has no push quota. | [MDN Push API](https://developer.mozilla.org/en-US/docs/Web/API/Push_API), [Chromium quieter UI](https://blog.chromium.org/2020/01/introducing-quieter-permission-ui-for.html), [Permission chip](https://developer.chrome.com/blog/permissions-chip) |
| Firefox (desktop/Android) | No | Standard | There is a quota on push messages that *don't* show a notification. It refreshes when the user visits the site. | [MDN Push API](https://developer.mozilla.org/en-US/docs/Web/API/Push_API) |

That Android works without installing comes from OneSignal's docs, which say Android "works in a supported browser without extra setup" ([OneSignal Web SDK setup](https://documentation.onesignal.com/docs/en/web-sdk-setup)). It is consistent with MDN's description of the Push API, which has no install requirement. *(Interpretation.)*

## Findings

1. **Claim:** Push on iOS/iPadOS 16.4+ works only for Home Screen web apps, and those require a manifest with `display` set to `standalone` or `fullscreen`. Since 16.4, a site without one is saved as a bookmark that opens in the default browser. **Sources:** [WebKit](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/). **Support:** direct. **Confidence:** high.
2. **Claim:** On iOS the permission request must come from a direct user interaction (for example, tapping a "subscribe" button). Users manage the permission per app in Notifications Settings. **Sources:** [WebKit](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/). **Support:** direct. **Confidence:** high.
3. **Claim:** Safari requires `userVisibleOnly: true` and a visible notification for every push. "Violations … will result in a push subscription being revoked." **Sources:** [Meet Web Push](https://webkit.org/blog/12945/meet-web-push/), and consistent with [OneSignal iOS](https://documentation.onesignal.com/docs/en/web-push-for-ios). **Support:** direct. **Confidence:** high.
4. **Claim:** Declarative Web Push (iOS/iPadOS 18.4+, macOS 15.5+) displays a standard JSON payload (`web_push: 8030`, `notification.title`, a required `navigate`, optional `app_badge`) without running service-worker code. If a service worker exists, it gets a push event carrying a "proposed notification" and can replace it; if it fails, the declarative notification is shown as the fallback. This avoids silent-push penalties. **Sources:** [Meet Declarative Web Push](https://webkit.org/blog/16535/meet-declarative-web-push/). **Support:** direct. **Confidence:** high.
5. **Claim:** The Next.js guide includes:
   - `app/manifest.ts` returning `MetadataRoute.Manifest` (`name`, `short_name`, `start_url`, `display: 'standalone'`, colours, and 192/512 icons).
   - Service worker registration with `scope: '/'` and `updateViaCache: 'none'`.
   - `push` and `notificationclick` handlers.
   - VAPID keys generated with `web-push generate-vapid-keys` and stored as `NEXT_PUBLIC_VAPID_PUBLIC_KEY` and `VAPID_PRIVATE_KEY`.
   - `'use server'` actions `subscribeUser`, `unsubscribeUser` and `sendNotification` that call `webpush.sendNotification`.
   - Local HTTPS via `next dev --experimental-https`.
   - Security headers for the service worker, including `Cache-Control: no-cache` and a CSP.

   The guide's example keeps the subscription in memory and says to store it in a database in production. **Sources:** [Next.js PWA guide](https://nextjs.org/docs/app/guides/progressive-web-apps). **Support:** direct. **Confidence:** high.
6. **Claim:** There is an inconsistency in the guide: it registers the service worker from `lib/service-worker.js` (via `new URL(..., import.meta.url)`) but sets headers for `/sw.js`. **Sources:** [Next.js PWA guide](https://nextjs.org/docs/app/guides/progressive-web-apps). **Support:** an observation from the page as extracted. **Confidence:** medium. Check it against the bundled `node_modules/next/dist/docs/`, as AGENTS.md requires.
7. **Claim:** The guide advises against relying on `beforeinstallprompt` because it is not cross-browser (it doesn't work on iOS Safari). It instead detects iOS and non-standalone mode and shows "Share → Add to Home Screen" instructions. **Sources:** [Next.js PWA guide](https://nextjs.org/docs/app/guides/progressive-web-apps). **Support:** direct. **Confidence:** high.
8. **Claim:** Chrome's installability criteria:
   - HTTPS.
   - A manifest with `name` or `short_name`.
   - 192px and 512px icons.
   - `start_url`.
   - `display` set to `fullscreen`, `standalone`, `minimal-ui` or `window-controls-overlay`.
   - `prefer_related_applications` absent or false.
   - Engagement: at least one click and 30 seconds on the page.

   Users can still install the app manually if it doesn't meet these. **Sources:** [web.dev install criteria](https://web.dev/articles/install-criteria). **Support:** direct. **Confidence:** high.
9. **Claim:** In `web-push`:
   - `generateVAPIDKeys()` and the CLI both produce URL-safe Base64 keys. Generate them once and reuse them.
   - `setVapidDetails(subject, pub, priv)` needs an `https:` or `mailto:` subject. Apple rejects localhost-based subjects with `403 BadJwtToken`.
   - `sendNotification(subscription, payload, options)` takes the options `TTL` (default four weeks), `urgency` (`very-low` | `low` | `normal` | `high`), `topic` and `timeout`. The returned promise exposes `statusCode`.

   **Sources:** [web-push README](https://github.com/web-push-libs/web-push). **Support:** direct. **Confidence:** high.
10. **Claim:** Push service response codes and what to do:

    | Code | Meaning / action |
    |---|---|
    | 201 | Success |
    | 404 | Delete the subscription and wait to resubscribe |
    | 410 | Gone: remove the subscription from the backend |
    | 429 | Rate-limited: honour `Retry-After` |
    | 413 | Payload too large; the minimum guaranteed size is 4096 bytes |
    | 400 (FCM) | VAPID JWT expiry more than 24 hours away |

    The `pushsubscriptionchange` event fires when a subscription is invalidated or about to expire. **Sources:** [web.dev common issues](https://web.dev/articles/push-notifications-common-issues-and-reporting-bugs), [MDN Push API](https://developer.mozilla.org/en-US/docs/Web/API/Push_API). **Support:** direct. **Confidence:** high.
11. **Claim:** The subscription endpoint is a capability URL: anyone who has it can send pushes, so treat it as a secret. **Sources:** [MDN Push API](https://developer.mozilla.org/en-US/docs/Web/API/Push_API). **Support:** direct. **Confidence:** high.
12. **Claim:** Permission UX guidance:
    - Ask after a user interaction, with context. Never ask on page load.
    - Use a pre-prompt, and trigger the native prompt only after the user agrees to it.
    - Detect a permanent denial with `navigator.permissions.query()` and show recovery instructions.

    Chrome data: 12% of prompts shown without a user-intent signal are allowed, versus 30% after a user interaction. **Sources:** [web.dev permissions best practices](https://web.dev/articles/permissions-best-practices). **Support:** direct. **Confidence:** high.
13. **Claim:** Chrome may show a quieter notification UI, and sites with abusive permission requests or notifications are automatically enrolled in it (from Chrome 84). **Sources:** [Chromium quieter UI](https://blog.chromium.org/2020/01/introducing-quieter-permission-ui-for.html), [Chromium abusive notifications](https://blog.chromium.org/2020/05/protecting-chrome-users-from-abusive.html). **Support:** direct for the existence of these features. The trigger details come from search snippets only, as the full pages were not extracted. **Confidence:** medium.
14. **Claim:** FCM is listed as "No-cost" on both Spark and Blaze. The pricing page gives no FCM-specific quotas. On the web, FCM uses VAPID, requires HTTPS and a `firebase-messaging-sw.js` at the root, and is moving from the deprecated `getToken()` to FID-based `register()`/`onRegistered()`. **Sources:** [Firebase pricing](https://firebase.google.com/pricing), [FCM JS client](https://firebase.google.com/docs/cloud-messaging/js/client). **Support:** direct. **Confidence:** high.
15. **Claim:** OneSignal pricing:
    - **Free plan:** $0, web push "max 10,000 subscribers per send", 30-day reporting history, 6 segments, and 3 active Journeys. Free-plan records are kept if they were active in the last 18 months.
    - **Growth plan:** from $19/mo plus $0.004 per web push subscriber, with unlimited sends.

    OneSignal's iOS setup requires its own service worker (`OneSignalSDKWorker.js`) and says to keep it rather than use Declarative Web Push. **Sources:** [OneSignal pricing](https://onesignal.com/pricing), [OneSignal iOS setup](https://documentation.onesignal.com/docs/en/web-push-for-ios). **Support:** direct. **Confidence:** high, but pricing can change.
16. **Claim:** Scheduled sending on Vercel (if that is the host):
    - Hobby cron jobs run at most **once per day**, firing any time within the scheduled UTC hour. More frequent expressions fail deployment.
    - Pro allows once per minute.
    - Cron Jobs are labelled legacy, being replaced by "Schedules".

    **Sources:** [Vercel cron usage & pricing](https://vercel.com/docs/schedules/cron-jobs/usage-and-pricing). **Support:** direct. **Confidence:** high. *Inference:* on Hobby, date reminders would need daily batching ("event tomorrow") or an external trigger. The hosting platform for g2g was not verified.

## Implementation outline (based on the Next.js guide plus the specs; not a product decision)
1. **Manifest** (`app/manifest.ts`): `name`, `short_name`, `id`, `start_url: '/'`, `display: 'standalone'`, 192/512 icons, and theme/background colours. `id` matters on iOS because Focus syncing keys on the manifest `id` ([WebKit](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/), [web.dev](https://web.dev/articles/install-criteria)).
2. **Service worker:**
   - Register with `scope: '/'` and `updateViaCache: 'none'`, and serve it with no-cache headers.
   - In the `push` handler, **always** call `showNotification`, using `event.waitUntil`.
   - In `notificationclick`, focus an existing window or open the event/chat URL.
   - Optionally handle `pushsubscriptionchange` ([Next.js](https://nextjs.org/docs/app/guides/progressive-web-apps), [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Push_API)).
3. **Install guidance:**
   - On iOS when not in standalone mode, show "Share → Add to Home Screen" instructions, since push is impossible until the app is installed.
   - On Chromium, `beforeinstallprompt` can be an optional enhancement ([Next.js](https://nextjs.org/docs/app/guides/progressive-web-apps)).
4. **Permission:**
   - Use an in-app pre-prompt at a meaningful moment, for example after RSVPing or opening the group chat ("Get a reminder before the date?").
   - The tap calls `Notification.requestPermission()`, then `pushManager.subscribe({ userVisibleOnly: true, applicationServerKey })`.
   - Handle the "denied" state with recovery instructions ([web.dev](https://web.dev/articles/permissions-best-practices), [WebKit](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/)).
5. **Storage:**
   - Persist `{ endpoint, keys.p256dh, keys.auth }` per user and device through a server action that checks authentication.
   - Treat endpoints as secrets.
   - Allow several devices per user ([Next.js](https://nextjs.org/docs/app/guides/progressive-web-apps), [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Push_API)).
6. **Sending:**
   - Call `web-push` from server code when a host update or chat message is created. It needs the Node.js runtime, not Edge: *researcher inference*, because the library uses Node crypto. Not verified.
   - Set `TTL` and `urgency`. A `topic` can collapse repeated chat notifications.
   - Date reminders come from a scheduled job (see Finding 16).
   - Optionally send a Declarative-Web-Push-shaped JSON payload that the service worker also understands, so it works on both new Safari and other browsers ([web-push](https://github.com/web-push-libs/web-push), [Declarative Web Push](https://webkit.org/blog/16535/meet-declarative-web-push/)).
7. **Cleanup:** delete the stored subscription on 404/410, back off on 429, and log 400/403 errors (VAPID/JWT problems) ([web.dev](https://web.dev/articles/push-notifications-common-issues-and-reporting-bugs)).
8. **Network:** if outbound traffic is allowlisted, allow `*.push.apple.com` ([WebKit](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/)).

## Options comparison

| | Self-hosted VAPID (`web-push`) | Firebase Cloud Messaging | OneSignal |
|---|---|---|---|
| Cost | Library is free. The only cost is your own server or cron compute *(inference)*. | "No-cost" on Spark and Blaze ([pricing](https://firebase.google.com/pricing)) | Free plan: 10,000 subscribers per send. Growth: $19/mo + $0.004 per subscriber ([pricing](https://onesignal.com/pricing)) |
| Official Next.js path | Yes ([guide](https://nextjs.org/docs/app/guides/progressive-web-apps)) | No | No |
| Client footprint | Your own small service worker | Firebase SDK + `firebase-messaging-sw.js` at the root ([FCM](https://firebase.google.com/docs/cloud-messaging/js/client)) | OneSignal SDK + `OneSignalSDKWorker.js` ([OneSignal](https://documentation.onesignal.com/docs/en/web-push-for-ios)) |
| iOS Home Screen | Supported (standard Web Push) | Uses standard Push API browsers. FCM's docs don't specifically confirm iOS; see Missing evidence. | Documented and supported |
| Declarative Web Push | Possible: you control the payload | Not documented | OneSignal says to keep its service worker |
| Lock-in / data | None; subscriptions live in your database | Google project; API is migrating (`getToken` deprecated) | Subscriber data is held by OneSignal; dashboard and segments limited on the free plan |
| Expired subscriptions | You handle 404/410 yourself | Handled through the FCM token lifecycle (not researched in depth) | Handled by OneSignal (*inference*) |

## Contradictions
- The Next.js guide registers the service worker from `lib/service-worker.js` but applies its headers to `/sw.js` (Finding 6).
- The web-push README gives two different default `contentEncoding` values: `aes128gcm` in the `sendNotification` section and `aesgcm` in `generateRequestDetails` ([README](https://github.com/web-push-libs/web-push)).
- Apple says *silent* pushes lead to the **subscription** being revoked ([Meet Web Push](https://webkit.org/blog/12945/meet-web-push/)). OneSignal says Safari revokes notification **permission** ([OneSignal](https://documentation.onesignal.com/docs/en/web-push-for-ios)). Both agree the consequence is losing push for that user.

## Missing evidence / open risks
- **Not verified from Apple's primary docs:**
  - The Apple developer documentation page ([link](https://developer.apple.com/documentation/usernotifications/sending-web-push-notifications-in-web-apps-and-browsers)) could not be fetched because it is rendered with JavaScript.
  - iOS 26 "Open as Web App" behaviour is sourced only from OneSignal.
  - The EU Digital Markets Act episode, when Home Screen web apps were briefly changed in iOS 17.4, was not researched.
- **Silent-push quota numbers:** WebKit's exact quota and Firefox's quota are not published in the sources fetched.
- **FCM on iOS Home Screen web apps:** FCM's docs say "browsers that support the Push API" but don't explicitly confirm iOS.
- **Chrome quieter UI:** the specific trigger thresholds were not extracted.
- **Next.js 16 specifics:** the online guide was read, not the bundled `node_modules/next/dist/docs/`. Those must be checked before coding.
- **Hosting/scheduler:** g2g's host was not confirmed. The Vercel Hobby once-per-day limit applies only if it is hosted on Vercel.
- **Product risks (inference):**
  - iOS users who never install the app get no push, so the app needs a fallback such as email or in-app indicators.
  - Each device needs its own subscription.
  - Clearing site data or uninstalling the Home Screen app removes the subscription (OneSignal FAQ: "Site data not cleared (deletes subscriptions)", [link](https://documentation.onesignal.com/docs/en/web-push-setup-faq)).
  - Chat pushes for active groups could be noisy. Consider using `topic` to collapse them, or batching.

## Sources
**Kept:**
- Next.js PWA guide (https://nextjs.org/docs/app/guides/progressive-web-apps): the official implementation path
- WebKit, "Web Push for Web Apps on iOS and iPadOS" (https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/): the iOS 16.4 requirements
- WebKit, "Meet Web Push" (https://webkit.org/blog/12945/meet-web-push/): the `userVisibleOnly` rule and revocation
- WebKit, "Meet Declarative Web Push" (https://webkit.org/blog/16535/meet-declarative-web-push/): iOS 18.4+ payload format and fallback
- web-push README (https://github.com/web-push-libs/web-push): library API and options
- MDN Push API (https://developer.mozilla.org/en-US/docs/Web/API/Push_API): `pushsubscriptionchange`, endpoint secrecy, quotas
- web.dev install criteria (https://web.dev/articles/install-criteria): manifest requirements
- web.dev permissions best practices (https://web.dev/articles/permissions-best-practices): prompt timing and allow-rate data
- web.dev push common issues (https://web.dev/articles/push-notifications-common-issues-and-reporting-bugs): status-code handling
- Firebase pricing (https://firebase.google.com/pricing) and FCM JS client docs (https://firebase.google.com/docs/cloud-messaging/js/client)
- OneSignal pricing (https://onesignal.com/pricing) and iOS setup docs (https://documentation.onesignal.com/docs/en/web-push-for-ios)
- Vercel cron usage & pricing (https://vercel.com/docs/schedules/cron-jobs/usage-and-pricing)
- Chromium blog posts on quieter UI and abusive notifications, and the Chrome permission chip post (existence of the features only)

**Rejected/deprioritised:**
- developer.chrome.com notification-permission-prompts: returned 404
- Apple developer documentation: rendered with JavaScript and not extractable
- Third-party tutorials and blogs: not primary sources

## Next steps
- Read `node_modules/next/dist/docs/` for the bundled PWA guide, and confirm the service-worker path and headers for Next.js 16.
- Confirm g2g's host and scheduler, and therefore how often reminders can be sent.
- If FCM is still under consideration, check whether FCM explicitly supports iOS Home Screen web apps.
