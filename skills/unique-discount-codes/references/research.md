# unique-discount-codes: research
Researched on 2026-12-30.

## What works (lead with the answer)
- Give each lead a one-time code instead of one shared code like WELCOME10. Shared codes get posted on coupon sites and auto-tried by browser extensions; a single-use code stops working after its first use, so a leak cannot spread https://www.brandrocket.net/resources/shopify-discount-codes-coupon-leaks , https://clean.io/blog/what-is-coupon-leakage
- Most shoppers go looking for a code. Capital One Shopping: 64% search for coupons or codes before buying; 44% find them on coupon websites https://capitaloneshopping.com/research/coupon-statistics . CouponFollow (2026): 51% search almost always before buying online; 74% have left a cart to hunt for a code https://couponfollow.com/research/the-great-abandonment . Bizrate (2026): 78% seek codes all or most of the time https://bizrateinsights.com/ecommerce-optimization-drivers-2026 . Older Ipsos data disagrees: 73% did not regularly look https://www.ipsos.com/en-us/nearly-75-percent-online-shoppers-dont-regularly-look-online-coupons-or-deals-making-purchases
- Leaks are real, not theory: coupon extension Honey was reported to capture employee, friends-and-family and veteran codes at checkout, and lost about 7,000 merchant partners in 2026 https://ppc.land/honey-loses-7-000-merchants-as-judge-lets-creator-lawsuit-proceed
- Unique codes also tell you which lead bought. With a shared code you cannot count issued vs redeemed https://yotpo.com/blog/redemption-rate
- Keep the offer modest: average seasonal gifting discounts fell from 12% to just over 10% (Klaviyo, 2026 vs 2025) https://www.klaviyo.com/newsroom/valentines-day-data

Benchmarks to judge results (Uniqodo, 90 merchants, 1.79M redemptions, H1 2026):
- 22.7% of issued codes were tried at checkout; 15.29% of those turned into an order https://uniqodo.com/post/coupon-tracking-software ; 3.47% issued-to-redeemed overall https://clepher.com/promo-code-examples (citing Uniqodo).
- Retail and fashion: median 15 hours from issue to use; 53.6% of redemptions within 24 hours, 81.5% within 7 days https://uniqodo.com/post/discount-code-validity

## Timing
- Short expiry trades late buyers for urgency. Uniqodo: a 24-hour expiry would have kept only 54.6% of eventual redemptions; 59.4% came within 48 hours, and 26.7% of email/SMS redemptions came more than 7 days after issue https://uniqodo.com/post/coupon-code-statistics , https://uniqodo.com/post/how-to-distribute-unique-coupon-codes
- For a gifting holiday, end the code on a real date tied to shipping (for example the standard-shipping cutoff, often 4-6 days before the holiday) instead of a rolling timer. Carrier transit windows: https://parcelforecast.com/valentines-day-shipping
- Klaviyo can expire each code a set number of days or hours after it is sent, so a lead who joins late still gets the full window https://help.klaviyo.com/hc/en-us/articles/115006155388 , https://community.klaviyo.com/marketing-30/clickable-discount-codes-that-expire-7-days-post-receiving-19667

## Copy and setup that performed
- Shopify: create one discount, then generate many single-use codes under it (community reports up to 100,000 per set); store-wide cap of 20,000,000 unique codes https://help.shopify.com/en/manual/discounts/discount-methods/discount-codes , https://community.shopify.com/t/how-to-generate-enormous-amount-of-discount-codes/399616
- API: discountRedeemCodeBulkAdd adds up to 250 codes per call and runs asynchronously https://shopify.dev/docs/api/admin-graphql/2026-01/payloads/DiscountRedeemCodeBulkAddPayload
- "Limit to one per customer" tracks email or phone, so it does not stop one person using several emails https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y
- Klaviyo keeps a pool of Shopify codes and tops up when fewer than 400 remain https://help.klaviyo.com/hc/en-us/articles/115006155388
- Put the code on a button or link that applies it to the cart, so nobody has to copy it https://help.klaviyo.com/hc/en-us/articles/115005253088 ; Sudio's seasonal email did this with code LOVEBIRDS20 https://www.replo.app/examples/valentines-day-emails
- Check combination settings so the lead code does not stack with a sitewide sale unless you mean it https://help.shopify.com/en/manual/discounts/discount-combinations

## Mistakes to avoid
- Thinking unique codes stop farming. Each new email still gets a new code; one person or bot can sign up many times (Shopify community thread on 30 signups from one street) https://community.shopify.com/t/why-do-i-have-30-email-signups-from-the-same-street/739959 . Restrict to new customers or add a minimum spend.
- A unique code can still be handed to a friend; it is single-use, not locked to the person (Klaviyo) https://help.klaviyo.com/hc/en-us/articles/115006155388
- Codes that fail: when a code does not work, 45% of shoppers search for another, 15% buy anyway, 13% abandon https://couponfollow.com/research/holiday-promo-code-hunt
- Leaving codes with no end date or no use limit (Uniqodo) https://uniqodo.com/post/promo-code-abuse

## Not confirmed
- "Personalized coupons redeem at 15-30% vs 2-5% for generic": no study cited https://www.helloagain.com/en/blog/couponing-personalized-coupons . Check this.
- "Honey users get an average 17-18% discount": vendor claim https://brandlock.io/protecting-your-ecommerce-margins-this-black-friday-brandlock/
- "Email verification blocked 38% fake signups, cut first-order fraud 64%": vendor case study https://bulkemailchecker.com/blog/case-study-ecommerce-fake-signup-prevention/
- No study found that directly measures revenue for unique vs shared codes in the same store.
