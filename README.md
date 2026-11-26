# Independent accessibility demo (not an official naifcare.com page)

Prepared by **Axiom Global**. This is a static snapshot of the public homepage https://naifcare.com/en with targeted accessibility patches, so the before/after difference can be seen and tested side by side. Homepage only.

- `index.html` shows the page **with** the fixes. Add `?fixes=off` to the URL to see it **without** them (the page as it renders today).
- The carousels (real Swiper 8, same settings as the store), the mega menu, the cookie banner and the discount popup behave like the original. All store scripts, trackers and forms were removed, so nothing on this page sends data to naifcare.com or any third party. Images and fonts load from naifcare.com's own CDN.
- `a11y-fixes.css` and `demo.js` contain every change. All fix rules are scoped to the "fixes on" state.
- The page is marked `noindex` and `robots.txt` disallows crawling. It is not meant to be found through search.

## What is fixed (homepage only)
1. **Colour contrast (WCAG 1.4.3):** announcement bar, hero text, product badges and cookie-banner buttons.
2. **Visible keyboard focus (WCAG 2.4.7):** the mega-menu card links had a focus ring that was clipped and invisible.
3. **Discount popup (WCAG 2.4.3, 2.4.11, 3.1.2):** focus moves into the dialog, the page behind it is inert, Escape closes it and returns focus, and Dutch text carries `lang="nl"`.
4. **Carousels (WCAG 2.1.1, 4.1.2, 2.2.2):** the arrows are real buttons, and the autoplaying hero and announcement bar have a Pause/Play control.

Not tested: screen readers (NVDA/VoiceOver), other pages, 400% zoom.
