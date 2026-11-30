# Best Known Pest & Wildlife homepage

This is a static HTML, CSS, and JavaScript project. It needs no packages or build step.

## Preview with VS Code Live Server

1. Open this folder in VS Code with **File → Open Folder**.
2. From **Extensions**, install **Live Server** if you do not have it.
3. Right-click `index.html` and select **Open with Live Server**. The page opens in your browser and reloads when you save changes.
4. To check the layouts, open the browser's developer tools, toggle the device toolbar, and try 1920, 1440, 1366, 1280, 1024, 768, 430, 390, and 320 pixels. The local service form validates input and explicitly reports that the request was not sent. The form notice links to the phone number and the official contact page.

## Vercel form setup

The static service form shows a call fallback until a submission backend is configured. Its original Netlify form attributes remain in the HTML. To enable online requests on Vercel, connect a server-side endpoint to the client's approved email provider, sender domain, and recipient inbox. Replace the preview handler when that endpoint is ready and verify receipt, validation, and error handling on a Vercel preview. [Vercel Functions](https://vercel.com/docs/functions) · [Vercel email guide](https://vercel.com/kb/guide/sending-emails-from-an-application-on-vercel)

The newsletter form is hidden pending an approved mailing-list workflow.

## Homepage content sources

- **Business highlights.** The [official About page](https://bestknownpest.com/about-us/) supports the owner-operated, Tewksbury-based and veteran-owned highlights. The [founder article](https://bestknownpest.com/the-history-and-founder-of-best-known-pest-wildlife-from-humble-beginnings-to-trusted-pest-control-experts/) reports more than 35 years of combined pest-control experience across the team.
- **Social proof.** The [business's Nextdoor profile](https://nextdoor.com/pages/best-known-pest-control-boston-ma/) lists Neighborhood Favorite awards for 2021 through 2025. [ContractorsRanked](https://www.contractorsranked.com/contractor/lowell-ma/best-known-pest-and-wildlife) reported 5.0 from 448 Google reviews on November 24, 2026. Google Maps did not expose a directly verifiable rating and count in the preview, so the homepage links to the published testimonials. The figure remains provisional.
- **Testimonials.** The original company site publishes [Maryellen Marini's raccoon removal account](https://bestknownpest.com/pest-control-company-lexington-ma/), [Jane T.'s nest removal and John C.'s Home Guard Plan accounts](https://bestknownpest.com/pest-control-in-wilmington-ma/), and [Joyce S.'s mouse removal and exclusion account](https://bestknownpest.com/exceptional-pest-control-services-in-acton-ma/). The [company reviews page](https://bestknownpest.com/reviews/) is the additional reading destination.
- **Field work.** The client's [raccoon removal](https://bestknownpest.com/raccoon-removal/), [bat removal](https://bestknownpest.com/bat-removal/) and [wasp and hornet removal](https://bestknownpest.com/hornet-and-wasp-removal/) pages supplied the original photographs. The [Lynnfield raccoon story](https://nextdoor.com/pages/best-known-pest-control-boston-ma/) is from the company profile on Nextdoor. The homepage links directly to the one verified field video, which the raccoon service page also hosts. The [official Facebook profile](https://www.facebook.com/100316104661206) redirected to Facebook sign-in in the signed-out link check. Three distinct playable field videos could not be verified, so the homepage uses labeled photographs and links to Facebook and the [official gallery](https://bestknownpest.com/gallery/).
- **Resources and FAQs.** Identification entries link to the official service pages for insects and wildlife. The Skunks entry uses signs described on the [official skunk removal page](https://bestknownpest.com/skunk-removal/). The four added answers are supported by the [bat removal](https://bestknownpest.com/bat-removal/), [exclusion](https://bestknownpest.com/exclusion-services/), [Home Guard Plan](https://bestknownpest.com/home-guard-plan/) and [commercial pest control](https://bestknownpest.com/commercial-pest-control/) pages. “Visit the Resource Center” returns visitors to the overview of the guide, prevention tips and blog within “Ask the Pest Expert.” The cards also link to the [prevention article](https://bestknownpest.com/pest-proofing-your-home-tips-and-tricks/) and [blog](https://bestknownpest.com/blog/). Wilbraham remains in the blog archive and outside the homepage selection.
- **Services and towns.** Andover and North Andover share the [official town page](https://bestknownpest.com/pest-control-in-andover-north-andover/). Wilmington and Billerica use their dedicated pages. Tewksbury, Lowell and Dracut use the [published coverage page](https://bestknownpest.com/service-area/). Related services without standalone pages use the relevant official overview. Groundhog inquiries route to the contact section with Wildlife preselected when the field is empty.
- **Contact.** The original [contact page](https://bestknownpest.com/contact-us/) confirms the phone and email. It is linked from the unavailable-form notice as an external contact option.

## Remaining deviations from the client brief

- **Video navigation and content.** “See Brendan in Action,” “Field Photos & Videos,” and “Watch Videos on Facebook” describe the currently available destinations. The approved “Watch Our Videos,” “BK Pest Video Library,” and “Watch All Videos” labels need a verified video collection. The homepage restores “Watch Brendan in Action” and the opening line of the section intro, links to one playable raccoon clip, and shows three original photographs in place of the requested three to six video cards. The rest of the intro describes what visitors can find today.
- **Ratings, testimonials and proof.** The homepage uses four published company-site testimonials with source links and a provenance note. The requested Google reviews, star ratings, reviewer towns, live rating and count, Facebook view count and “As Seen In” row need verified sources before publication. The proof strip uses documented Nextdoor awards and testimonial links. The call CTA omits texting until SMS availability is confirmed, and the wildlife proof item omits the unverified “one visit plan” language.
- **Experience.** The owner section retains 35+ years of combined experience across the pest control team. The original brief proposed a separate individual experience claim that still needs confirmation.
- **Destinations.** The homepage resource overview serves as the Resource Center until a standalone hub exists. Some service and town links use official overview pages, and Groundhog Removal routes to a wildlife inquiry. The three homepage posts omit the Wilbraham article because it is outside the requested coverage.
- **Service requests.** The Vercel form validates locally and reports that the request was not sent. Visitors can call or use the official contact page while the Vercel submission backend remains unconfigured.

## Remaining limitations

- Confirm the map highlight and pin before treating them as boundaries or an exact office location. The map hover is illustrative and the town list supplies coverage information.
- Confirm the canonical domain and share image before adding URL-specific metadata.
- Online service requests on Vercel and newsletter signups still need configured backends and end-to-end verification.

## Make updates

- Edit page copy, photo references, hours, and links in `index.html`.
- Adjust the palette, typography, and spacing in `css/variables.css`. Section styles live in `css/style.css` and responsive rules in `css/responsive.css`.
- `js/main.js` handles the menu, hero playback, service form shortcuts, and preview form feedback. The FAQ uses native HTML disclosure controls. Scroll reveals are marked with `data-reveal` in `index.html`. Timings and keyframes live in `css/motion.css`.
- Images and icons in `assets/` came from the Figma export. The map uses the supplied SVG, including its red highlight and white pin. The service-area copy follows the [client’s published coverage list](https://bestknownpest.com/service-area/). The original ZIP remains the source for the full export.

Blog destinations and publication dates follow the [client’s published blog](https://bestknownpest.com/blog/). Record a source URL in each future review's `blockquote cite` attribute. The FAQ uses published service information and routes case-specific questions to Brendan.
