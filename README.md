# Ashwin & Aiswarya Wedding Invitation

React + Vite version of the supplied wedding invitation. The names, wording, family details, dates, schedule, venues, Maps links, Calendar links, original embedded photographs and QR codes are retained from the supplied HTML.

## Run locally

```bash
npm install
npm run dev
```

## Optional settings

- **Background music:** add your own licensed MP3 at `public/music/wedding-music.mp3`.
- **WhatsApp RSVP:** open `src/weddingDetails.js` and fill `whatsappNumber` with the international-format number (digits only, e.g. `919876543210`). The RSVP link is hidden until a number is supplied.
- The countdown is set to the supplied Thalikettu time: 24 January 2027, 08:50 AM India time.

## GitHub Pages

1. Create a GitHub repository named `wedding-invitation`.
2. Keep `base: "/wedding-invitation/"` in `vite.config.js`. If your repository has a different name, replace this path with `"/YOUR-REPOSITORY-NAME/"`. For a root user site, use `"/"`.
3. Push the project:

```bash
git init
git add .
git commit -m "Add Ashwin and Aiswarya wedding invitation"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/wedding-invitation.git
git push -u origin main
```

4. Deploy:

```bash
npm install
npm run deploy
```

5. In GitHub repository Settings → Pages, select `gh-pages` as the publishing branch and `/ (root)` if needed.

Your URL will be `https://YOUR-USERNAME.github.io/wedding-invitation/`.

## Notes

- The three original venue QR codes are included as local images.
- The original Google Maps and Google Calendar destinations are preserved.
- Browser autoplay restrictions mean music requires a visitor tap.
- The original invitation does not include an RSVP phone number or an audio file; those remain optional and are not invented.
