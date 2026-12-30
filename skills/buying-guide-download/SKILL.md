---
name: buying-guide-download
description: Offers a buying guide or gift guide with fnlowl, organised by need and budget, that is emailed as a download link in exchange for an address. Use for "lead magnet", "gift guide PDF", "give away a guide for emails", or "downloadable buying guide".
---

# Job 5: Buying guide download

A guide grouped by who or what it is for and by budget. The shopper leaves an
email and gets the guide by link. In one large dataset, guides and reports
converted better than discount offers. Why these settings: [references/research.md](references/research.md).

## Before you start

Run [Before every shift](../../README.md#before-every-shift): `list_projects`,
pass the store's `project` on every call, and `read_analytics` to confirm the
site has traffic. This job only creates drafts.

## Get the guide ready

The person supplies the guide as a hosted PDF link, made from their real
products and prices. Every product should link to the store. Keep text readable
on a phone.

Keep an open web version for search, and offer the PDF as the extra (a
printable list, or with a code). A guide that only exists behind a form cannot
be found by search.

## Build it

1. `create_widget` with `kind: "lead-magnet"` and:
   - `type: "static"` and `contentUrl` the PDF link.
   - `headline` with the budget or the need, such as "The best picks under
     $50". `buttonText` "Send me the guide".
   - `subject` and `emailBody`. The body must keep `{{download_link}}`, which
     becomes a signed link to the guide.
2. Fix everything in `issues` with `update_widget`.

## Go live

- Show the person the form and the email. On a clear yes, call
  `request_widget_publish`.
- A lead magnet only appears where the page has its placeholder. Give the
  person the `placement` value for the guide page. A form placed in the page
  converts far better than a popup.

## Watch out

- The guide is delivered by email, and no email goes out until the account has
  a verified sending domain. Check `read_sending_status` first.
- Test it against the store's usual discount offer; sources disagree on which
  wins.
