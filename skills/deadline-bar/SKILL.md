---
name: deadline-bar
description: Adds a deadline bar with fnlowl that shows a real date across the site (last day to order for delivery, sale end, preorder close), then switches to the next real option when it passes. Use for "add an order-by banner", "shipping deadline bar", "announce when the sale ends", or "top bar with a date".
---

# Job 2: Deadline bar

A slim bar at the top of every page with a real date: "Order by Mon, Dec 14 for
delivery before the holidays." When the date passes, a second bar says what is
still possible. Why these settings: [references/research.md](references/research.md).

## Before you start

Run [Before every shift](../../README.md#before-every-shift): `list_projects`,
pass the store's `project` on every call, and `read_analytics` to confirm the
site has traffic. This job only creates drafts.

## Get the real date

Ask the person for the deadline and how they worked it out. For delivery dates,
no carrier publishes a cutoff for each holiday; the store adds its carrier's
transit time to its own packing time. Check weekends and public holidays on the
delivery side. Never show a date the store cannot meet.

## Build it

1. `create_widget` with `kind: "announcement-bar"`:
   - `barMessage`: a date, not a speed. "Order by Mon, Dec 14 for delivery
     before the holidays" beats "Ships in 3-5 days".
   - `barCtaText` and `barCtaUrl` to the relevant collection.
   - `barPosition: "top"`, `hideOnValue: "/checkout"`.
   - `startAt` about a week before the deadline; `endAt` the deadline itself.
2. If something is still possible after the deadline (e-gift cards, pickup,
   express shipping), create a second announcement bar:
   - `barMessage` such as "Too late to ship? Send an e-gift card today."
   - `startAt` equal to the first bar's `endAt`; `endAt` when that option ends.

## Go live

Show the person both bars and their dates. On a clear yes, call
`request_widget_publish` for each. Bars appear sitewide once approved, and only
inside their `startAt` and `endAt` window.

## Watch out

- A bar collects no emails. Pair it with a capture widget from another job.
- No fake countdowns or deadlines that move. Both US and EU regulators treat
  them as misleading.
- `startAt` and `endAt` are UTC milliseconds. Convert from the store's time
  zone, or the switch happens at the wrong hour.
