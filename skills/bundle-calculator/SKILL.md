---
name: bundle-calculator
description: Adds a bundle savings calculator with fnlowl that shows the real saving on a set compared with buying the items one by one. Use for "show bundle savings", "gift set calculator", "how much do I save on the bundle", or "savings calculator".
---

# Job 7: Bundle calculator

A small calculator on the bundle page: the price of the items bought one by
one, the bundle price, and the saving. Real stores report about 15% to 20%
larger orders with bundles. Why these settings: [references/research.md](references/research.md).

## Before you start

Run [Before every shift](../../README.md#before-every-shift): `list_projects`,
pass the store's `project` on every call, and `read_analytics` to confirm the
site has traffic. This job only creates drafts.

## Get the real numbers

Ask the person for the bundle, its items, each item's current price and the
bundle price. The "bought separately" total must be prices the items really
sell at. In the EU a struck-through price must be the lowest of the last 30 days.

Show the saving the way that reads bigger: under $100, a percent; over $100, a
dollar amount.

## Build it

1. `create_widget` with `kind: "calculator"` and:
   - `calcInputs`, in this order (whole numbers; `min`, `max`, `step`,
     `default`):
     1. "Items bought separately ($)", `default` the real total.
     2. "Bundle price ($)", `default` the bundle price.
   - `calcFormula`: inputs are `a` and `b` by position. For a dollar saving use
     `a - b`; for a percent use `(a - b) * 100 / a`. Only numbers, `+ - * /`
     and brackets are allowed.
   - `calcOutputTemplate`: "You save ${{result}}" or "You save {{result}}%".
     The result is rounded to 2 decimals.
   - `headline` naming the bundle.
   - A calculator asks for no email by default. Set `requireEmail: true` only
     if the person wants the saving sent by email.
2. Fix everything in `issues` with `update_widget`. Sending `calcInputs`
   replaces every list on the widget, so send the full set.

## Go live

- Show the person the inputs and the result. On a clear yes, call
  `request_widget_publish`.
- A calculator only appears where the page has its placeholder. Give the person
  the `placement` value for the bundle's product page.

## Watch out

- No fake "worth" prices. US and EU rules both require the compared price to
  be real.
- Check the discount against each item's margin; a bundle can lift order value
  while profit stays flat.
