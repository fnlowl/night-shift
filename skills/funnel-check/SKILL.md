---
name: funnel-check
description: Checks every fnlowl widget to find where visitors drop off (views, completions, leads, per-question drop-off, device and source), compares each step with benchmarks, and proposes fixes. Use for "why is my popup not converting", "check my funnel", "where do people drop off", or "audit my widgets".
---

# Job 13: Funnel check

A read-only check: which widget loses people, at which step, and why. Every
step has its own benchmark. Run it a week into any campaign, while there is
still traffic to save. Why these settings: [references/research.md](references/research.md).

## Before you start

Run [Before every shift](../../README.md#before-every-shift): `list_projects`,
pass the store's `project` on every call, and `read_analytics` to confirm the
site has traffic. This job only reads; it changes nothing until the person
agrees to a fix.

## Read the numbers

1. `read_analytics` with `from` and `to` (epoch ms, both) for the period. It
   adds the same-length window before it, and leads by device and UTM source.
   Conversion 0 with 0 views means no data, not 0%.
2. `list_widget_analytics` to rank the widgets, best converting first.
3. `read_widget_results` on each widget: views, completions, leads,
   conversions, revenue, and drop-off per question.
4. `read_widget` on any widget with a leak, to see its settings.

## Compare each step

| Step | Benchmark |
|---|---|
| Popup views to signups | about 3% or more; 3% to 8% is typical |
| Quiz starts to finishes | about 65% |
| Quiz starts to emails | about 40% |

Do not compare a per-visitor rate with a per-starter rate; they measure
different steps.

## Common leaks and their fixes

- **Mobile below desktop.** In every dataset found, mobile converts better, so
  the phone layout is the problem.
- **Many closes right away.** The trigger fires too early. Use 6 to 10 seconds.
- **Drop at one quiz question.** Cut or simplify it. Past 8 questions, finishes fall.
- **A phone field.** It roughly halves signups. Remove it.
- **Zero views on a live quiz, survey, calculator or lead magnet.** The page has
  no placeholder for it.
- **Shown to buyers or at checkout.** Set `hideOnValue: "/checkout, /thank-you"`.

## Next step

Give the person the 3 to 5 biggest leaks, the evidence for each and the fix,
and ask before changing anything. Edits go through `update_widget` (read the
widget first; one list sent replaces them all).
