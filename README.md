# Bell and Harbor | Lakeside Grill and Social

Responsive GitHub Pages staging implementation of the approved 1536 × 1024 website concept and the October 2026 sitemap.

## Staging site
https://jasonsunburstdodge.github.io/Bell-and-Harbor/

## Earlier visual master
- `assets/concept.png` is the design reference and source for artwork crops.
- `assets/hero-desktop.jpg` is generated from exact coordinates **(0, 130, 1214, 527)** at JPEG quality 85.
- The hero contains the center-stage brand lockup in the image; no HTML logo or headline is overlaid on it. The upper baked-in partial header emblem is removed by starting the hero at y=130, and the header tab is drawn in CSS. The header wordmark and feature titles use Playfair Display SC 700 following a visual comparison of four serif options.
- A visually hidden home-page H1 supplies accessible semantic text.
- On mobile, `assets/hero-mobile.jpg` uses (1236, 232, 1516, 462), which excludes the baked-in desktop branding.
- The four feature-image crops and the two bottom-row images are generated using the specified rectangles.
- `tools/crop_concept.py` regenerates the JPG assets. The GitHub Actions workflow `build-concept-assets.yml` commits those assets on main.

## Pages
- Home: `/`
- Menus overview: `/menus/`
- Main menu: `/menus/main/`
- Craft cocktails: `/menus/drinks/`
- Kids menu: `/menus/kids/`
- Dessert menu: `/menus/desserts/`
- Private events: `/private-events/`
- Events calendar: `/events/`
- Contact and directions: `/contact/`
- Ordering: `/order/`

## Deployment and testing
GitHub Pages should be configured to deploy from the **main** branch, **/(root)** folder.

`tools/qa_deployed.mjs` and the `visual-qa.yml` workflow are set up to capture public staging screenshots at **1536 × 1024** and **390 × 844**, inspect links and basic behavior, and save comparison images into `qa-screenshots/`. Do not call visual verification complete unless the screenshot and QA report exist.

## Not live / production blockers
- Food prices and dietary labels still need confirmed content.
- Phone 972.369.7086 and hours (Open Daily 11am to 11pm) confirmed Dec. 2. Soft opening Friday, Dec. 11. Sign date is TBD; the sign is not shown on the site. Street address and parking remain as already listed.
- Private-events and contact forms require a backend to submit real inquiries.
- Online ordering and delivery handoff are not connected.
- Events calendar has list and calendar modes, but no confirmed event feed or event dates.
- Location structured data and external map/directions links should be added only after location verification.

## Source continuity
Previous approved implementation was preserved in branch `backup-before-concept-fidelity`. The visual master and sitemap remain the design and content references. Do not replace with a generic template.

## Current approved brand system

The November 18, 2026 brand pass uses the exact approved navy logo in `assets/redesign/brand-bell-harbor.jpg` on all 11 pages and as the browser icon. The circular lakeside illustration and logo lettering are preserved. The homepage retains its existing cream-and-gold SVG wordmark, title/subtitle proportions, photography and layout.

Shared color tokens in `site-style.css` define logo navy `#002140`, lake blue `#397493`, lighter lake blue `#568ba8`, sky `#9bbfd0`, mist `#d9e9f1`, cream `#fff5e8` and gold `#efb345`. Home, inner-page and editorial CTA styles reference those tokens; inherited green component colors have been changed to complementary blues.

The source before this color pass is preserved at commit `06ec8b457d5678de30fdd354c339d4c154a40d95` in branch `backup-before-brand-palette-20261118`. The current asset remains the same GitHub Pages staging site linked above.


## Current menu content and text colors

The November 18, 2026 menu update adds the food and cocktail menus supplied in the restaurant’s November 17 emails. The main menu contains 42 dishes and sides across 10 sections. The kids page contains the three Little Harbor meals. The cocktail page contains nine drinks across Social Hour, By the Water and The Pour House, with the supplied prices and Harbor 75 champagne upgrade.

The food source did not include prices, so food prices are omitted. Internal document headings and staff notes are excluded from customer pages. No private email addresses or source-document links are published.

Every dark text color on a light surface uses the approved logo navy, `#002140`. Light text on blue backgrounds remains readable. Shared menu typography lives in `lakeside-menus.css`; the existing hero, header dimensions, logos and photography are preserved. Stylesheet URLs on all 11 pages use the `20261118-menus-navy-text` cache version.

The source before this update is preserved at commit `ccfdbd21393c0394aed63d572e5b55e743a817c5` in branch `backup-before-email-menus-20261118`. The existing editorial CTA workflow checks all 11 routes on desktop and mobile, including menu content counts, navy text, header geometry, images and horizontal overflow.

## Custom domain preparation (Dec. 3, 2026)

Task: `domain-paths-20261203`.

All 10 HTML pages use directory-relative runtime URLs, so the same files work at the existing `/Bell-and-Harbor/` preview and at the root of `https://bellandharbor.com/`. This updates 420 asset and navigation paths while preserving query strings, menu anchors, page content and styling. The 10 canonical URLs and three homepage structured-data URLs use the final domain.

Validation: all 860 local URL resolutions passed across both deployment paths, including image, video, poster, stylesheet, script and navigation references; six CSS resource references also resolve to existing source files. Independent diff review confirmed only the intended URL changes in the HTML.

The previous source is preserved at commit `847c30a2e69ec6542fb160431dc57321d477bc4e` and branch `backup-before-domain-paths-20261203`. This change prepares the site files; custom-domain, DNS and HTTPS settings are a separate step.

## Menu image update (Dec. 3, 2026)

Task: `menu-image-cleanup-20261203`.

The menus overview, main menu, kids menu, dessert menu and ordering page use the supplied Bell and Harbor artwork as their hero image. The full artwork remains visible across screen sizes. Its descriptive asset name is `assets/redesign/bell-and-harbor-adriatica-village-menu-hero.webp`; the original image bytes and color profile are preserved.

Twenty-five food photos were removed from menu cards and category headings. Food sections now use the available content width. Homepage imagery and cocktail photography remain in place, including the craft cocktails hero, the overview card and the three ordering-page cocktail sections.

Validation covered 820 local URL resolutions across the project preview and domain-root layouts, preserved page copy and anchor IDs, and unchanged homepage and craft cocktails HTML. Existing image filenames, embedded metadata and visible image text were audited. The new asset uses its actual WebP file extension and descriptive alternative text.

Source before this update is preserved at commit `2500c665b4c6b698944eb48605304b4c3d2dfb9c` and branch `backup-before-menu-image-cleanup-20261203`.

## Temporary telephone ordering (Dec. 3, 2026)

Task: `phone-ordering-20261203`.

All 15 links that previously opened the online ordering page now open a navy-and-gold dialog with the message “Call to place an order for delivery or pickup.” Its telephone button reads “Call 972.369.7086” and uses `tel:+19723697086`. The links themselves retain that telephone URL as a fallback. Online-order navigation is disabled while this temporary flow is active.

The existing ordering route automatically opens the same dialog for direct visitors. Its 59 item buttons and floating shortcut also open the dialog; the sample cart controls and cart script are no longer active. The page title, hero and menu overview wording now describe telephone ordering.

The shared `order-call.js` and `order-call.css` load on all 10 pages. The native modal has an accessible title, a close button, Escape and backdrop dismissal, keyboard focus restoration and scroll-position preservation. Its styles are scoped to the popup. All existing image and video elements are preserved.

Validation: JavaScript syntax check, independent source review, all 75 popup triggers, telephone fallbacks, preserved media, skip links and 828 local URL resolutions across both deployment paths passed.

Source before this update is preserved at commit `e12fc23dc2edd79797cb4f689f55c33098ff682e` and branch `backup-before-phone-ordering-20261203`.

## Custom domain go-live and search setup (Dec. 3, 2026)

Task: `domain-golive-seo-20261203`.

Adds `CNAME` (`bellandharbor.com`), `robots.txt`, `sitemap.xml` (10 pages, absolute `https://bellandharbor.com/` URLs), unique title tags and meta descriptions, Open Graph and Twitter card tags with 1200 by 630 share images in `assets/og/`, and descriptive alt text for every content image. Decorative images keep empty alt text. Page URLs are unchanged: lowercase, hyphenated, folder style with a trailing slash.
