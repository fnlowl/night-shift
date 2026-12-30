---
name: product-finder-quiz
description: Builds a product finder quiz with fnlowl that asks who it is for, the budget and a preference, recommends one of the store's products, and collects the shopper's email. Use for "make a product quiz", "gift finder", "help shoppers pick a product", or "a quiz that collects emails".
---

# Job 1: Product finder quiz

A short quiz on collection pages: who is it for, what budget, what they like.
Each result names a real product, and the shopper leaves an email to get it.
Why these settings: [references/research.md](references/research.md).

## Before you start

Run [Before every shift](../../README.md#before-every-shift): `list_projects`,
pass the store's `project` on every call, and `read_analytics` to confirm the
site has traffic. This job only creates drafts.

## Build it

1. `read_brand` and `read_ai_context` for the store's voice. Ask the person for
   3 to 6 products to recommend, with links and prices. Never invent products.
2. `list_widgets` to see whether a quiz already exists.
3. `create_widget` with `kind: "quiz"` and:
   - `quizQuestions`: 3 to 5 questions, each one able to change the result.
     Start with the easiest: "Who is it for?" for gift stores, or "What do you
     need it for?" otherwise. Then budget, then one about taste.
   - Scores add up, so keep the math simple: score the budget options 0, 10
     and 20, the other options 0 to 3. Then each budget band is one score range.
   - `quizTiers`: one tier per product. `minScore` and `maxScore` must cover
     every possible total with no gaps. `label` is the product name; `message`
     says why it fits and links to it.
   - `headline` such as "Find your match in 30 seconds", `buttonText` such as
     "Show my match", and `requireEmail: true` with a short `consentText`.
   - `subject` and `emailBody` that send the match.
4. Fix everything listed in `issues` with `update_widget`. Send `quizQuestions`
   and `quizTiers` together and complete: one list sent replaces all of them.

## Go live

- Show the person the questions, tiers and email. On a clear yes, call
  `request_widget_publish`; the quiz goes live when they approve it on the
  Widgets screen.
- A quiz only appears where the page has its placeholder. Give the person the
  `placement` value from `request_widget_publish` for the pages it belongs on.

## What comes next

Each lead keeps its result tier (`read_lead`). Job 8,
[welcome-emails](../welcome-emails/), branches on it with `quizTierLabel`.

## Watch out

- Judge it on emails per visitor first. Most quiz orders come within 7 days,
  not the same day.
- Zero views after approval means the placeholder or the fnlowl snippet is
  missing from the page.
- On a store with only a few products, a quiz adds little; a buying guide
  (Job 5) may fit better.
