---
name: deadline-reminder-email
description: Drafts a last-call email with fnlowl before a real deadline (shipping cutoff, sale end), plus a second email after it with the option that is still open, such as e-gift cards or pickup. Use for "last day to order email", "deadline reminder", "last call campaign", or "email about e-gift cards after the cutoff".
---

# Job 9: Deadline reminder email

Two one-off emails to the store's leads. The first goes before the deadline:
order by this date. The second goes after it: here is what is still possible.
In one study of 16 real seasonal emails, half had no discount; the deadline did
the work. Why these settings: [references/research.md](references/research.md).

## Before you start

Run [Before every shift](../../README.md#before-every-shift): `list_projects`,
pass the store's `project` on every call, and `read_analytics` to confirm the
site has traffic. This job only creates drafts.

## Build it

1. `read_sending_status`. Without a verified sending domain nothing will go out.
2. Get the store's real deadline (see Job 2, [deadline-bar](../deadline-bar/)).
3. `draft_campaign` for the last call:
   - `subject` with the date, such as "Order by Mon, Dec 14 for delivery in
     time".
   - `body` with the date in the first line and again under the button.
     "Good news, procrastinators" style openers work.
   - `recipientScope`: `"all"`, or one widget id to mail only that widget's
     leads.
4. If something is still possible after the deadline (e-gift cards, pickup,
   express shipping), `draft_campaign` again for after it: "Too late to ship?
   An e-gift card arrives today." Shopify can schedule an e-gift card for a
   chosen date.

## Go live

The agent cannot send campaigns. Show the person both drafts and the day each
should go out. They send them from the Campaigns screen.

## Watch out

- Use only the real date. A fake or moving deadline is a dark pattern under
  FTC guidance.
- A countdown timer in the email is no sure win; in one set of 16 tests it tied
  with no timer.
- `list_leads` does not show who can be mailed. Do not quote a recipient count
  from it.
