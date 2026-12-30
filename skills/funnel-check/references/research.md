# funnel-check: research
Researched on 2026-12-30.

## What works (lead with the answer)
- Check each step against its own benchmark, with the right denominator:
  - Popup views to signups: Klaviyo says aim for 3% or higher for popups and flyouts. https://help.klaviyo.com/hc/en-us/articles/360015960712
  - Klaviyo's own strategist: standard popups run 3 to 8%, exit-intent and phone-only forms 10 to 13%, some brands hit 8 to 20%. https://klaviyo.com/blog/sign-up-form-best-practices
  - Quiz starts to completions: 65% average; quiz starts to leads: 40.1% (Interact). https://tryinteract.com/blog/quiz-conversion-rate-report
  - Quiz visitors to leads: 7.85% average, 11.28% for quiz landing pages, 10.45% for embeds (ConvertFlow, 1,063 campaigns). https://convertflow.com/benchmark-reports/lead-generation-quiz-funnel-benchmark-september-2026
- Quiz length is the usual leak: 3 to 7 questions complete at 65 to 85%, 8 to 15 at 45 to 65%, 16+ at 25 to 45% (Outgrow). https://outgrow.co/blog/quiz-engagement-benchmarks-completion-rates
- A phone field roughly halves form conversion: median 1.81% with phone vs 3.8% without (Leadpages, 5,700+ pages). https://leadpages.com/benchmarks/phone-number-field-conversion-rate
- Desktop-only popups lag: 1.4% vs 2.2% for mobile-only or all-device popups (Omnisend, 1.24B displays). https://omnisend.com/blog/email-popup-statistics
- Mobile beats desktop in every popup dataset found: Wisepops 4.98% vs 3.67%, Popupsmart 1.02% vs 0.57% (median). If mobile is lower on your store, the mobile layout is the leak. https://wisepops.com/blog/popup-stats https://popupsmart.com/blog/mobile-popup
- Multi-step popups average 5.17% vs 4.62% single-step (Wisepops). https://wisepops.com/blog/types-of-popups

## Timing
- Half of onsite A/B tests need two weeks to conclude, so a check about a week into a campaign is a fix-the-leak moment, not a test-reading moment. https://wisepops.com/reports/ab-testing-report
- Seasonal momentum builds nearly 3 weeks before a gifting holiday, so a leak found early has the most traffic left to save (Klaviyo). https://klaviyo.com/newsroom/valentines-day-data
- Popups shown after a 6 to 10 second delay converted 2.4% vs 1.9% shown immediately. https://omnisend.com/blog/popup-timing

## Copy and setup that performed
- Read the four numbers: impressions, closes, submits, and conversion (submits / impressions). Close rate shows whether the wrong visitors see it. https://heycustomer.byako.dev/blog/popup-analytics-metrics
- Close timing tells you why: closes in the first second or two mean the trigger fired too early; closes after typing mean a problem inside the form. https://getpopupforge.com/tools/popup-conversion-rate-calculator
- Per-question drop-off formula: (saw question N minus answered N) / saw N. https://genlead.ai/blog/quiz-analytics-funnel-guide
- Prize type matters past the signup: free shipping wins became an order 15.0% of the time vs 4.8% fixed amount, 4.4% percentage off, 3.7% free gift (PopupBoost, Shopify). https://popupboost.com/blog/shopify-popups-guide
- Behind the popup, carts still leak: average cart abandonment is 70.22% (50 studies); extra costs like shipping, tax and fees are the top reason at 40%. https://baymard.com/research/checkout-usability https://baymard.com/blog/reduce-cart-abandonment

## Mistakes to avoid
- Covering content on mobile right after a search visit: Google says such pages may not rank as highly; it recommends banners that use a small part of the screen. https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials https://developers.google.com/search/blog/2016/08/helping-users-easily-access-content-on.html
- Showing capture popups to existing subscribers, recent buyers or people in checkout; no frequency cap on returning visitors. https://aliapopups.com/blog/avoiding-popup-fatigue-bfcm-2026 https://superpopups.com/blog/what-is-popup-fatigue-and-how-to-avoid-it-on-your-website
- Judging on submits alone: Klaviyo says look beyond submit rate to the quality of new subscribers. https://help.klaviyo.com/hc/en-us/articles/360015960712
- Comparing a ConvertFlow per-visitor rate (7.85%) with an Interact per-starter rate (40.1%). They measure different steps.

## Not confirmed
- Code redemption benchmarks disagree: PopupBoost 4.3% (1 to 5% off) up to 10.1% (16 to 20% off) of wins; Yotpo says 2 to 10% for onsite popups; Rovela says 15 to 35% of codes issued. Rovela is 3x above peers: check this. https://popupboost.com/blog/welcome-discount-popup-how-much https://www.yotpo.com/blog/redemption-rate/ https://rovela.ai/blog/spin-to-win-popup-guide
- Sleeknote: mobile 5.60% vs desktop 2.86% (vendor blog, method not shown). https://sleeknote.com/blog/popup-statistics
- Outgrow also claims 5 to 7 question lead quizzes reach 85 to 95% completion, above its own 65 to 85% range. https://outgrow.co/blog/user-engagement-benchmarks
- No seasonal-specific funnel drop-off data was found in this run.
