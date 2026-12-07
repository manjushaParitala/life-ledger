# LifeLedger: Vision

| | |
|---|---|
| Status | Draft v0.1 |
| Updated | 2026-11-25 |
| Next docs | [PRD](02-prd.md), [TRD](03-trd.md) |

## Vision statement

One place to organize, manage and remember everything important in everyday life, so nothing that matters slips through the cracks.

## The problem

Adult life runs on dozens of deadlines that live in different places. Electricity bills arrive by SMS, insurance renewals by email, warranty cards sit in a drawer, the car's PUC certificate expires quietly, and a doctor's follow-up lives only in someone's memory. Each item is small. Missing one costs money (late fees, lapsed policies, fines), time, or health.

Today people stitch this together with spreadsheets, phone reminders, notes apps and memory. None of these know that a car insurance renewal, the insurance document, and the reminder to renew it are the same thing. The information is scattered, and the reminders aren't connected to it.

## Who it is for

LifeLedger is open to anyone. The first versions are designed around **an individual managing their own responsibilities**: bills, documents, vehicles, health, subscriptions and goals. Couples and families are the next audience. They reuse everything built for the individual and add shared spaces, member roles and split responsibilities.

## What makes it different

**Every record can carry its own reminders.** A bill knows its due date, a warranty knows when it ends, a vehicle knows its service and insurance dates. One central engine turns those dates into reminders across every channel, so users never have to set reminders by hand for things the app already knows.

## Product principles

1. **Remember so the user doesn't have to.** Any date stored in the app can produce a reminder.
2. **Fast capture.** Adding a bill or a document takes seconds, not a form marathon.
3. **One timeline.** Everything due, expiring or upcoming appears in one view, whichever module it came from.
4. **Private by default.** This is sensitive personal data, so it is never shared, sold or used for ads.
5. **India first, not India only.** Defaults are INR, DD/MM/YYYY and Indian concepts (PUC, RC, FASTag), with the domain kept general enough to localise later.

## Scope: capability areas

The full product, before it is split into versions:

| Area | What it covers |
|---|---|
| Bills and subscriptions | Recurring payments, due dates, paid status, subscription renewals |
| Expenses | Spending log, categories, monthly summaries |
| Documents | Secure upload and storage, expiry tracking |
| Warranties and assets | Purchases, warranty periods, service history |
| Vehicles | Insurance, PUC, service schedule, RC and licence renewals |
| Health | Medical appointments, follow-ups, prescriptions |
| Tasks, goals and habits | Personal productivity and streaks |
| Important dates | Birthdays, anniversaries, one-off events |
| Notes | Standalone notes and notes attached to any record (bill, vehicle, document, appointment), with optional reminders |
| Family | Shared spaces, members, roles, assigned responsibilities |
| Smart reminders (core) | Central engine with in-app (bell), email and browser push delivery |

## Non-goals

- **Moving money.** No bill payment, bank aggregation or UPI integration. LifeLedger tracks money; it doesn't touch it.
- **Accounting or tax software.** Expenses are for awareness, not bookkeeping.
- **Native mobile apps in the first releases.** The web app is responsive and works on mobile browsers.
- **Social features.** Sharing is limited to people in your own family space.

## Success measures

| Measure | Signal |
|---|---|
| Zero missed dues | No tracked bill or renewal goes past due without a reminder |
| Daily use | The creator replaces spreadsheets and notes with LifeLedger for at least a month |
| Real users | Friends and family actively using it (target to be set in the PRD) |
| Portfolio quality | Clean architecture, tests, documentation and a deployed demo |

## Constraints

- **Ambition:** personal and portfolio first; may go public later.
- **Platform:** responsive web.
- **Stack:** Nx monorepo with React, NestJS, PostgreSQL, Redis/BullMQ and AWS. Details are in the TRD.
- **Team:** one developer, so scope must stay small and each release usable on its own.

## Roadmap shape

The order of phases is fixed; their exact contents are decided in the PRD.

1. **MVP:** the reminder engine plus the modules that prove it.
2. **Personal productivity:** tasks, goals, habits.
3. **Family:** shared spaces and roles.
4. **Advanced:** insights, smarter scheduling, integrations.

## Open questions

1. **iPhone push.** Browser push on iPhone needs the site added to the home screen (iOS 16.4+). Accept that, or make email the fallback for iOS users?
2. **Data security.** Should documents get extra protection such as encryption at rest or a vault PIN, and from which version?
3. **Going public.** Does a public launch need anything beyond hosting, such as a privacy policy and data deletion?
