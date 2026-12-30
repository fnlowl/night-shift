---
name: offer-ab-test
description: Runs an A/B test with fnlowl that splits traffic between two versions of a popup with clearly different offers, sized for a small store's traffic, and reads the result without stopping early. Use for "A/B test my popup", "test two offers", "which headline converts better", or "split test".
---

# Job 11: Offer A/B test

Two versions of one popup, shown to different visitors, to learn which brings
more signups. Only about 1 in 9 onsite tests finds a winner, so test a big
difference, like the offer itself, not a word swap. Why these settings:
[references/research.md](references/research.md).

## Before you start

Run [Before every shift](../../README.md#before-every-shift): `list_projects`,
pass the store's `project` on every call, and `read_analytics` to confirm the
site has traffic. Starting a test changes what live visitors see, so get a
clear yes before `start_experiment`.

## Build it

1. `list_widget_analytics` to pick the control: a live popup with steady views.
2. `read_widget` on it, then `create_widget` with the same kind and settings
   and one big change. Good pairs: discount vs free gift, "10% off" vs "$10
   off", offer vs no offer. Change one thing only.
3. Show the person the variant. On a clear yes, `request_widget_publish`. Both
   arms must be live before a test can start, so wait for their approval.
4. `start_experiment` with `widgetId` (the control) and `variantWidgetIds` set
   to the one variant. Leave `holdoutPct` at 0: the holdout sees no widget and
   measures no lift.

## Read it

- `read_experiment_results`. No verdict comes before 100 views per arm, 20
  leads and 7 days. `insufficient_data` means no rate yet.
- `verdict` reads `collecting`, `leaning` or `winner`. It informs a decision
  and changes nothing by itself.
- Decide the length before starting and do not stop on an early lead; daily
  peeking makes false winners common.
- While the test runs, neither widget can be edited.
- When done, the person chooses: `stop_experiment`, then keep the winner live.

## Watch out

- Fnlowl tests whole widgets, not single elements. A headline test means two
  widgets.
- Views are page loads, not unique visitors, so the "beats control" odds look
  surer than they are.
- A small store cannot test purchases: at a 2% order rate, a 10% lift needs
  tens of thousands of visitors per version. Test signups, and check revenue
  per view with `read_widget_results`.
- Half of tests need two weeks. Do not start one right before a short sale.
