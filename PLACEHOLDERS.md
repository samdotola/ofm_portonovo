# Details still needed for OFM Porto-Novo

Church facts live in **`src/data/site.ts`** (search for `TODO(parish)`). Texts in both languages live in **`src/i18n/content.ts`**.

## Already filled in (from the church's flyers and photos)
- Pastor: **Pastor Dr Elliot Esangbedo**, with his wife Pastor Mrs Happiness Elliot Esangbedo, plus his photo
- Branch name **Victory Arena**; address **Green House (Maison Verte), opposite Agata Market, Porto-Novo**
- Services: Sun 8h30–12h00 (1st Sunday 8h00 live with the Apostle), Mon 19h00 Prayer Band, Tue 18h30 Bible Study, Fri 18h30 Solution Service, Mon–Fri 5h00 Wonders Without Numbers
- Phones: 01 98 67 90 39 · 01 66 62 65 22 · 01 56 00 79 85
- Giving: MTN MoMo, Moov Money, UBA and OPay (account name Esangbedo Elliot)
- 23 church photos, plus the new Gallery page

## Still needed
| # | Detail | Where it goes |
|---|--------|---------------|
| 1 | **Exact Google Maps pin** (press and hold on the church in Google Maps, copy the two numbers) | `site.address.geo` |
| 2 | **Which number is on WhatsApp**, and an **email** if the church has one | `site.contact` |
| 3 | **Domain name** | `site.url` |
| 4 | Is the UBA account in Benin or in Nigeria? Is OPay for Nigerian donors? (so the Give page can say so) | `site.giving.accounts` |
| 5 | The year OFM Porto-Novo started, and who planted it | `about.story` in `content.ts` |
| 6 | A good photo of the pastor with his wife (for the About page) | `/public/images/` |
| 7 | Departments (men, women, youth, children, choir, ushers, media) and their leaders | can become a "Ministères" section |
| 8 | Instagram / TikTok links, if any | `site.socials` |
| 9 | A short personal bio of the pastor (where he trained, how long in Porto-Novo), if you want more than the general one | `about.pastorBio` in `content.ts` |

## After launch (important for Google)
1. **Google Business Profile**: create "Omega Fire Ministries Porto-Novo" at business.google.com, category *Church* (Église), same address and phone as the site. This is what puts the church on Google Maps and in "église près de moi" searches.
2. **Google Search Console**: add the domain, paste the verification code in `src/app/[lang]/layout.tsx` (`verification`), submit `https://<domain>/sitemap.xml`, then request indexing for `/fr` and `/en`.
3. **Bing Webmaster Tools** (also feeds Yahoo and DuckDuckGo): import from Search Console.
4. Put the website link on the Facebook page and the YouTube channel.
5. Ask members to leave Google reviews.
