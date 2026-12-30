---
name: exit-offer-popup
description: Builds an exit offer popup with fnlowl that shows a modest offer to desktop shoppers about to leave, with a timed version for phones, and collects their email. Use for "exit intent popup", "stop shoppers leaving", "popup with a discount before they go", or "exit offer".
---

# Job 3: Exit offer popup

When a desktop shopper moves to leave, a popup offers something in exchange for
an email. Phones get a separate timed popup, because exit intent cannot be
detected on a touch screen. Why these settings: [references/research.md](references/research.md).

## Before you start

Run [Before every shift](../../README.md#before-every-shift): `list_projects`,
pass the store's `project` on every call, and `read_analytics` to confirm the
site has traffic. This job only creates drafts.

## Pick the offer

Ask the person what they can afford to give. A bigger discount does not mean
more signups: in tests 10% beat 15%, and a free gift or "$10 off $60" beat a
percentage.

## Build it

1. `create_widget` with `kind: "popup"` for desktop:
   - `trigger: "exit-intent"`.
   - `headline` tied to what they were looking at, such as "Still deciding?
     Here's $10 off." No guilt-trip copy.
   - `rewardType: "static"` and `rewardCode` with the store's code (Job 10 makes
     it a one-use code).
   - `audienceRules`: `{ facet: "device", operator: "is", value: "desktop" }`.
   - `hideOnValue: "/checkout, /thank-you"`. Keep it on cart pages: popups
     there convert far better than on the home page.
   - `cooldownDays: 3` hides it for 3 days after a close, and
     `maxDismissals: 2` stops it after the second close. Someone who signs up
     is not asked again for a year.
2. `create_widget` again for phones, same copy and offer, with
   `trigger: "time"`, `triggerValue: 10` (seconds) and
   `audienceRules`: `{ facet: "device", operator: "is", value: "mobile" }`.
3. Fix everything in `issues` with `update_widget`.

## Go live

Show the person both popups. On a clear yes, call `request_widget_publish` for
each. Popups appear sitewide once approved.

## Watch out

- Expect around 1% to 4% of displays to sign up. Exit intent converts below
  other triggers; judge it on orders, not signups.
- Never block the back button or trap the visitor. Google treats back-button
  hijacking as spam.
- A shared code spreads to coupon sites. Job 10 fixes that.
