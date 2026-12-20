# Agent instructions: deploy Elsewhrr on Cloudflare Pages

## Hosting

- Deploy `web/` as the Cloudflare Pages project root.
- This is a static site with no build step. Set the build command to empty and
  the output directory to `web` when the repository root is the project root.
  If Cloudflare is configured with `web` as the root directory, leave the output
  directory as `/`.
- Use the production custom domain `elsewhrr.com` with HTTPS enabled.
- Keep `web/_headers`: it ensures
  `/.well-known/apple-app-site-association` is served as `application/json`.
- There is no `/pay/` route and no payment rewrite. Do not add one.

## Before deploying

1. Verify the Google Play URL in `web/index.html`.
2. Replace the placeholder Android package/fingerprints in
   `web/.well-known/assetlinks.json`.
3. Replace the placeholder Apple Team ID/bundle ID in
   `web/.well-known/apple-app-site-association`.
4. Keep the privacy, terms, and account-deletion URLs available because they are
   used by the app-store listing and app deep links.

## Backend requirement

The website is static and only sends visitors to the app.

## Validation

- Confirm `/`, `/privacy/`, `/terms/`, and `/delete-account/` load over HTTPS.
- Confirm both `/.well-known/` files are reachable; the Apple file must return
  `Content-Type: application/json`.
- Confirm the primary calls to action redirect to the intended app store URL.
