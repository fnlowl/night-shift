# spin-to-win: research
Researched on 2026-12-30.

## What works (lead with the answer)
- Wheels usually beat a plain signup popup, but by far less than the famous stats. Vendor figures: Omnisend 3.5% vs 2.0% (https://omnisend.com/blog/email-popup-statistics), Sleeknote 8.67% vs 3.70% (https://sleeknote.com/blog/popup-statistics), Claspo 11.19% average and 6.77% median (https://claspo.io/blog/popup-conversion-rate-benchmarks), OptiMonk 13.23% vs 5.10% (https://optimonk.com/popup-statistics). Median of these is roughly 8% to 10%.
- The skeptic: Popupsmart (28,674 campaigns) found wheels get far more clicks (7.33% vs 1.87% of displays) but no measurable lift in email or phone leads: https://popupsmart.com/blog/popup-conversion-benchmark-report
- Wisepops reports 29.99% for spin-to-win in its 1B-display report (https://wisepops.com/blog/popup-stats), about 3x the peer median and 3x its own spin page figure of 10.15% (cited at https://gameball.co/blog/spin-to-win-popup-shopify). Check this.
- Prize type matters more than size. In PopupBoost data, a free-shipping win became an order 15.0% of the time vs 4.4% for percentage discounts; median wheel got 7.9% of viewers to spin: https://popupboost.com/blog/spin-wheel-odds , https://popupboost.com/blog/what-is-spin-to-win-popup
- Seasonal example: a yarn shop's 5-day gifting-holiday wheel (4 gift cards up to EUR 140, consolation discount for everyone else, follow-up email) had 2,077 players and EUR 13,500+ revenue: https://scratcher.io/customers/playing-to-win-during-rito-dks-season-of-love

## Timing
- Run it as a short seasonal campaign, not forever. Rito ran 5 days: https://scratcher.io/customers/playing-to-win-during-rito-dks-season-of-love
- Klaviyo: gifting-holiday messaging ramps about 6 weeks out and speeds up ~3 weeks out; buying lands late: https://klaviyo.com/blog/valentines-day-shopping-messaging-trends . Fit: launch about 3 weeks before the holiday, swap free shipping for a free express upgrade in the final days.
- Code expiry: Wisepops says 30-40% of winners redeem within 48 hours, recommends a 72-hour expiry, and says showing the code on screen (not email-only) triples same-session redemption: https://wisepops.com/use-cases/spin-to-win-popups
- Don't fire on page load: waiting popups lean better (0.83% vs 0.61%): https://popupsmart.com/blog/do-exit-intent-popups-work

## Copy and setup that performed
- Every slice should win. Klaviyo's own docs say give every selectable slice a prize, and that a prize slice set to 0% "may create legal liability": https://help.klaviyo.com/hc/en-us/articles/34614633330075
- Klaviyo wheels allow 2-6 slices, whole-number odds summing to 100%, and reuse an existing unique code for the same person, so repeat spins don't mint new codes: https://help.klaviyo.com/hc/en-us/articles/34614633330075
- Price the wheel before launch: multiply each prize's cost by its odds. An illustrative wheel headlined "25% off" cost $7.14 per winner on a $60 order, less than a flat 15% code ($9.00): https://gameball.co/blog/spin-to-win-popup-shopify
- Gift-friendly prizes that cost little: free gift wrap, handwritten note, free shipping, express upgrade: https://spinnioapp.com/spin-wheel-prize-ideas , https://chillipopup.com/games/spin-the-wheel/valentines-day
- Button copy example: headline "Love at first spin.", button "Find my sweet spot": https://popupboost.com/blog/popup-copy-examples

## Mistakes to avoid
- Running it like a lottery. A promotion with prize + chance + consideration can be an illegal lottery; keep "no purchase necessary" and visible rules: https://thesocialmedialawfirm.com/blog/sweepstakes-law/the-three-elements-of-an-illegal-lottery-prize-chance-and-consideration . New York and Florida require registration when total prizes exceed $5,000: https://thesocialmedialawfirm.com/blog/sweepstakes-law/do-you-need-a-sweepstakes-bond-state-rules-for-promotions-explained . Klaviyo calls spin-to-win a sweepstakes promotion: https://help.klaviyo.com/hc/en-us/articles/34614633330075
- Judging on spins or clicks. Track emails per display, codes redeemed and first orders: https://gameball.co/blog/spin-to-win-popup-shopify
- Attracting discount hunters and fake emails; use unique, expiring codes: https://cartstrings.com/academy/spin-to-win-vs-standard-popups
- Full-screen wheels on mobile arrival from search: Google says popups that cover main content can hurt: https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials
- A small academic study (102 people) found shoppers view games of chance negatively, except scratch cards: https://mdpi.com/2078-2489/17/9/848 . Wheels may suit playful brands better than premium ones.

## Not confirmed
- Third-party sites cite Claspo at 7.92% for wheels (170M impressions); Claspo's current page says 11.19% average. Use the primary.
- Savi says 77% of shoppers would play a game for a guaranteed reward, but other Savi pages say 87%; UK, grocery-focused: https://saviuk.co.uk/savi-shopper-report-webinar
- "Spinners are 2.4x more likely to redeem than email recipients" (https://getwoohoo.com/games/spin-to-win/): vendor claim, no method.
