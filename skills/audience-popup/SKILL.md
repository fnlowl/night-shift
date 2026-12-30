---
name: audience-popup
description: Builds a fnlowl popup for a second audience (self-gifters, friends, a niche, people browsing one collection) shown only on the pages they browse, plus an after-the-date version. Use for "popup for a different audience", "self-gifting offer", "target one collection with a popup", or "treat yourself campaign".
---

# Job 12: Audience popup

Not every shopper is the main buyer the store writes for. Self-gifters, people
buying for friends, or fans of one collection respond to their own message. This
popup speaks to them on the pages they browse. Why these settings:
[references/research.md](references/research.md).

## Before you start

Run [Before every shift](../../README.md#before-every-shift): `list_projects`,
pass the store's `project` on every call, and `read_analytics` to confirm the
site has traffic. This job only creates drafts.

## Build it

1. Ask the person which audience and which collection pages fit. Use their real
   offer; a gift with purchase or "one for them, one for you" often fits better
   than a deep discount.
2. `create_widget` with `kind: "popup"` and:
   - `headline` written for that audience, never mocking anyone.
   - `showOn: "url"` and `showOnValue` the paths of those collections.
   - `startAt` and `endAt` if it belongs to a date.
   - `trigger: "time"`, `triggerValue: 8`, and a `rewardCode` or one-use code
     (Job 10) if there is an offer.
3. If the moment has an "after" (the day after a holiday, the end of a sale),
   `create_widget` again with a treat-yourself message and its own dates.
4. Fix everything in `issues` with `update_widget`.

## Go live

Show the person the popups and their dates. On a clear yes, call
`request_widget_publish` for each.

## Watch out

- Target by page, not by guess. Audience rules only see the traffic source,
  device and new or returning visitor, not who someone is buying for. To ask,
  use the Job 6 survey.
- Copy that assumes everyone is the main buyer (for example, that everyone has
  a partner) turns people away.
