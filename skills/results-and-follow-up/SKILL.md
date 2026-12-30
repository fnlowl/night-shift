---
name: results-and-follow-up
description: Writes a campaign results report from fnlowl analytics (leads, conversions, revenue by widget, test outcomes) and drafts the follow-up that keeps new leads from going cold. Use for "how did the campaign go", "campaign report", "follow up with new leads", or "what to send after the sale".
---

# Job 14: Results and follow-up

Two jobs. First, an honest report of what the campaign did. Second, a follow-up
so new leads do not go cold: holiday first-time buyers are less likely to buy
again, but those who do come back sooner. Why these settings:
[references/research.md](references/research.md).

## Before you start

Run [Before every shift](../../README.md#before-every-shift): `list_projects`,
pass the store's `project` on every call, and `read_analytics` to confirm the
site has traffic. This job only creates drafts.

## The report

Run it a day or two after the campaign ends; late orders still count.

1. `read_analytics` with `from` and `to` covering the campaign. It returns the
   window before it too, plus leads by device and source.
2. `list_widget_analytics` and `read_widget_results` for each widget: views,
   leads, conversions and revenue.
3. `read_experiment_results` for any Job 11 test.
4. Report per widget: views, leads, conversion, orders and revenue. Compare
   with the window before, and say the comparison is not proof of cause. Take
   away discount cost when the person can give it. Never quote revenue without
   its comparison.

Orders and revenue only appear when they are reported: by Shopify orders (the
connection must be re-authorised) or by the store's own signed server call.
Without either, report leads and say why revenue is missing.

## The follow-up

1. `read_sending_status`; without a verified domain nothing goes out.
2. `draft_sequence` for future leads, or `draft_campaign` for the ones already
   collected:
   - Within a week: "treat yourself" for leads who did not buy.
   - About two weeks later: a check-in with picks based on their quiz result
     or survey answer. Second purchases usually come 15 to 35 days after the
     first.
   - The next occasion the store sells for.
3. Show the person every email. A campaign is sent by them from the dashboard;
   a sequence starts only after `activate_sequence` and their approval.

## Watch out

- Do not over-send after a peak. Irrelevant and too frequent emails are the
  top reasons people unsubscribe.
- `list_leads` does not show who can be mailed; do not quote an audience size.
- Keep spam complaints under 0.1%.
