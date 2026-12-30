# deadline-bar: research
Researched on 2026-12-30.

## What works (lead with the answer)
- A real shipping deadline is the one kind of urgency with clean test wins. Of 22 measured countdown timer tests, 19 won and 3 lost; the best ones counted down to something real like a shipping cutoff: https://liftarchive.com/elements/countdown-timers
- Benchmade's sitewide countdown to its Christmas 2-day shipping cutoff: +32.4% revenue per session (vendor case study, no sample size): https://liftarchive.com/test/benchmade-holiday-shipping-cutoff-countdown . This is 3x to 5x the peer tests below. Check this.
- Peer tests are smaller: "Order in 3h 20m for same-day dispatch" on product page and cart lifted conversion +6.1% and revenue per visitor +7.1% (17,600 visitors, 16 days, not significant alone): https://100xretention.com/ab-tests/shipping-cutoff-timer . A "Ships by Wed, Apr 8" bar near add-to-cart: +10.95% revenue per visitor, wide ranges: https://liftarchive.com/test/added-shipping-deadline-bar-pdp-ships-date-localized
- Show a date, not a speed. Baymard's testing saw shoppers stall trying to work out arrival from "3-5 business days"; 48% of sites still show speed instead of a date: https://baymard.com/research/checkout-usability , https://baymard.com/blog/shipping-speed-vs-delivery-date
- Missing the date costs repeat business: 47% of shoppers are unlikely to keep shopping with a retailer that delivered late, and 54% would pay more to guarantee on-time arrival (2,470 surveyed): https://project44.com/press-releases/project44-survey-54-of-shoppers-would-pay-more-to-guarantee-on-time-holiday-delivery
- Klaviyo advises competing on delivery confidence, not discounts, for gifting holidays: https://klaviyo.com/blog/valentines-day-shopping-messaging-trends

## Timing
- When the holiday falls on a weekend or next to a public holiday, aim for arrival the working day before. USPS has no regular delivery on federal holidays: https://about.usps.com/newsroom/events/ . Example: a Sunday holiday followed by a Monday federal holiday means the real target is Saturday; a miss means Tuesday by regular mail: https://parcelforecast.com/valentines-day-shipping
- USPS Sunday delivery exists only on Priority Mail Express, in many major markets, for an extra fee: https://usps.com/ship/priority-mail-express.htm . UPS says Saturday delivery covers up to 85% of the population in high-density ZIPs: https://ups.com/us/en/services/shipping/saturday-ground.page?loc=en_US
- No carrier publishes an official cutoff for smaller gifting holidays; build your own from transit time plus handling: https://storevetted.com/guides/valentines-day-2027-shipping-ecommerce . A 2026 guide set the last safe USPS Ground Advantage ship date 7 days before the holiday (2-5 business day service plus buffer): https://atoship.com/blog/valentines-day-shipping-guide
- Bar timing: a slim "Order by [date]" bar from about a week before your cutoff: https://popupwizard.com/blog/valentines-day-popup-examples . Klaviyo saw gifting-holiday messaging ramp about 3 weeks out, with texts spiking on the day itself for shipping cutoffs and digital gifts: https://klaviyo.com/blog/valentines-day-shopping-messaging-trends

## Copy and setup that performed
- Patterns seen in real sends: "Order by [date] for [holiday] delivery" (https://milled.com/swarovski-au/last-call-for-valentines-day-delivery-r-aTe6uqgIc3az6r), "[ONE DAY LEFT] Order By TOMORROW For [holiday] Delivery" (https://spotmar.com/venusetfleur-com/one-day-left-order-by-tomorrow-for-valentines-day-delivery-/698ca7dca504d0a48267253e).
- Make the bar clickable and link it to a gift collection: +4.32% revenue per visitor in one test: https://liftarchive.com/elements/countdown-timers
- After the cutoff, switch the message to the next real option (express, gift card, pickup) instead of restarting a timer; set it for your warehouse time zone, weekends and holidays: https://100xretention.com/ab-tests/shipping-cutoff-timer
- Shopify themes allow one announcement bar with up to 12 rotating announcements; the help page lists no start/end scheduling, so dated swaps need an app or a manual edit: https://help.shopify.com/en/manual/online-store/themes/customizing-themes/common-customizations/add-announcement-banner

## Mistakes to avoid
- Fake or resetting timers. The FTC lists "baseless countdown timers" as a dark pattern: https://ftc.gov/system/files/ftc_gov/pdf/P214800+Dark+Patterns+Report+9.14.2022+-+FINAL.pdf . An EU sweep found fake timers on 42 of 399 shops: https://ec.europa.eu/commission/presscorner/detail/en/ip_23_418
- Promising a date you can't hit. The FTC rule says you need a reasonable basis to ship within the time you state, and must get consent to a delay or refund if you can't: https://ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule
- Putting timers in checkout. Results there are mixed: a 15-minute checkout timer cut conversion 8.7% (https://repeatgrowth.com/test-archive/checkout-1488), removing one lifted revenue per visitor 26%, and a timer for a European market lost 35.6% (https://liftarchive.com/elements/countdown-timers). Keep the cutoff in the top bar and on product pages.

## Not confirmed
- Royal Mail publishes no posting dates for smaller gifting holidays; a UK guide suggests posting 3-4 days before (https://easyship.com/blog/holiday-shipping-deadlines-royal-mail-uk). Unofficial.
- Exact last-ship dates per carrier for smaller gifting holidays: none published as of today. The 7-days-before rule above is a 2026 third-party estimate, not an official date.
- "Increase conversion by up to 8.6%" from a timer app's own page (https://essential-apps.com/countdown-timer/announcement-timer): marketing claim, no method.
