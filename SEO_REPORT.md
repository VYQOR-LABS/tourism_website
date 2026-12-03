# Safariman Expeditions — SEO Implementation Report

**Website:** https://safariman.co.ke  
**Framework:** Next.js 16.3.8 App Router, React 19.2.8, TypeScript  
**Report date:** 2026-12-02

## 1. Executive summary

The Safariman Expeditions website has been strengthened for search engine crawling, AI discovery, structured understanding and organic conversion. The implementation preserves the existing design, routing architecture, content, email workflows and booking functionality.

The main improvements are dynamic and static sitemap coverage, crawler directives, consistent organization/entity schema, absolute JSON-LD images, improved dynamic metadata, noindex protection for utility routes, stronger commercial homepage and landing-page copy, image reliability improvements and optional privacy-conscious GA4 event measurement.

## 2. Files modified

### SEO routing

- `src/app/sitemap.ts` — generates sitemap data from application source data.
- `src/app/robots.ts` — generates crawler rules with the production sitemap reference.
- `public/sitemap.xml` — restored and improved static sitemap for deployment compatibility.
- `public/robots.txt` — restored and improved static robots file for deployment compatibility.

### Metadata and organization

- `src/app/layout.tsx` — organization and website JSON-LD, title defaults and analytics integration.
- `src/lib/seo.ts` — canonical, Open Graph and Twitter metadata helper.
- Tour, destination and blog dynamic route pages — unique metadata, absolute images and noindex handling for invalid slugs.
- `src/app/booking/page.tsx` — noindex utility-page protection.
- `src/app/tours/[slug]/booking/page.tsx` — noindex utility-page protection.
- `src/app/destinations/[slug]/booking/page.tsx` — noindex utility-page protection.

### Commercial content and navigation

- `src/app/page.tsx` — stronger Kenya tourism and East Africa services copy.
- `src/components/hero/hero.tsx` — clearer Kenya safari and East Africa tour positioning.
- `src/app/tours/page.tsx` — unique tour-package title, H1, description and destination navigation.
- `src/app/destinations/page.tsx` — unique destination title, H1, description and tour navigation.
- `src/components/header/site-header.tsx` — logo migrated to Next.js Image and navigation effect lint issue resolved.
- `src/components/footer.tsx` — logo migrated to Next.js Image.
- `src/app/about/page.tsx` — unused import removed.

### Analytics

- `src/components/analytics.tsx` — optional GA4 loading and click measurement.
- `src/lib/analytics.ts` — guarded analytics event helper.
- `src/components/booking/inquiry-form.tsx` — booking enquiry success event.
- `src/components/contact/contact-form.tsx` — contact enquiry success event.

## 3. Changes implemented

### Sitemap

- Added canonical homepage and all indexable static pages.
- Added every valid tour detail URL.
- Added every valid destination detail URL.
- Added every valid blog article URL.
- Excluded booking, private and utility routes.
- Excluded nonexistent dynamic slugs.
- Added absolute canonical URLs.
- Added image references for supported pages and articles.
- Added source-based article publication dates as `lastModified` values.
- Avoided assigning a current date to pages that have no source-data timestamp.
- Restored and improved `public/sitemap.xml` alongside the dynamic App Router sitemap.

Final sitemap validation found:

- 42 sitemap URLs.
- 42 unique URLs.
- 0 booking URLs.
- 29 image references.
- All URLs are absolute and use `https://safariman.co.ke`.

### Robots

- Allowed legitimate public crawling.
- Preserved access for GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended and Applebot-Extended.
- Disallowed `/booking`, tour booking paths and destination booking paths.
- Referenced `https://safariman.co.ke/sitemap.xml`.
- Did not block CSS, JavaScript or essential images.
- Restored and improved `public/robots.txt` alongside the dynamic App Router robots route.

### Organization JSON-LD

- Established a stable organization entity:
  - `@id`: `https://safariman.co.ke/#organization`
- Retained the appropriate `TravelAgency` business type.
- Connected the organization to the website, article publisher, tour provider and destination provider references.
- Retained verified company name, website, phone, email, logo, description and social profile URLs.
- Removed the earlier city/address claim because a complete postal address was not verified.
- No registration details, postal address or coordinates were invented.

### JSON-LD image URLs

- Tour JSON-LD uses absolute page images.
- Destination JSON-LD uses absolute page images.
- Blog Article JSON-LD uses absolute article images.
- Organization and Website JSON-LD use absolute logo and representative image URLs.
- Article publisher now points to the same organization `@id`.
- JSON-LD blocks were confirmed as valid JSON.

### Dynamic metadata

- Added absolute Twitter and Open Graph images.
- Preserved canonical URLs for legitimate pages.
- Added Open Graph article publication time and author metadata for blog articles.
- Unknown tour, destination and blog slugs retain `notFound()` behavior and return noindex metadata.
- Booking and booking-detail routes remain `noindex, follow`.
- Utility pages remain excluded from the sitemap.

### Commercial landing pages

- The homepage now clearly describes Safariman as a Kenya-based tourism company offering customized safari packages and East African travel experiences.
- `/tours` now has an explicit Kenya safari packages and East Africa tours title, H1 and descriptive introduction.
- `/destinations` now has an explicit Kenya safari destinations title, H1 and useful introductory text.
- Destination cards link to individual destinations.
- Destination detail pages link to suitable tour results.
- Tour landing content links back to the destinations index.
- No unsupported “best-in-Kenya” claims were introduced.

### Image reliability

- Header and footer logos now use Next.js `Image` instead of raw `<img>` elements.
- Important destination and tour images use the Next.js image pipeline.
- One representative Unsplash image was checked and returned HTTP 200.
- Existing remote image sources were preserved where already operational.
- Page, destination and tour alt text remains descriptive.

## 4. Technical problems resolved

- Replaced the manually maintained sitemap with source-generated coverage.
- Restored static sitemap and robots files after migration to App Router route generation.
- Prevented booking routes and nonexistent slugs from organic sitemap coverage.
- Added noindex handling to utility and invalid-content routes.
- Added absolute social and JSON-LD image URLs.
- Connected organization entity references consistently.
- Added article publication metadata.
- Strengthened indexable commercial messaging.
- Removed unused imports and resolved the mobile-header React lint error.
- Removed raw logo `<img>` usage.

## 5. Build results

- `npm run lint`: Passed with no reported problems.
- `npm run build`: Passed.
- TypeScript compilation: Passed.
- Static routes and dynamic SSG routes generated successfully.
- 47 pages generated during the final build.

## 6. Sitemap validation

The final sitemap is valid XML and passes the following checks:

- Homepage present.
- All indexable static pages present.
- All valid tours present.
- All valid destinations present.
- All blog articles present.
- No booking routes present.
- No duplicate URLs.
- All canonical URLs use absolute HTTPS URLs.
- Image sitemap namespace and image references are present.
- Article dates use source-data publication dates.

The App Router output is available at:

- `https://safariman.co.ke/sitemap.xml`

The deployment-compatible static copy is retained at:

- `public/sitemap.xml`

## 7. Robots validation

The robots implementation:

- Allows `*` crawling of public content.
- Disallows `/booking` and dynamic booking routes.
- Preserves the existing AI crawler allow policy.
- References the canonical sitemap.
- Does not block essential CSS, JavaScript or image assets.

The App Router output is available at:

- `https://safariman.co.ke/robots.txt`

The deployment-compatible static copy is retained at:

- `public/robots.txt`

## 8. JSON-LD validation

The following route groups were checked for parseable JSON-LD:

- Homepage.
- Tour detail pages.
- Destination detail pages.
- Blog article pages.
- FAQ page.

All checked JSON-LD blocks parsed successfully as JSON. Canonical tags were present on all representative indexable routes.

Schema types include:

- `TravelAgency`
- `WebSite`
- `TouristTrip`
- `TouristDestination`
- `Article`
- `FAQPage`

## 9. Route testing

Local production smoke tests produced:

| Route group | Expected | Result |
|---|---|---|
| Homepage | 200 | Passed |
| Tours index | 200 | Passed |
| Destinations index | 200 | Passed |
| Blog index | 200 | Passed |
| Contact | 200 | Passed |
| Booking | 200 + noindex | Passed |
| Known tour | 200 | Passed |
| Known destination | 200 | Passed |
| Known blog article | 200 | Passed |
| Unknown tour slug | 404 | Passed |
| Unknown destination slug | 404 | Passed |
| Unknown blog slug | 404 | Passed |
| Known tour booking route | noindex | Passed |
| Known destination booking route | noindex | Passed |

## 10. Analytics integration status

GA4 is configured in code using the supplied measurement ID, `G-HBJYYT03N5`.

The integration supports:

- Anonymous-IP GA4 configuration.
- WhatsApp click events.
- Telephone click events.
- Email click events.
- Booking inquiry success events.
- Contact inquiry success events.

Existing SMTP variables for the booking and contact email flows remain untouched.

## 11. Remaining manual requirements

The following items require account or external deployment access:

1. Configure a Google Search Console property for `https://safariman.co.ke`.
2. Add the HTML or DNS Search Console verification record, if not already present.
3. Submit `/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
4. Verify all current live social profile URLs and authoritative external citations.
5. Test live email delivery with the production SMTP credentials.
6. Test live booking and contact forms after deployment.
7. Test representative pages on mobile devices and browsers.
8. Replace or relaunch remote images with local stable assets where future reliability concerns arise.

### Travel Guide content update

The existing nine Travel Guide articles were reviewed for topic overlap and alignment with Safariman's listed itineraries. Five customer-planning articles were added for safari budgeting, proposal checks, multi-country routing, Maasai Mara versus Amboseli, and combining safari with the Kenyan coast. Existing article URLs were preserved, all 14 blog slugs are unique, and the five new canonical blog URLs were added to both sitemap implementations. See [CONTENT_OPPORTUNITY_REPORT.md](./CONTENT_OPPORTUNITY_REPORT.md) for the topic audit, intent mapping and content boundaries.

## 12. Deployment status

No production deployment was performed. The repository is ready for normal deployment after a final Git diff review.

Deployment process:

```bash
git diff --check
npm run lint
npm run build
git add .
git diff --cached --stat
git diff --cached --check
git commit -m "Implement technical SEO improvements"
git push origin main
```

After deployment, verify:

- `https://safariman.co.ke/robots.txt`
- `https://safariman.co.ke/sitemap.xml`
- Representative tour, destination and blog routes.
- Booking and contact forms.
- Google Search Console sitemap submission.
