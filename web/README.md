# elsewhrr.com web pages

Static files, no build step. Host them on elsewhrr.com with any static host (Cloudflare Pages, Netlify or Vercel; all have free plans).

| Path | What it is |
| --- | --- |
| `/` | Homepage (`index.html`, `assets/home.css`, `assets/home.js`). Explains Elsewhrr and sends people to Google Play. |
| `/delete-account/` | Public account deletion page. Google Play asks for this link in the Data safety form. |
| `/privacy/`, `/terms/` | Privacy policy and terms. **Drafts** from the app’s sample text: have counsel approve them, then remove the draft note and the `noindex` line. |
| `/.well-known/assetlinks.json` | Lets `elsewhrr.com` links open the Android app. |
| `/.well-known/apple-app-site-association` | Same for iPhone. Must be served as `application/json` with no file extension. |

## Before going live

1. In `assetlinks.json`, set the app's package name and both SHA-256 fingerprints (Play Console → App integrity). In `apple-app-site-association`, set the Apple Team ID and bundle id.
2. Verify the app store URL in `index.html`.

## Homepage: adding photos and videos

Put files in `assets/media/`. Until a file exists, its slot shows a tinted drawing. Each slot in `index.html` has its markup ready inside a comment, so search for the name and uncomment it.

| Search for | Files needed | Size |
| --- | --- | --- |
| `PHOTO hero-card` | `hero-card.webp` + `.jpg` | 600×400 |
| `PHOTO cat-…` (6) | `cat-walks`, `cat-food`, `cat-workshops`, `cat-camps`, `cat-water`, `cat-mystery`, each `.webp` + `.jpg` | 800×600 |
| `PHOTO moment-…` (4) | `moment-food`, `moment-harbour`, `moment-pottery`, `moment-trail`, each `.webp` + `.jpg` | 800×800 |
| `REEL reel-1`, `REEL reel-2` | `.mp4` + `.jpg` poster | 720×1280, under 4 MB |
| `FILM` (two places) | `film.mp4` (under 12 MB), `film.webp` + `film.jpg` poster | 1920×1080; poster 1600×900 |

For the film, uncomment the poster **and** remove `hidden` from the play button. Update each `alt` text to describe the real photo. Only use photos with written permission from everyone recognisable in them.

## Homepage: changing the Play Store link

The same URL is used everywhere, so find and replace it across `index.html`, then regenerate `assets/playstore-qr.svg`:

```
pip install segno
segno "NEW_URL" --error m --border 4 --dark "#0E1726" --light "#FFFFFF" --no-size --output assets/playstore-qr.svg
```

To preview locally, run `python3 -m http.server 8000` in this folder and open http://localhost:8000 (paths start with `/`, so opening the file directly won't load the styles).

The website is static and redirects users to the app stores. It does not require a website backend or payment provider integration.
