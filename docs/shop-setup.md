# Shop setup: from preview to real sales

The site already has a working cart. Right now it runs in **preview** mode:
people can add prints to the cart, but checkout says “opening soon” and nothing
is charged. These steps connect it to Shopify so orders are paid, printed and
shipped without you touching a tube.

Everything with money, tax or legal weight is yours to do. Budget about 2–3
hours, plus a few days for a sample print to arrive.

**How it fits together**

```
Your site (GitHub Pages)  →  Shopify checkout (payment, tax, shipping)
                                    ↓
                         Print partner app (Prodigi or Printful)
                                    ↓
                     prints, packs and ships to the customer
```

---

## 1. Decide three things first (10 min)

- **Price.** The site says $38 per 11 × 17 print. Change it in each file in
  `_prints/` and in Shopify, and keep them the same.
- **Policies.** The FAQ at `/shop/info/` promises: printed in 2–5 business days,
  replacement or refund for damage reported within 30 days, no returns for
  change of mind, international shipping. Edit `shop/info/index.html` if any of
  that isn’t what you want.
- **Print partner.** Prodigi (fine-art giclée papers, ships from US and UK
  labs) or Printful (bigger, simpler app, enhanced matte posters). Before you
  choose, open each one’s poster catalogue and check that **11 × 17 in** is
  offered on the paper you want, and note the base price and US shipping.
  If 11 × 17 isn’t offered, tell me and I’ll make 12 × 18 print files.

## 2. Create the Shopify store (20 min)

1. Sign up at shopify.com with your own email. Use the free trial.
2. Choose the **Basic** plan when the trial ends (about $29/mo billed yearly,
   or $39 month to month). Checkout won’t take real payments until you pick a
   plan.
3. Store name: something like “Dylan Riegert Studio”. Your store address will
   be `something.myshopify.com`. Write it down.

## 3. Get paid: Shopify Payments (15 min)

Settings → **Payments** → activate **Shopify Payments**.

- Business type: **Individual / sole proprietor** is fine to start.
- You’ll need your legal name, address, date of birth, the last 4 (or all) of
  your SSN, and a bank account for payouts.
- Turn on **Shop Pay** and **Apple Pay / Google Pay** (one switch each).
- Card fees on Basic are about 2.9% + 30¢ per online order.

## 4. Taxes (30 min, do this before the first sale)

- **Georgia sales tax.** Posters are taxable goods. Register for a sales tax
  number with the Georgia Department of Revenue through the **Georgia Tax
  Center** (gtc.dor.ga.gov). It’s free.
- In Shopify: Settings → **Taxes and duties** → United States → **Collect
  sales tax** in Georgia, and enter your Georgia registration number. Shopify
  works out the state and Athens-Clarke rates at checkout.
- You only need to collect in other states once you pass that state’s sales
  threshold (usually $100,000 a year). Shopify shows a warning if you get close.
- **Income tax.** Profit from the shop is self-employment income. Keep the
  Shopify and print-partner invoices; Shopify will send a 1099-K if you pass
  the IRS threshold. A short chat with a tax preparer before April is worth it.
- File your Georgia sales tax returns on the schedule GTC gives you (often
  annual for small sellers), even if a period had no taxable sales.

## 5. Connect the print partner (30 min)

1. Shopify admin → **Apps** → install the **Prodigi** or **Printful** app and
   create your account there. Add a card for production costs (you pay them
   per order, after the customer has paid you).
2. Create one product per city: the 11 × 17 poster, using the matching file in
   `facades/print-files/` (300 dpi, 3300 × 5100 px, sRGB).
3. Product title: `FAÇADES No. 01 — Charleston` (and so on). Price: $38.
   Use the product images from `assets/img/shop/` on the site.
4. **Shipping rates.** Settings → Shipping and delivery. The simplest honest
   setup: a flat US rate that covers the partner’s shipping cost (about $6–8
   for a tube, check their table), and free US shipping over $75. Add an
   international rate if you keep that FAQ promise.
5. **Order a sample of one poster for yourself** before launching. Check
   colour and paper, and photograph it on a wall: real photos sell better than
   mockups.

**Rough margin per print (check against your partner’s real prices):** $38
sale − about $12–18 print cost − about $1.40 card fee ≈ **$19–25 to you**.
Shipping is paid by the customer.

## 6. Policies (10 min)

Settings → **Policies**. Use Shopify’s templates for refund, privacy, terms and
shipping, then edit the refund and shipping ones to match the FAQ on the site.
They appear at the bottom of checkout.

## 7. Connect Shopify to the site (15 min)

1. Shopify admin → **Sales channels** → add the **Headless** channel → create a
   storefront → copy the **Public access token**. (It’s designed to be public.
   Never paste the *private* token or an admin API key into the site.)
2. Get each poster’s **variant ID**: Products → open the poster → click its
   variant → the number at the end of the address bar (for example
   `.../variants/44123456789012` → `44123456789012`).
3. In the repo, paste each ID into its file in `_prints/`:
   `shopify_variant_id: "44123456789012"`.
4. In `_config.yml` set:
   ```yaml
   shop:
     status: live
     shopify_domain: "your-store.myshopify.com"
     storefront_token: "the public token"
   ```
5. Push. GitHub Pages rebuilds in a minute or two.

## 8. Test, then launch

1. Shopify Settings → Payments → turn on **test mode**. On the live site, add a
   print to the cart, check out with Shopify’s test card (`4242 4242 4242 4242`,
   any future date, any CVC). Confirm the order shows up in Shopify and the
   print partner app (cancel it there so nothing prints).
2. Turn test mode **off**. Place one real order for yourself with a 100%-off
   discount code if you like, to see the whole path end to end.
3. Tell people. Ideas that work for poster shops:
   - Post the wall mockup and the live street sketch on Instagram, tag each city.
   - Pinterest pins of each poster (city-poster searches are huge there).
   - Ask Athens coffee shops or galleries to hang a framed set.
   - Later: list the same products on Etsy through the same print partner.

## Optional: your own domain

Buy `dylanriegert.com` (about $12/yr). In the repo’s **Settings → Pages**, add
it as a custom domain and follow GitHub’s DNS steps. Then in `_config.yml` set
`url: https://dylanriegert.com` and `baseurl: ""`. A real domain looks far
better on a résumé and on a receipt.
