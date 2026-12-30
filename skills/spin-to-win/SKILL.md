---
name: spin-to-win
description: Builds a short spin-to-win wheel with fnlowl where every slice wins a low-cost prize, runs it for a few days, and collects emails. Use for "spin the wheel popup", "prize wheel", "gamified email signup", or "spin to win for my store".
---

# Job 4: Spin to win

A popup with a prize wheel. The shopper enters an email, spins, and always wins
something cheap for the store to give: free shipping, gift wrap, a small
discount. Run it for days, not weeks. Why these settings: [references/research.md](references/research.md).

## Before you start

Run [Before every shift](../../README.md#before-every-shift): `list_projects`,
pass the store's `project` on every call, and `read_analytics` to confirm the
site has traffic. This job only creates drafts.

## Plan the prizes

Ask the person for 4 to 6 prizes and the code for each. Price the wheel first:
multiply each prize's cost by its chance. Free shipping wins turned into orders
far more often than percentage discounts (15% vs 4.4% in one dataset).

## Build it

1. `create_widget` with `kind: "popup"` and:
   - `firstStep: "spin-to-win"`.
   - `wheelSegments`: one per prize, each with a `label` and a non-blank
     `rewardCode`. A blank code is a losing slice; do not add one. `weight` sets
     relative odds (0 never comes up).
   - Set `rewardPercent` on a slice to issue a one-use code for that percent
     off, with its `rewardCode` as the fallback.
   - `trigger: "time"` with `triggerValue: 8`, not on arrival.
   - `startAt` and `endAt` for a short run of 5 to 10 days.
     `hideOnValue: "/checkout, /thank-you"`.
2. Fix everything in `issues` with `update_widget`. The wheel needs at least
   2 segments, each with a label, and at least one with a chance above 0.

## Go live

Show the person the slices, odds and the rules text. On a clear yes, call
`request_widget_publish`. The won code is shown on screen and repeated in the
email.

## Watch out

- A prize wheel can count as a sweepstakes. Say "no purchase necessary" and link
  the rules. Some US states (New York, Florida) require registration when total
  prizes exceed $5,000.
- One-use codes need a Shopify connection re-authorised after the discount
  update; until then the slice's fallback code is used. Check with
  `list_integrations`.
- Judge it on emails per display and codes redeemed, not spins.
