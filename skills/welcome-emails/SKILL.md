---
name: welcome-emails
description: Drafts a short welcome email series with fnlowl for new leads from a quiz or survey, branching on the quiz result or the survey answer. Use for "welcome emails for new leads", "follow up with quiz takers", "email series by segment", or "automate emails after signup".
---

# Job 8: Welcome emails

Three emails for each new lead: the first right away, then picks that match
their answer, then a reason to buy now. Welcome emails are among the best
earners a store sends. Why these settings: [references/research.md](references/research.md).

## Before you start

Run [Before every shift](../../README.md#before-every-shift): `list_projects`,
pass the store's `project` on every call, and `read_analytics` to confirm the
site has traffic. This job only creates drafts.

## Build it

1. `read_sending_status`. Without a verified sending domain nothing will be
   delivered; tell the person before drafting.
2. `list_widgets` and pick the capture widget: the Job 1 quiz or the Job 6
   survey. For the survey, `read_widget` to get the question `id`.
3. `draft_sequence` with `name`, `widgetId` and:
   - `steps` (shared by everyone): email 1 at once, with the code or quiz
     match.
   - `branch.filters`, first match wins, a catch-all last:
     - Quiz: `field: "quizTierLabel"`, `equals` a tier label.
     - Survey: `field: "answer"`, `questionId`, `equals` one option.
     - Last: `field: null`, for everyone else.
   - Each branch's `steps`: `{ type: "delay", delayDays: 1 }`, email 2 with
     picks for that group, another 1-day delay, then email 3 with a real
     reason to buy now (a deadline, a bundle, a guarantee).
4. Write from the store's real products. A dollar amount can read bigger than a
   percent.

## Go live

Show the person every email and the branch rules. On a clear yes, call
`activate_sequence`. It only requests activation: future leads are enrolled
after the person approves it in the dashboard.

## Watch out

- The branch is chosen once, when the shared steps end, so put the split
  after email 1.
- Leave at least a day between emails. Ahead of a deadline, keep the whole
  series short enough to finish before it.
- `list_leads` does not show who can be mailed. Imported or unconfirmed
  addresses are skipped, so do not promise a number of recipients.
- Keep spam complaints low: Google asks senders to stay under 0.1%.
