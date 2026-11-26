# Independent accessibility demo (not an official naifcare.com page)

Prepared by **Team Axio Global**. This is a static snapshot of the public homepage https://naifcare.com/en with three targeted accessibility patches, so the before/after difference can be seen and tested side by side.

- `index.html` shows the page **with** the fixes. Add `?fixes=off` to the URL to see it **without** them (the page as it renders today).
- All store scripts, trackers and forms were removed. Nothing on this page sends data to naifcare.com or any third party. Images and fonts are loaded from naifcare.com's own CDN.
- `a11y-fixes.css` and `demo.js` contain every change. All rules are scoped to the "fixes on" state.
- The page is marked `noindex` and `robots.txt` disallows crawling. It is not meant to be found through search.

## What was fixed (homepage only)
1. **Colour contrast (WCAG 1.4.3):** announcement bar, hero text, product badges and cookie-banner buttons.
2. **Visible keyboard focus (WCAG 2.4.7):** the mega-menu card links had a focus ring that was clipped and invisible.
3. **Discount popup (WCAG 2.4.3, 2.4.11, 3.1.2):** focus moves into the dialog, the page behind it is inert, Escape closes it and returns focus, and Dutch text carries `lang="nl"`.

Not tested: screen readers (NVDA/VoiceOver), other pages, 400% zoom.
