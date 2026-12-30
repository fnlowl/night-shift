---
name: shopper-survey
description: Builds a one-question survey with fnlowl that asks shoppers who or what they are shopping for before the email, so later emails can match each answer. Use for "ask shoppers who it is for", "segment my visitors", "survey before signup", or "who are you shopping for form".
---

# Job 6: Shopper survey

One easy question first, the email second, such as "Who are you shopping for?"
The answer is saved with the lead, so the welcome emails (Job 8) can speak to
each group differently. Why these settings: [references/research.md](references/research.md).

## Before you start

Run [Before every shift](../../README.md#before-every-shift): `list_projects`,
pass the store's `project` on every call, and `read_analytics` to confirm the
site has traffic. This job only creates drafts.

## Build it

1. Agree the question with the person. Gift stores: "Who are you shopping for?"
   (My partner, Family, A friend, My pet, Myself). Others: the choice that most
   changes what they would buy.
2. `create_widget` with `kind: "survey"` and:
   - `questions`: that one question, `type: "single"`, 3 to 6 plain options.
   - `requireEmail: true` (a survey does not ask for an email by default) and
     a short `consentText`.
   - An incentive next to the email field if the person has one.
   - Keep it to the question and the email. Each extra field lowers signups.
3. `read_widget` and note the question's `id`. Job 8 branches on it.
4. Fix everything in `issues` with `update_widget`. Sending `questions` replaces
   every list on the widget, so send the full set.

## Go live

- Show the person the survey. On a clear yes, call `request_widget_publish`.
- A survey only appears where the page has its placeholder. Give the person the
  `placement` value for collection and product pages.

## What comes next

Job 8, [welcome-emails](../welcome-emails/), branches with `field: "answer"`,
the `questionId` from step 3, and `equals` set to one option.

## Watch out

- Use plain options. A vague question or a long list turns the extra step into
  friction.
- No countdown timer here; save urgency for a real deadline (Job 2).
