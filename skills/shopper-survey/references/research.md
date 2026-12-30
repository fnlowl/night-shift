# shopper-survey: research
Researched on 2026-12-30.

## What works (lead with the answer)
- Ask "who are you shopping for?" first, email second. Multi-step popups beat single-step: 2.3% vs 2.0% over 1.24B displays (Omnisend, 2025) https://www.omnisend.com/blog/email-popup-statistics. Wisepops reports 5.17% vs 4.62% https://wisepops.com/blog/what-is-a-popup and, in another post, 5.64% vs 3.07% https://wisepops.com/blog/micro-commitment-popups (same vendor, two numbers; plan on the smaller lift).
- Build the answer options from real recipient groups. NRF (US gifting-holiday survey, 2026), share of celebrants buying for: significant other 83% ($14.5B), other family 58% ($4.5B), pets 35% (record, $2.1B), friends 33% ($2.4B), classmates/teachers 27% ($2.2B), co-workers 21% ($1.7B) https://nrf.com/media-center/press-releases/valentine-s-day-spending-expected-to-reach-new-records
- NRF (same survey): people are now more likely to buy a seasonal gift for a pet than for a friend or co-worker https://nrf.com/blog/pets-get-all-the-love-this-valentines-day
- Add a "Myself" option. Lightspeed (US gifting-holiday survey): 27% have bought themselves a gift for the holiday, 55% of Gen Z https://www.lightspeedhq.com/news/this-valentines-day-gen-z-spreads-the-love-to-focus-on-friends-self-care-and-even-pets-while-parents-turn-it-into-a-family-occasion/ . Savings.com (seasonal spending study): 14% plan to treat themselves https://savings.com/insights/valentines-day-spending-study (sources disagree).
- Segment, don't just discount. Average seasonal gifting offers fell from 12% to about 10% (Klaviyo, 2026 vs 2025); its CMO says knowing which moment the shopper is buying for (partner, friends, treat-yourself) reduces the need for discounts https://www.klaviyo.com/newsroom/valentines-day-data
- Klaviyo's own seasonal marketing guide recommends a form asking whether visitors are shopping the men's or women's collection, then segmenting on the answer https://help.klaviyo.com/hc/en-us/articles/360038177612-Valentine-s-Day-Marketing-Guide
- An incentive still helps: popups with a discount 2.4% vs 1.7% without (Omnisend, link above).

Benchmarks to judge the survey popup:
- Omnisend average 2.1%; under 1.5% is weak, 3-5% good (link above).
- Klaviyo: successful forms see 2.75%-3% submit rate https://academy.klaviyo.com/en-us/courses/build-and-customize-your-sign-up-forms/lessons/monitor-your-sign-up-form-performance
- Wisepops average 4.82% (2026) https://wisepops.com/blog/popup-stats
- Popupsmart median 0.83% of displays, top 10% at 3.87% https://popupsmart.com/blog/popup-conversion-benchmark-report . Check this: about 3x below the peer median; counts only email/phone leads on popups with 1,000+ displays.

## Timing
- Klaviyo: gifting-holiday shopping starts about 6 weeks before the day and picks up about 3 weeks before. Product views were up 30% YoY: people browse early and buy later https://www.klaviyo.com/newsroom/valentines-day-data . So the survey should be live about 3 weeks before to tag leads before the buying window.
- Ometria: launch gifting-holiday campaigns 10-14 days before the day https://ometria.com/blog/valentines-day-marketing-ideas . Attentive: two weeks to 10 days before https://attentive.com/blog/sending-mobile-messages-shoppers-will-love-valentines-day
- Popup delay: 6-10 seconds converts best (2.4%) vs instant 0-1 seconds (1.9%) (Omnisend, link above).

## Copy and setup that performed
- Start with a multiple-choice question: SurveyMonkey found completion more than 5 points higher than surveys opening with an open-ended question https://www.surveymonkey.com/curiosity/want-higher-completion-rates-get-your-first-question-right/ . More words in the first question predict lower completion https://surveymonkey.com/learn/survey-best-practices/tips-increasing-survey-completion-rates
- Keep it to 1-3 fields: 2.1-2.2% vs 1.5% at 4 fields and 1.4% at 5+ (Omnisend).
- Show it on mobile: desktop-only popups 1.4% vs 2.2% mobile or both (Omnisend).
- Target pages (gift collections, product pages): URL-targeted 2.4% vs 2.0% untargeted (Omnisend).
- Save the answer on the profile so emails can branch. Shopify Forms can store a custom field as a customer metafield https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/settings/all-forms and create a customer segment per form https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/manage
- Live examples: "Question 1 of 3: Who are you shopping for?" https://the-clearly-collective.myshopify.com ; For Her / For Him / For Couples / Business https://giftpicky.com/gift-finder

## Mistakes to avoid
- Countdown timers on an always-on popup lowered conversion (1.9% vs 2.1%); save them for a real deadline like the shipping cutoff (Omnisend).
- Exit-intent as the main trigger for list growth: 1.8% vs 2.3% for a page-count trigger (Omnisend).
- A vague first question or too many options turns the extra step into friction https://claspo.io/blog/popup-conversion-rate-benchmarks
- Assuming everyone buys at the last minute: Klaviyo says the panic-buying stereotype does not hold (link above).

## Not confirmed
- RevenueHunt says quiz-enriched profiles lift campaign revenue per recipient from $0.06 to $0.22 (+267%) after 90 days; shown as a "typical pattern" by the vendor, no method https://revenuehunt.com/klaviyo-zero-party-data . Check this.
- Venture Harbour's multi-step form converted 53% of visitors; a 2016 B2B form on the vendor's own site, not a store popup https://ventureharbour.com/multi-step-lead-forms . Check this.
- Wisepops says ecommerce popups average 8.11% https://wisepops.com/blog/popup-best-practice . Check this: about 3x the peer median.
- "Segmented campaigns earn up to 760% more revenue (DMA)" is widely repeated; primary source not found in this run.
- Doba's "15% YoY growth in self-love and friend-gifting spending": no primary source found.
