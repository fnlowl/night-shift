# offer-ab-test: research
Researched on 2026-12-30.

## What works (lead with the answer)
- Most tests do not find a winner: about 1 in 9 concluded onsite tests (11.6%) declared a winner, 9.6% were significant. When one wins, median gain is +58% vs the other version, and 55% of winners gain +50% or more. Small stores should test big swings, not word tweaks. https://wisepops.com/reports/ab-testing-report
- Test the offer, not the wording. A clear offer is the most common ingredient in winning variants (~28%), then image (~21%), then behaviour-based timing (~17%). A fixed discount repeatedly beat spin-the-wheel. https://wisepops.com/reports/ab-testing-report
- Offer vs no offer is the biggest lever: signup popups with a discount code convert 1.46% vs 0.75% without (median, 28,674 campaigns). https://popupsmart.com/blog/popup-conversion-benchmark-report
- Bigger is not always better: one store saw 10% off convert ~4% and 20% off fall to ~2.5% (forum report, single store). https://community.shopify.com/t/raising-our-discount-from-10-to-20-actually-dropped-our-signup-rate/689606
- Free gift vs % off, similar cost: +7.1% revenue per visitor ($2.40 vs $2.57), conversion 2.70% vs 2.84%. https://100xretention.com/ab-tests/free-gift-vs-discount
- Judge on revenue per view, not signup rate. A bigger discount often wins on conversion and loses on money; one shared test had equal orders but 25.8% more revenue per view for B. https://community.shopify.com/t/why-do-a-b-tests-on-upsells-always-seem-to-favor-the-bigger-discount/731066/13
- Seasonal gifting shoppers lean less on discounts: average seasonal gifting discounts fell from 12% (2025) to just over 10% (2026) (Klaviyo). https://klaviyo.com/newsroom/valentines-day-data

## Timing
- Half of tests conclude within two weeks, a third within a week; 1 in 6 runs 60+ days. https://wisepops.com/reports/ab-testing-report
- Seasonal windows are short: momentum builds nearly 3 weeks before a gifting holiday (Klaviyo). https://klaviyo.com/newsroom/valentines-day-data
- The day after a gifting holiday and the day itself were the 2nd and 3rd biggest order days in the 2025 lead-up (Ometria). https://ometria.com/blog/valentines-day-marketing-ideas
- Wisepops: under 5,000 visitors/month, test dramatic changes over longer periods; minimum 7 days. https://support.wisepops.com/en/articles/12106175-a-b-testing-best-practices-guide-for-onsite-marketing
- Avoid running tests across major seasonal events unless you want to optimise for holiday traffic itself. https://medium.com/@atticusli/how-long-should-you-run-an-a-b-test-the-complete-duration-guide-40a624681cbf

## Copy and setup that performed
- Start with a straight A vs B (83% of experiments). More arms split thin traffic further. https://wisepops.com/reports/ab-testing-report
- Patterns in winners: image over text, two-step teaser beats one-step ask, centered/full-screen beats corner slide-in (strongest on mobile), behaviour trigger beats timer. https://wisepops.com/reports/ab-testing-report
- Popups shown after a 6 to 10 second delay converted 2.4% vs 1.9% shown immediately (Omnisend). https://omnisend.com/blog/popup-timing
- To prove the popup is worth running at all, hold back a control group: median lift vs no campaign is +20% (21 tests, directional). https://wisepops.com/reports/ab-testing-report
- Use a tool's "chance to win" figure to read results (OptiMonk shows e.g. "87% to win"). https://support.optimonk.com/en/articles/what-is-a-b-testing

## Mistakes to avoid
- Peeking: decide sample size first, do not trust "chance of beating original" until the test ends. https://evanmiller.org/how-not-to-run-an-ab-test.html
- Daily peeking can push false positives to 26%. https://www.switas.com/articles/stop-ab-test-early-four-planned-looks
- Testing purchases on a small store: at 2% conversion, detecting a 10% lift needs ~80,683 visitors per version (liftrail) or ~161,000 total (lanternsol). Wisepops puts it at ~50,000 visitors per variant for ~10% uplift. https://liftrail.com/guides/ab-test-sample-size https://lanternsol.com/blog/ecommerce-ab-testing-low-traffic https://support.wisepops.com/en/articles/11005476-understanding-the-results-of-your-a-b-test-experiment
- Running 10% and 20% one after another instead of at the same time: the first offer can skim signups. https://community.shopify.com/t/raising-our-discount-from-10-to-20-actually-dropped-our-signup-rate/689606

## Not confirmed
- Benchmarks disagree by method: Omnisend 2.1% average (1.24B displays), Wisepops 4.82% average, Popupsmart 1.46% median. Use them as ranges, not targets. https://omnisend.com/blog/email-popup-statistics https://emailscales.com/guides/popup-conversion-rate-benchmarks
- Claspo: top gamified forms 41% vs 28.7% non-gamified. Check this: 10x above peer averages, likely "top forms" only. https://claspo.io/blog/popup-statistics
- Claspo: seasonal gifting popups 6.20% CTR vs 5.85% non-seasonal (vendor data). https://claspo.io/blog/valentines-day-gamified-popups-benchmarks
- Reddit "1.8M sessions" claim (benefit headlines beat urgency in 70% of tests) is a forum post, no method shown.
- Estimate, not sourced: at a ~3% signup rate, spotting a +50% relative lift needs roughly 2,000 views per variant (standard 80% power, 5% significance rule of thumb). Verify with a calculator such as https://www.evanmiller.org/ab-testing/
