# Perfect Fit Alteration

Responsive static business website for clothing alterations and stitching in Paris, Ontario. Based on the public TikTok account @bansalnavpreet. The business name and Instagram handle follow the owner’s corrected branding.

## Deploy using GitHub and Vercel

1. Extract the ZIP. Upload the **contents** (not an extra enclosing folder) to a new GitHub repository. Ensure `public/` and `vercel.json` are at the repository root.
2. In Vercel, create a new project and import the repository.
3. Select the **Other** framework preset. Leave the build and install commands blank. Output Directory: `public`. The included `vercel.json` sets these automatically.
4. Deploy. No npm installation, backend, environment variables, or API keys are required.

## Preview locally

Open `public/index.html` in your browser, or run `python3 -m http.server 8000 --directory public` from the repository root and open http://localhost:8000.

## Website details

- Booking inquiries are prepared as SMS messages; the visitor can open Messages or copy the text. This does not automatically confirm appointments or send messages from the site.
- The advertised business phone number (416-720-5812), service categories, Paris, Ontario location and social profiles were taken from the public TikTok posts/flyer.
- The original TikTok posts are linked; garment illustrations are decorative and not photographs of actual work.
- No street address, pricing, hours, or turnaround estimates were invented.
- For best link previews, after your live Vercel/custom domain is established, replace the two `/assets/social-preview.png` meta image values in `public/index.html` with the absolute HTTPS URL (e.g. https://YOUR-DOMAIN/assets/social-preview.png). The provided preview image is already in 1200 × 630 format. You can also add an absolute canonical and og:url with your final domain.

## Source files

- `public/index.html` — page content, SEO, structure
- `public/styles.css` — all responsive styling
- `public/script.js` — mobile navigation, service selection, SMS inquiry workflow
- `public/assets/` — original vector artwork, favicon, social preview
- `vercel.json` — zero-build Vercel configuration
