# g2g v1: GDPR privacy and data-deletion duties (research brief)

> **Not legal advice.** This is a research summary of primary sources, written for product planning. Before launch, have a qualified Swedish data-protection lawyer, or IMY's own guidance service, confirm the conclusions. In particular, check the open questions at the end.

Labels used below:
- **[Direct]**: the cited source says this.
- **[Interp]**: my reading of a cited source.
- **[Inference]**: my own reasoning for g2g. No source states it.

## Summary

The GDPR applies to g2g as the operator. The household exemption covers hosts and guests who plan private events, but not the organisation that provides the tool. That makes g2g the controller for everything it stores, including names that hosts type in for people who never sign up.

For v1 the duties that actually matter are:
- a clear privacy notice (Art. 13, plus Art. 14 for host-typed names)
- a lawful basis for each kind of data, mostly contract and legitimate interest
- working access, export, rectification and erasure, including full account deletion that covers chat messages, push subscriptions and connections
- defined retention periods
- Art. 28 DPAs with every processor, and a valid transfer mechanism for US vendors (DPF and/or SCCs)
- a short record of processing activities
- an internal breach log plus a 72-hour IMY reporting routine
- a minimum age

A cookie banner is probably not needed if v1 only uses strictly necessary auth and session cookies and opt-in push notifications. Those cookies still have to be described in the privacy notice.

## v1 checklist

### MUST before v1 launch

| # | Item | Basis |
|---|------|-------|
| M1 | Treat g2g (the legal entity, i.e. the non-profit association) as the **controller** for all user data. Name it, with contact details, in the privacy notice. | Recital 18; Art. 13(1)(a) |
| M2 | Write down the purpose and lawful basis for each data category (table in §2). | Art. 5(2), Art. 6(1), Art. 13(1)(c) |
| M3 | Publish a privacy notice. Link it at sign-in and from the app footer or settings. It must include everything in Art. 13(1)–(2), including transfers to the US and the right to complain to IMY. | Art. 12(1), Art. 13 |
| M4 | Give Art. 14 information to invitees whose names were typed in by hosts. Show it when they open an invite link, and make it public in the privacy notice. Do not collect extra data just to contact them. | Art. 14(3), 14(5)(b), Art. 11 |
| M5 | Build self-service **account deletion**. It must delete or irreversibly anonymise the profile, RSVPs, push subscriptions, connections and authored content (chat messages and host updates; see §4 for the options). It must also cascade to the auth provider. | Art. 17 |
| M6 | Provide a way to get **access and export** of a user's own data within one month, free of charge. In v1 this can be a manual email process, as long as it is documented. | Art. 12(3), 12(5), Art. 15, Art. 20 |
| M7 | Provide **rectification**: users can edit their own name and avatar, and hosts or the invitee can edit or remove typed-in names. | Art. 16 |
| M8 | Set and enforce **retention periods** (for example, delete or anonymise old events N months after the event date). State them in the notice. | Art. 5(1)(e), Art. 13(2)(a) |
| M9 | Have an **Art. 28 DPA** in place with each processor: host, database, auth, email, and any push relay you choose. Keep copies, and check the subprocessor lists. | Art. 28(3), 28(9) |
| M10 | Check that a **transfer mechanism** covers each US processor: an active DPF certification or SCCs in the DPA. | Art. 44–46; Decision (EU) 2023/1795 |
| M11 | Keep a **record of processing activities**. The under-250-employees exemption does not apply because g2g's processing is not occasional. | Art. 30(1), 30(5) |
| M12 | Set up a **breach routine**: an internal log of every breach, notification to IMY within 72 hours unless the breach is unlikely to create a risk, and notification of users if the risk is high. | Art. 33, 34; IMY |
| M13 | Store only **strictly necessary** cookies and local storage without consent, and list them in the privacy notice. If any analytics or non-essential cookie or SDK is added, get prior consent first. | LEK 9 kap. 28 §; PTS; IMY |
| M14 | Ask for push permission only after a **user action**, and let users turn push off. Turning it off must delete the stored subscription. | Art. 7(3), Art. 21 (depending on basis); LEK 9 kap. 28 § |
| M15 | Set a **minimum age** in the terms. Do not rely on consent from users under 13. | Art. 8; Lag (2018:218) 2 kap. 4 § |
| M16 | Take appropriate **security** measures: access control on event data, encryption in transit, least-privilege database access, and backups covered by deletion and retention rules. | Art. 32 |

### SHOULD (good practice, or needed soon after v1)

- S1: A one-click **JSON export** in settings, instead of a manual email process.
- S2: A short, **layered notice**: a few lines at sign-in and on invite pages, with a link to the full policy.
- S3: Let invitees **remove their own typed-in name** from an invite link without an account.
- S4: A **documented legitimate-interest assessment** (LIA) for connections and for host-typed names.
- S5: Prefer **EU-region hosting and database** (for example Vercel functions and the database in an EU region) to reduce how much data goes to the US. Keep SCCs as a fallback in case the DPF falls; see §6.
- S6: A **privacy contact address** (for example privacy@…). Also publish the record of processing internally and review it yearly.
- S7: **Auto-expire push subscriptions** that the push service reports as gone (HTTP 404 or 410).
- S8: A **DPIA** is probably not required (no special categories, no large-scale monitoring). Revisit this if "connections" grows into recommendations or profiling.

---

## Findings by topic

### 1. Household exemption: operator vs users

1. **Claim:** The GDPR does not apply to individuals acting in a "purely personal or household activity", which includes social networking in that context. It **does** apply to "controllers or processors which provide the means for processing personal data for such personal or household activities." **Sources:** [GDPR Art. 2(2)(c), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj); [Recital 18 (text via gdpr-info.eu)](https://gdpr-info.eu/recitals/no-18/). **Support:** direct. **Confidence:** high.
2. **Claim:** Hosts who type in friends' names, and guests who chat, are most likely exempt individuals. g2g, as the organisation that operates the service and stores the data, is the controller and fully subject to the GDPR. It is a controller, not a processor for hosts, because it decides the purposes and means of storage. **Sources:** same as above. **Support:** interp. **Confidence:** high.
3. **Claim:** Being a non-profit does not change this. Art. 30(5) speaks of "an enterprise or an organisation", and nothing in the GDPR exempts non-commercial controllers. **Sources:** [Art. 30 (gdpr-info.eu mirror)](https://gdpr-info.eu/art-30-gdpr/). **Support:** interp. **Confidence:** high.

### 2. Lawful basis per data category (Art. 6(1))

All bases below come from [GDPR Art. 6(1), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj). The mapping to g2g's data is **[Inference]**: the GDPR does not prescribe it, so it should be confirmed.

| Data | Suggested basis | Notes |
|---|---|---|
| Account data from third-party sign-in (name, email, avatar) | 6(1)(b), contract | Needed to provide the account the user asked for. |
| RSVPs, event data, host updates | 6(1)(b), contract | Core service. |
| Group chat messages | 6(1)(b), contract | Core service. Other participants' interest in keeping the thread intact matters when someone asks for erasure (see §4). |
| Names hosts type in for invitees (who may never sign up) | 6(1)(f), legitimate interests (of the host and of g2g in running the invite) | The invitee has no contract with g2g. Requires a balancing test (S4). Invitees can object under Art. 21. |
| Web push subscriptions | 6(1)(b) or 6(1)(a) | The user explicitly opts in through the browser prompt. If you rely on consent, withdrawal must be as easy as giving it (Art. 7(3)). |
| "Connections" between people who attended the same events | 6(1)(b) if it is a core feature users sign up for, otherwise 6(1)(f) | The more it looks like profiling or suggestions, the stronger the case for an LIA and opt-out. Never infer anything beyond "attended the same event". |
| Security logs and abuse prevention | 6(1)(f) | Keep retention short. |

None of these categories is special-category data under Art. 9. **[Inference]** However, free-text chat can contain health or other sensitive details that users volunteer. Mention this in the notice and keep chat retention bounded.

### 3. Information duties (Art. 12–14)

1. **Claim:** When data is collected from the data subject (sign-in, RSVPs, chat), Art. 13 requires the following at the time of collection:
   - controller identity and contact details
   - purposes and lawful basis
   - legitimate interests, where relied on
   - recipients
   - transfers to third countries and the safeguards used
   - retention period
   - the data subject rights
   - the right to withdraw consent
   - the right to complain to a supervisory authority
   - whether providing the data is a contractual requirement

   **Sources:** [GDPR Art. 13, EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj). **Support:** direct. **Confidence:** high.
2. **Claim:** For names typed in by hosts, Art. 14 applies, because the data was not obtained from the data subject. The information must be given "within a reasonable period … at the latest within one month". Art. 14(5)(b) lifts the duty where it "proves impossible or would involve a disproportionate effort". In that case the controller "shall take appropriate measures … including making the information publicly available". **Sources:** [Art. 14 (gdpr-info.eu mirror of the official text)](https://gdpr-info.eu/art-14-gdpr/); [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj). **Support:** direct. **Confidence:** high.
3. **Claim:** In practice for v1:
   - If an invitee opens an invite link, show a short Art. 14 notice there: who stores their name, why, how to get it removed, and a link to the full policy.
   - If the invitee never opens it, g2g has no contact channel. Art. 14(5)(b), together with a public privacy notice, is probably the defensible position.
   - Art. 11(1) says a controller is not obliged to acquire additional information to identify a data subject only in order to comply with the GDPR.

   **Sources:** [Art. 11, 14 EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj). **Support:** interp. **Confidence:** medium. The Article 29 Working Party transparency guidelines (WP260 rev.01) read "disproportionate effort" narrowly and expect the assessment to be documented. I could not extract the PDF text in this session to confirm the paragraph references: [WP260 landing page](https://ec.europa.eu/newsroom/article29/items/622227).
4. **Claim:** Information must be "concise, transparent, intelligible and easily accessible", and requests must be answered within one month. That can be extended by two months where necessary. Responses are free of charge. **Sources:** [Art. 12(1), 12(3), 12(5), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj). **Support:** direct. **Confidence:** high.

### 4. Data subject rights and practical v1 implementation

1. **Access (Art. 15) and portability (Art. 20).** Users can get a copy of their data. Portability covers data the user "provided" where processing is based on consent or contract and is automated, in a "structured, commonly used and machine-readable format". **Source:** [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj). **Support:** direct. **Confidence:** high.
   - **v1 [Inference]:** One JSON export containing the profile, RSVPs, the user's own messages and host updates, push subscription metadata, and the list of connections. Doing this manually through a privacy email is acceptable for MUST, as long as you can meet the one-month deadline. A self-service button is SHOULD.
2. **Rectification (Art. 16).** Let users edit their name and avatar, or re-sync them from the identity provider. Let hosts and invitees correct typed-in names. **Source:** [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj). **Support:** direct/interp. **Confidence:** high.
3. **Erasure (Art. 17).** Data must be erased when, for example, it is no longer necessary, consent is withdrawn, or an objection succeeds. Art. 17(3) lists exceptions, such as legal obligations and legal claims. Art. 19 requires telling recipients about the erasure. **Source:** [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj). **Support:** direct. **Confidence:** high.
   - **v1 [Inference]:** Account deletion should:
     - delete the profile, auth link, push subscriptions, RSVPs and connections
     - for chat messages and host updates, either delete them or replace the author with "Deleted user" and keep the text. Note that message text may itself identify the person, so full deletion is the safer default. Pick one and state it in the notice.
     - for events the user hosted, delete the event or transfer it to a co-host
     - delete the user at the auth provider
     - for backups, rely on the backup retention window and document that deleted data expires from backups within X days
   - Invitees without an account need a way to ask for their name to be removed: an invite-link action or an email.
4. **Objection (Art. 21).** Where you rely on legitimate interests (typed-in names, connections), people can object. Provide a simple way to do so. **Source:** [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj). **Support:** direct. **Confidence:** high.

### 5. Retention

1. **Claim:** Personal data may be kept "no longer than is necessary" (storage limitation), and the notice must state the period or the criteria used to set it. The GDPR sets no fixed periods. **Sources:** [Art. 5(1)(e), Art. 13(2)(a), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj). **Support:** direct. **Confidence:** high.
2. **[Inference] Suggested v1 policy (a product decision, not a legal requirement):**
   - Events, RSVPs, chat and host updates: delete or anonymise about 12 months after the event date, unless you deliberately keep an event-history feature and say so.
   - Typed-in invitee names: delete with the event.
   - Push subscriptions: keep until the user unsubscribes, the push service returns 404/410, or the account is deleted.
   - Accounts: delete or warn after about 24 months of inactivity.
   - Logs: 30–90 days.

### 6. Processors, DPAs and international transfers

1. **Claim:** Processing by a processor must be governed by a contract that sets out specific terms, including:
   - acting only on documented instructions
   - confidentiality
   - security
   - rules for using subprocessors
   - assistance with data subject rights and breaches
   - deletion or return of data at the end of the service
   - audits

   The contract can be in electronic form. **Sources:** [Art. 28(3), 28(9), EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj). **Support:** direct. **Confidence:** high.
2. **Claim:** Vercel's DPA (last updated 17 Mar 2026, effective 31 Mar 2026) is internally inconsistent about scope:
   - It says it applies to customers "on Enterprise and Pro plans". Hobby is not mentioned.
   - It incorporates the 2021 SCCs (Modules 1–3).
   - Its breach notice to customers is "without undue delay" after a confirmed incident.
   - New subprocessors are notified by subscription via privacy@vercel.com, with 5 days to object.

   **Sources:** [Vercel DPA](https://vercel.com/legal/dpa). **Support:** direct. **Confidence:** high, for the page as fetched.
   - **[Inference]:** A Hobby-plan deployment may not be covered by Vercel's DPA, so g2g should plan on a Pro plan or confirm this with Vercel.
3. **Claim:** Vercel Inc. is actively certified under the EU-US DPF. The next certification is due 29 Apr 2027. **Sources:** [DPF participant listing](https://www.dataprivacyframework.gov/participant/6847); [Vercel changelog](https://vercel.com/changelog/vercel-is-now-certified-under-the-eu-us-data-privacy-framework-dpf). **Support:** direct. **Confidence:** high.
4. **Claim:** Status of the DPF:
   - The Commission adopted the EU-US DPF adequacy decision on 10 July 2023 (Decision (EU) 2023/1795).
   - The General Court dismissed the annulment action in T-553/23 *Latombe* on 3 Sep 2025.
   - An appeal (C-703/25 P) was lodged on 31 Oct 2025 and is pending.

   **Sources:** [Adequacy decision PDF](https://commission.europa.eu/system/files/2023-07/Adequacy%20decision%20EU-US%20Data%20Privacy%20Framework_en.pdf); [CJEU press release 106/25](https://curia.europa.eu/site/upload/docs/application/pdf/2025-09/cp250106en.pdf); [Appeal C-703/25 P, OJ](https://eur-lex.europa.eu/eli/C/2025/6610/oj/eng). **Support:** direct. **Confidence:** high.
   - **[Inference]:** Transfers to DPF-certified US vendors are lawful today, but there is a residual risk that the appeal invalidates the framework. DPAs that also contain SCCs (as Vercel's does) are a hedge.
5. **Claim:** The database, auth and email vendors are not yet chosen (package.json has no such dependencies). For each one, check three things: an Art. 28 DPA, an EU data region, and DPF certification or SCCs. **Support:** [Inference]. **Confidence:** n/a.
6. **Web push services.** Browser push services (Google FCM for Chrome, Mozilla's push service, Apple's) are chosen by the user's browser, not by g2g. RFC 8291 encrypts message payloads end to end, so the push service cannot read the content.
   - **[Inference]:** Whether these services are g2g's processors is unclear. A pragmatic v1 approach is to keep payloads minimal and encrypted (the standard Web Push libraries do this), and to name "browser push services (e.g. Google, Mozilla, Apple)" as recipients in the notice.
   - **Source:** [RFC 8291](https://www.rfc-editor.org/rfc/rfc8291). **Confidence:** medium.

### 7. Records of processing (Art. 30)

1. **Claim:** Art. 30(5) exempts organisations with fewer than 250 employees "unless the processing … is likely to result in a risk …, the processing is not occasional, or" it includes special categories or criminal data. **Source:** [Art. 30 (gdpr-info.eu mirror)](https://gdpr-info.eu/art-30-gdpr/); [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj). **Support:** direct. **Confidence:** high.
2. **[Interp]:** g2g's core user-data processing is continuous, not occasional, so the exemption does not apply. Keep a record (a spreadsheet is enough) containing:
   - controller contact details
   - purposes
   - categories of data subjects and data
   - recipients
   - transfers
   - retention periods
   - a general description of security measures

   This follows Art. 30(1)(a)–(g). **Confidence:** high.

### 8. ePrivacy: cookies, local storage and push permission (Sweden)

1. **Claim:** In Sweden, storing information on, or reading it from, a user's device requires information and consent under LEK (lag (2022:482) om elektronisk kommunikation). This applies whether or not the data is personal data. No consent is needed for storage "necessary to provide a service the visitor has explicitly requested" or for transmitting a message. PTS supervises the LEK cookie rules and IMY supervises the GDPR. **Sources:** [IMY cookie banner guide](https://www.imy.se/verksamhet/dataskydd/vi-guidar-dig/skapa-tydliga-kakbanners/); [PTS: Kakor](https://pts.se/internet-och-telefoni/kakor-cookies/); [PTS notice citing 9 kap. 28 § LEK](https://pts.se/contentassets/7b02c828f0984bfba1d1614dc666ab1a/underrattelse-konsumentverket-kaktillsyn_250304.pdf). **Support:** direct. **Confidence:** high.
2. **Claim:** PTS gives a login-session cookie for a bank service as an example of a necessary cookie. PTS stresses that necessity is judged against the service the user requested, so statistics cookies do not qualify. IMY adds that even necessary cookies that process personal data require GDPR information to users. **Sources:** [PTS](https://pts.se/internet-och-telefoni/kakor-cookies/); [IMY](https://www.imy.se/verksamhet/dataskydd/vi-guidar-dig/skapa-tydliga-kakbanners/). **Support:** direct. **Confidence:** high.
   - **[Inference]:** g2g's auth and session cookies and its CSRF cookie are exempt from consent. No banner is needed if nothing else is stored, but list them in the privacy notice.
3. **Claim:** The EDPB says Art. 5(3) of the ePrivacy Directive (which LEK implements) covers any "information", not only personal data. It covers local storage and JavaScript-driven access as well as cookies, regardless of how long the information persists. **Source:** [EDPB Guidelines 2/2023 v2.0, paras 6, 12, 33, 36–37, 44](https://www.edpb.europa.eu/system/files/documents/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf). **Support:** direct. **Confidence:** high.
   - **[Inference]:** Service-worker caches and PWA local storage also fall within scope. They are exempt only while they are strictly necessary for the app the user asked for.
4. **Push notification permission.** The EDPB guidelines do not mention push or service workers.
   - **[Inference]:** Creating a push subscription is triggered by the user accepting the browser's own permission prompt, and it is necessary for a feature the user explicitly requested. That makes it arguably exempt from separate ePrivacy consent. The browser prompt plus an in-app explanation and an off-switch is likely enough.
   - **Confidence:** medium. Neither PTS nor IMY guidance on push was found.

### 9. Breach notification

1. **Claim:** The controller must notify the supervisory authority without undue delay, and where feasible within 72 hours, unless the breach is unlikely to result in a risk (Art. 33(1)). Processors must tell the controller without undue delay (Art. 33(2)). All breaches must be documented (Art. 33(5)). If the risk is high, data subjects must be informed (Art. 34). **Sources:** [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj); [IMY: Personuppgiftsincidenter](https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/personuppgiftsincidenter/). **Support:** direct. **Confidence:** high.
2. **[Inference]:** Write a one-page runbook: who decides, how to assess the risk, the IMY e-service link, and the log template. Make sure each vendor's DPA commits to breach notice. Vercel's does, but "without undue delay" after a *confirmed* incident.

### 10. Children and minimum age

1. **Claim:** Where consent is the basis for an information society service offered directly to a child, Art. 8 sets 16 as the default age and lets member states lower it to 13. Sweden set it at 13: below 13, a person with parental responsibility must give or approve consent. **Sources:** [GDPR Art. 8, EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj); [Lag (2018:218) 2 kap. 4 §, Riksdagen](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-2018218-med-kompletterande-bestammelser_sfs-2018-218/). **Support:** direct. **Confidence:** high.
2. **[Interp/Inference]:** Art. 8 only bites where consent is the lawful basis. g2g mainly relies on contract, and a minor's capacity to enter contracts is governed by national contract law. That question is outside this brief's sources.
   - Pragmatic v1: set a minimum age of 13 in the terms, and do not rely on consent from under-13s.
   - Also check that the chosen sign-in providers enforce their own age limits.
   - If minors are an expected audience, transparency must be child-appropriate (Art. 12(1)).

## Contradictions

- **Vercel DPA scope.** The same document says it forms part of the *Enterprise* terms and also that it applies to *Enterprise and Pro* plans. Hobby is not mentioned ([Vercel DPA](https://vercel.com/legal/dpa)).
- **DPF in Vercel's DPA.** Vercel publicly claims DPF certification ([DPF listing](https://www.dataprivacyframework.gov/participant/6847)), but the DPA text I fetched relies on SCCs and does not mention the DPF. These are not inconsistent, since both mechanisms can coexist. Just note which one you rely on.
- No other contradictions found.

## Missing evidence / open questions

1. Is g2g a registered legal entity (for example an ideell förening)? The controller must be a legal or natural person named in the notice. If it is a private individual running a public service, the analysis of who is liable changes.
2. Which database, auth and email vendors will be used? Their DPAs, EU regions and DPF status were not verified.
3. Is a Vercel Hobby plan covered by any DPA? This needs confirmation from Vercel.
4. Are browser push services processors? No authoritative guidance was found from the EDPB, IMY or PTS.
5. The WP260 paragraph references on "disproportionate effort" were not extracted in this session; the PDF was not readable.
6. Sweden's rules on minors' contractual capacity, if minors under 18 are expected users.
7. The outcome and timing of appeal C-703/25 P on the DPF.
8. The full GDPR text could not be extracted from EUR-Lex in this session. Quotes for Recital 18, Art. 14 and Art. 30(5) were checked against the gdpr-info.eu mirror. Other articles are cited from the official regulation at the EUR-Lex link but were not re-quoted in this session.

## Sources

**Kept:**
- GDPR, Regulation (EU) 2016/679, EUR-Lex: https://eur-lex.europa.eu/eli/reg/2016/679/oj (primary law)
- gdpr-info.eu mirror of the official text, used to verify Recital 18, Art. 14 and Art. 30 wording: https://gdpr-info.eu/recitals/no-18/, https://gdpr-info.eu/art-14-gdpr/, https://gdpr-info.eu/art-30-gdpr/
- Lag (2018:218), Riksdagen: https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-2018218-med-kompletterande-bestammelser_sfs-2018-218/ (Swedish age 13)
- IMY, *Skapa tydliga kakbanners*: https://www.imy.se/verksamhet/dataskydd/vi-guidar-dig/skapa-tydliga-kakbanners/ (LEK vs GDPR, PTS vs IMY roles)
- IMY, *Personuppgiftsincidenter*: https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/personuppgiftsincidenter/ (breach reporting)
- PTS, *Kakor (cookies)*: https://pts.se/internet-och-telefoni/kakor-cookies/ (necessary-cookie examples)
- PTS supervision notice citing 9 kap. 28 § LEK: https://pts.se/contentassets/7b02c828f0984bfba1d1614dc666ab1a/underrattelse-konsumentverket-kaktillsyn_250304.pdf
- EDPB Guidelines 2/2023 v2.0, technical scope of Art. 5(3) ePD: https://www.edpb.europa.eu/system/files/documents/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf
- Vercel DPA: https://vercel.com/legal/dpa
- DPF participant listing for Vercel: https://www.dataprivacyframework.gov/participant/6847
- Commission DPF adequacy decision: https://commission.europa.eu/system/files/2023-07/Adequacy%20decision%20EU-US%20Data%20Privacy%20Framework_en.pdf
- CJEU press release 106/25 (T-553/23): https://curia.europa.eu/site/upload/docs/application/pdf/2025-09/cp250106en.pdf
- Appeal C-703/25 P: https://eur-lex.europa.eu/eli/C/2025/6610/oj/eng
- RFC 8291, Message Encryption for Web Push: https://www.rfc-editor.org/rfc/rfc8291

**Rejected or deprioritised:**
- trustyourwebsite.com and certreports.com: secondary or commercial; the primary PTS and CJEU sources cover the same points.
- WP260 PDF: authoritative, but the text could not be extracted in this session, so only the landing page is cited.

## Next steps

1. Pick the database, auth and email vendors. For each, record the DPA URL, the EU region, and the DPF status or SCCs in the record of processing.
2. Confirm which Vercel plan is needed for DPA coverage.
3. Draft the privacy notice and the Art. 14 invite-page snippet in `messages/en_US.json`. Have IMY's guidance, or counsel, review them.
4. Design the account-deletion cascade (DB foreign keys plus the auth-provider API) and the JSON export before building the schema.
