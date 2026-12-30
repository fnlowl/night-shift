# Night Shift

**Your agent works the night shift. You approve in the morning.**

14 jobs a small online store can hand to an AI agent, built on
[fnlowl](https://fnlowl.com). The agent builds, checks and drafts while you are
away. Nothing reaches a visitor or a customer until you approve it in the fnlowl
dashboard.

Each job is an agent skill: a folder with a `SKILL.md` your agent follows and a
`references/research.md` with the sources behind its settings.

Read the walkthrough:
[Night Shift: 14 free Claude skills for store marketing, with a setup tutorial](https://fnlowl.com/articles/night-shift-claude-skills-store-marketing/).

| # | Job | What your agent does | Uses |
|---|---|---|---|
| 1 | [product-finder-quiz](skills/product-finder-quiz/) | Builds a quiz that recommends a product and collects the email | quiz |
| 2 | [deadline-bar](skills/deadline-bar/) | Puts a real deadline (order-by date, sale end) in a top bar, then swaps it when it passes | announcement-bar |
| 3 | [exit-offer-popup](skills/exit-offer-popup/) | Shows a modest offer to shoppers about to leave, with a timed version for phones | popup |
| 4 | [spin-to-win](skills/spin-to-win/) | Runs a short prize wheel where every slice wins something cheap to give | popup, wheel |
| 5 | [buying-guide-download](skills/buying-guide-download/) | Gives away a buying guide in exchange for an email | lead-magnet |
| 6 | [shopper-survey](skills/shopper-survey/) | Asks one question before the email, so later emails can match the answer | survey |
| 7 | [bundle-calculator](skills/bundle-calculator/) | Shows the real saving on a bundle | calculator |
| 8 | [welcome-emails](skills/welcome-emails/) | Drafts a welcome series that branches on the quiz result or survey answer | sequence |
| 9 | [deadline-reminder-email](skills/deadline-reminder-email/) | Drafts a last-call email before a deadline, and an option for after it | campaign |
| 10 | [unique-discount-codes](skills/unique-discount-codes/) | Switches shared codes to one-use codes per lead | Shopify codes |
| 11 | [offer-ab-test](skills/offer-ab-test/) | Tests two offers against each other, sized for a small store | experiment |
| 12 | [audience-popup](skills/audience-popup/) | Shows a different message to a second audience on the pages they browse | popup, targeting |
| 13 | [funnel-check](skills/funnel-check/) | Finds where each widget loses people, against benchmarks | analytics |
| 14 | [results-and-follow-up](skills/results-and-follow-up/) | Writes the results report and drafts the follow-up for new leads | analytics, sequence |

## Connect your agent to fnlowl

Every job drives the fnlowl MCP server at `https://api.fnlowl.com/v1/mcp`
(streamable HTTP).

- **Claude.ai and ChatGPT:** add that URL as a custom connector. Leave client id
  and secret blank, sign in, and approve the scopes and website on fnlowl's
  consent screen. Revoke it any time under **Settings > API > Connected apps**.
- **Claude Code, Cursor and other agents:** create a key in **Settings > API**
  (it starts `fnlk_` and is shown once) and send it as
  `Authorization: Bearer fnlk_...`.

## Before every shift

1. **`tools/list`.** Work from the tools the server returns. If a job names a
   tool that is not in the list, the job is out of date; say so.
2. **`list_projects`.** Pick the store's website, say its name back to the
   person, and pass its id as `project` on every call. With no project, tools
   read across the whole account.
3. **`read_analytics`.** Zero views everywhere means the fnlowl snippet is not
   installed on the site yet. Fix that before building anything.

## Rules every job follows

- **Everything starts as a draft.** `create_widget`, `draft_campaign` and
  `draft_sequence` change nothing a visitor or customer sees.
- **Going live needs a person.** Show the person what visitors will see and get
  a clear yes. Then `request_widget_publish` or `activate_sequence` creates a
  request, and it takes effect only when they approve it in the dashboard.
- **The agent never sends email.** Campaigns are sent from the dashboard, and
  every send needs a verified sending domain (**Settings > Sending**).
  `read_sending_status` shows whether the account is ready.
- **Read a widget before changing it.** Sending any one list (`questions`,
  `quizQuestions`, `quizTiers`, `calcInputs`, `wheelSegments`, `audienceRules`,
  `triggers`, `questionRoutes`) to `update_widget` replaces all of them. Read the
  widget and send the complete set.
- **Editing a live widget takes effect at once.** It needs a key or connector
  with the `publish` scope, and it is refused while the widget is in a running
  A/B test.
- **Use the store's real facts.** Products, prices, dates and offers come from
  the person or the site, never invented.
- **Dates are epoch milliseconds.** `startAt` and `endAt` take UTC milliseconds;
  convert from the store's own time zone.

## What the agent cannot do

Send email, publish a widget or start a sequence without approval, or
unsubscribe anyone.

## Install

**Any agent (Claude Code, Codex, Cursor and others):**

```bash
npx skills add fnlowl/night-shift              # pick jobs from a list
npx skills add fnlowl/night-shift --skill funnel-check
```

**Claude Code plugin:**

```
/plugin marketplace add fnlowl/night-shift
/plugin install night-shift@fnlowl
```

**By hand:** copy a folder from `skills/` into your agent's skills folder (for
Claude Code, `~/.claude/skills/`), or paste its `SKILL.md` into a Claude or
ChatGPT skill.

## About the research

Each job's `research.md` comes from 10 broad and 10 deep web searches, with a
source for every figure.

## Repository layout

```
skills/<job>/SKILL.md                 what the agent follows
skills/<job>/references/research.md   sources behind the settings
.claude-plugin/                       Claude Code plugin and marketplace
scripts/check-skills.mjs              spec and link check, run in CI
```

The skills are plain markdown: no scripts run on your machine. Run
`node scripts/check-skills.mjs` before opening a pull request.

## License

MIT
