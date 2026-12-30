# exit-offer-popup: research
Researched on 2026-12-30.

## What works (lead with the answer)
- Expect a low single-digit signup rate. Exit-intent converts below other triggers: Omnisend about 1.8% (vs 2.1% scroll, 2.3% page-count, 1.24B displays): https://omnisend.com/blog/email-popup-statistics ; Popupsmart median 1.10% vs 0.78% without exit intent, a gap that could be chance (28,674 campaigns): https://popupsmart.com/blog/do-exit-intent-popups-work ; Wisepops 3.94% vs 5.37% scroll: https://wisepops.com/blog/popup-stats
- WooHoo cites a 7.4% exit-intent median, about 4x Omnisend and Popupsmart, from blended "directional" data: https://getwoohoo.com/blog/2026-popup-conversion-benchmark-report . Check this.
- Put it where leaving is expensive. Popupsmart: cart and checkout popups convert 4.57% of displays vs 1.07% on the home page and 0.23% on blogs: https://popupsmart.com/blog/do-exit-intent-popups-work
- An offer beats no offer, but bigger is not better. Discount popups: 2.4% vs 1.7% (Omnisend), 7.45% vs 4.60% (Wisepops). Popupsmart by size: 5% off 1.31%, 10% 1.25%, 15% 1.21%, 20% 0.91%, 25-30% 1.33% (small samples above 15%): https://popupsmart.com/blog/popup-conversion-benchmark-report . In one A/B test, 15% off got fewer signups than 10% (21.6% vs 29.0%, ~5,700 views each): https://optimonk.com/sassy-scents-case-study
- Offer shape matters more than size. A first-order "three free gifts over $60" beat 15% off by +26% email capture and +25% AOV: https://convertibles.dev/blogs/case-studies/free-gifts-vs-discounts-popup-offers-case-study . "$30 off $150" beat 15% off by +43% capture: https://convertibles.dev/blogs/case-studies/dollar-off-vs-percentage-popup-offers-case-study
- Gifting holidays are not deep-discount moments. Average seasonal gifting discounts fell from 12% to about 10% (Klaviyo, 2026): https://klaviyo.com/newsroom/valentines-day-data

## Timing
- Shoppers browse early and buy late: seasonal gift product views up ~30% year over year, purchases bunch toward the holiday, with "a slight uptick" in discounts only in the final days: https://klaviyo.com/blog/valentines-day-shopping-messaging-trends
- Frequency: first and second views in a week convert about the same (1.33%, 1.22%); by the sixth view it is 0.41%. Cap at two a week and stop after signup: https://popupsmart.com/blog/do-exit-intent-popups-work
- New visitors convert better: 8.30% vs 5.09% returning (Wisepops): https://wisepops.com/blog/popup-stats

## Copy and setup that performed
- A discount-for-email exit popup beat a "read this content" exit popup: +2.9% conversion, +4% AOV; an exit cart reminder showing the items reported +6% conversion (vendor before-after): https://liftarchive.com/cro/exit-intent
- Common copy patterns: "Wait! Here's 15% off before you go", "Before you go: free shipping on this order": https://popupsdiscount.com/blog/shopify-popup-examples/ . In a gifting season, tie it to the gift ("Still deciding? Here's $10 off their gift") rather than a generic "don't leave".
- Shopify Forms has exit intent on desktop only, and one discount code shown to everyone after signup: https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/settings/popup , https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/settings/all-forms
- Use unique codes so they don't spread to coupon extensions; Shopify supports bulk unique codes (up to 20M per store) and one-use-per-customer limits: https://help.shopify.com/en/manual/discounts/discount-codes/bulk-discount-codes , https://theemailium.com/insights/discount-code-leaks/

## Mistakes to avoid
- Back-button tricks on mobile. Google made "back button hijacking" an explicit spam violation, enforced from June 15, 2026: https://developers.google.com/search/blog/2026/04/back-button-hijacking . Mobile exit intent is only a guess (fast scroll up), so test a time or idle trigger there: https://liftarchive.com/cro/exit-intent
- Judging on signups. Measure revenue per visitor with a holdout; one exit popup raised its own metric 52% with no effect on completions: https://liftarchive.com/cro/exit-intent
- Showing it to people who already bought or signed up, or stacking it on another popup in the same session: https://callix.io/blog/exit-intent-popups-when-they-help-and-when-they-annoy
- Countdown timers on evergreen offers: Omnisend saw 1.9% with a timer vs 2.1% without; Wisepops saw the opposite (12.84% vs 4.73%). Sources disagree; use one only for a real deadline: https://omnisend.com/blog/email-popup-statistics , https://wisepops.com/blog/popup-stats

## Not confirmed
- Shopper mood in the next gifting season. NRF (US gifting-holiday survey) forecast record $29.1B spend (https://nrf.com/media-center/press-releases/valentine-s-day-spending-expected-to-reach-new-records) while Omnisend found 23% of US consumers cut back on seasonal gifts (https://omnisend.com/latest-news/nearly-1-in-4-americans-are-cutting-back-on-valentines-gifts-this-year). Both are 2026 data.
- Callix's "half the same-session lift was pulled-forward purchases" is a worked example with illustrative numbers, not a real test: https://callix.io/blog/exit-intent-popups-when-they-help-and-when-they-annoy
- "10-15% of leaving visitors can be saved" (https://conversionsciences.com/7-best-practices-using-exit-intent-popovers/): no data shown.
