# Best Known Pest & Wildlife homepage

This is a static HTML, CSS, and JavaScript project. It needs no packages or build step.

## Preview with VS Code Live Server

1. Open this folder in VS Code with **File → Open Folder**.
2. From **Extensions**, install **Live Server** if you do not have it.
3. Right-click `index.html` and select **Open with Live Server**. The page opens in your browser and reloads when you save changes.
4. To check the layouts, open the browser's developer tools, toggle the device toolbar, and try 1920, 1440, 1366, 1280, 1024, 768, 430, 390, and 320 pixels. The local service form validates input and reports that online requests are unavailable.

## Vercel form setup

The static service form shows a call fallback until a submission backend is configured. Its original Netlify form attributes remain in the HTML. To enable online requests on Vercel, connect a server-side endpoint to the client's approved email provider, sender domain, and recipient inbox. Replace the preview handler when that endpoint is ready and verify receipt, validation, and error handling on a Vercel preview. [Vercel Functions](https://vercel.com/docs/functions) · [Vercel email guide](https://vercel.com/kb/guide/sending-emails-from-an-application-on-vercel)

The newsletter form is hidden pending an approved mailing-list workflow.

## Homepage content awaiting approval

- **Map.** Confirm the geographic accuracy of the existing highlight and pin before presenting them as service boundaries or an exact office location. The map has a visual hover effect and the published town list supplies the coverage information.
- **Search and sharing.** Confirm the canonical domain and share image before adding URL-specific metadata. The page already uses the approved title and description for sharing.

- **Social proof and hero.** Confirm Facebook video views, Google rating and review count, Google profile URL, SMS availability, the proposed visit-plan wording, and any media coverage. Confirm veteran ownership and the experience figure for the owner panel.
- **Video section.** Supply 3–6 playable videos with Brendan's thumbnails, titles, matching service URLs, and the full library destination. Add the video cards, connect the library links, then reveal the section and its navigation and hero links.
- **Reviews.** Supply 3–5 Google reviews with individual source links, first names, towns, star ratings, and specific jobs across insects, rodents, and wildlife. Supply Lysa's Colonial Pest reference and the preferred Google reviews destination. The utility and owner review links currently use the client's existing reviews page.
- **Resources and FAQs.** Supply destinations for the identification guide, prevention tips, and resource center, plus approved answers for the four suggested FAQs. The homepage blog selection skips the Wilbraham article because it falls outside the published coverage list. The source article stays in the blog archive.
- **Services and towns.** Confirm final dedicated URLs where the menus currently use relevant overview pages. Tewksbury, Lowell, and Dracut use the published coverage page. Groundhog requests use the contact section with Wildlife preselected when the field is empty.

## Make updates

- Edit page copy, photo references, hours, and links in `index.html`.
- Adjust the palette, typography, and spacing in `css/variables.css`. Section styles live in `css/style.css` and responsive rules in `css/responsive.css`.
- `js/main.js` handles the menu, hero playback, service form shortcuts, and preview form feedback. The FAQ uses native HTML disclosure controls. Scroll reveals are marked with `data-reveal` in `index.html`. Timings and keyframes live in `css/motion.css`.
- Images and icons in `assets/` came from the Figma export. The map uses the supplied SVG, including its red highlight and white pin. The service-area copy follows the [client’s published coverage list](https://bestknownpest.com/service-area/). The original ZIP remains the source for the full export.

Blog destinations and publication dates follow the [client’s published blog](https://bestknownpest.com/blog/). Record a source URL in each future review's `blockquote cite` attribute. The FAQ uses published service information and routes case-specific questions to Brendan.
