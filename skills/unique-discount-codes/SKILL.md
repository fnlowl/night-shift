---
name: unique-discount-codes
description: Switches fnlowl capture widgets from one shared discount code to a one-use Shopify code per lead, with an expiry, so codes cannot leak to coupon sites. Use for "unique discount codes", "stop my code leaking", "one-time codes for each signup", or "expiring discount".
---

# Job 10: Unique discount codes

A shared code like WELCOME10 ends up on coupon sites and browser extensions. A
one-use code per lead stops working after its first use, and shows which lead
bought. Why these settings: [references/research.md](references/research.md).

## Before you start

Run [Before every shift](../../README.md#before-every-shift): `list_projects`,
pass the store's `project` on every call, and `read_analytics` to confirm the
site has traffic. This job edits widgets that may already be live, so get a
clear yes before each change.

## Check Shopify first

One-use codes are created in the store's Shopify. `list_integrations` must show
Shopify connected, and a connection made before the discount update must be
re-authorised in fnlowl. Until then each lead gets the widget's static code
instead, with no error.

## Build it

1. `list_widgets`, then `read_widget` on each capture widget that gives a code
   (Job 3 popups, Job 6 survey, Job 1 quiz).
2. `update_widget` with only these fields, and no lists:
   - `rewardType: "unique"`.
   - `rewardPercent`: the percent off, such as 10.
   - `rewardExpiryDays`: days the code stays valid. 81.5% of retail codes are
     used within 7 days, and a 24-hour expiry loses close to half of them.
     Around 7 days fits, or a date tied to a real deadline.
   - Keep `rewardCode` as the fallback code.
3. Wheel prizes (Job 4) are set per slice with `rewardPercent`, not here.

## Go live

An edit to a live widget changes what visitors get at once, with no approval
step. It needs a key or connector with the `publish` scope, and it is refused
while the widget is in a running A/B test (Job 11).

## Watch out

- A one-use code still does not stop one person signing up with several emails.
  In Shopify, limit the discount to new customers or add a minimum spend.
- A one-use code can still be passed to a friend; it is single-use, not tied to
  a person.
- Check Shopify's combination settings so the code does not stack with a
  sitewide sale by accident.
