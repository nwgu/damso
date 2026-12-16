# What Haneulbada: Knights War Will Not Sell

<!--
English version of promises_ko.md. The Korean version governs. Draft 2026-12-10; blanks filled from the user's decisions on 2026-12-16.
Lines starting with "In the current tables" are internal checks and are removed from the published page.
-->

---

Here is what Haneulbada: Knights War will not sell and will not do.
If we ever need to change or remove one of these promises, we will announce it in the game and on our website at least 30 days before it takes effect. If the change works against you and you ask before that date, we will refund the unused portion of paid products you bought within 90 days before the notice.

## 1. No scrolls in random draws

Enhancement Scrolls and Protection Scrolls are sold only at fixed prices. They never come out of a random draw or as a bonus inside one.

- In the current tables: `shared/data/gacha.json` `never_contains` = scroll, protect. Shop prices: Enhancement Scroll 30 Diamonds, Protection Scroll 2,000 Diamonds (7 per week). `legal/make_probability.py` stops if this promise is missing from the data.

## 2. No boxes inside boxes

Opening a random draw gives you gear or a transformation card directly. No draw gives you another random box or draw ticket.

- In the current tables: draw results are grades only (`gacha.json`). Bundles contain a fixed number of draws, not boxes, listed in section 3 of the odds page.

## 3. No paid boosts to the odds

We do not sell anything that raises the success rate of enhancement, draws, fusion, or crafting. Rates that rise after failure and pity apply to everyone equally and are published on the odds page.

- In the current tables: a Protection Scroll only keeps your level when you fail; it does not change the odds (`enhance.json` `protect.on_fail` = stay).

## 4. No free currency for streamers

We do not give streamers or promoters Diamonds, items, or accounts. If we do sign a promotion deal, we will not give anything used in in-game competition, and the deal must be marked as an ad or sponsorship on the stream's screen or in its description.

## 5. No rollbacks on demand

Updates go out as announced. The only thing we roll back is a gain made through a bug, and when we do, we announce what was rolled back and why.

## 6. Odds you can see

- The odds for every step of enhancement, draws, fusion, and crafting are shown on the purchase or use screen and on the odds page.
- We show how many draws are left until pity and the most Diamonds it can take to get there.
- Every week, we count last week's actual enhancement success rates and draw results (transformation draws and gear chests) across the server from our records and post them on the in-game odds screen, starting with the results of the first week after launch.
- You can see your own enhancement, draw, and trade history in the game.

## 7. Free players don't hit a wall

- Moving between hunting grounds is free.
  - In the current tables: `zones.json` `move_cost` = 0.
- Higher-grade transformations do not give more experience or more drops. Grades differ in combat power, skills, and looks.
  - In the current tables: `enhance.json` `transform_exp_bonus` and `transform_drop_bonus` are all 0; the gap is capped at `bonus_gap_max` = 500 (5 percentage points).
- Leaving the game running for a day moves your experience bar noticeably at any level.
  - In the current tables: `BALANCE.md` §2.3, at least 10% of the experience needed (checked automatically).

## 8. We stay out of in-game fights

Fights in the hunting grounds, competition for spots, bounties, boss claims, and sieges belong to the players. We actively look for and sanction unauthorized programs and macros, farming operations and multiple accounts, hacking and account theft, fraud, refund abuse, and spam advertising real-money trades. When reported, we also sanction abusive language and hate speech, sharing personal information, and bug exploits. Operator characters are clearly marked and do not take part in the Market, field combat, bosses, sieges, or rankings.

## 9. Monthly developer notes

In the first week of every month, we post what we plan to do that month, how many accounts were restricted last month, how much currency was recovered, and the actual odds we recorded, in an in-game notice and on our website.


## 10. We do not sell Silver

Silver, the currency used on the Market, comes only from hunting, field bosses, sieges, Order dungeons, the arena, quests, Market sale proceeds, and castle tax. It cannot be obtained through payments, Diamonds, passes, packages, coupons, or ads, and everything bought with money is bound, so it cannot be listed on the Market. Diamonds cannot be passed between players.

- In the current tables: the server refuses to start if Silver or tradable items appear in the payment, Diamond, pass, package, coupon, or ad reward tables (`server/SECURITY.md`, "no payment path" row). The monthly pass, membership, double rewards from ads, and instant rewards apply only to experience and Salt.


## 11. Updates will not make what you saved or bought worthless

When we replace or remove a currency, an event currency, or an item, we will announce it in the game and on our website at least 14 days before the change. On the day of the change, what you hold is converted and sent to your mailbox, at a rate no lower than the value of what the old one could buy. After an event ends, its exchange stays open for 14 more days. Any event currency left after that is converted to silver and sent to your mailbox, at a rate no lower than the value of what it could buy in the exchange.

- In the current tables: no currency has been replaced yet. Any conversion will be paid by mail and recorded per account.

## 12. If a product we sold later becomes free, buyers get the difference back

If a paid product (a transformation, cosmetic, or convenience feature) is made free or cheaper within 90 days of going on sale, everyone who bought it before then receives the difference between what they paid and the new price in Diamonds, by mail.

- In the current tables: all prices come from one server product table (`shared/data/products.json`), so the date of a price change can be matched against earlier purchases in the server ledger.

---

- Effective date: the game's launch date
- Change history: any change to this page will be dated and listed below.
