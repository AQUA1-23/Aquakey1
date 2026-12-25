# AQUA Website 1 (GitHub Pages)
Separate static landing page opened by the User APK's Get License Key button.

## Publish
1. Create a separate GitHub repository, e.g. `aqua-website1`.
2. Upload the contents of this folder to the repository root.
3. In `config.js`, replace `WEBSITE2_URL` with the final HTTPS URL of Website 2.
4. Open repository Settings → Pages → Deploy from a branch → `main` → `/(root)`.
5. After publishing, copy the HTTPS Website 1 URL and embed it in the User APK build.

## Later destination changes
Edit only `WEBSITE2_URL` in `config.js` and commit. The APK does not need rebuilding.

## Security
This static site does not verify IPs, create trusted sessions, or generate license keys. Website 2 must do that through a trusted backend. Never put Firebase service-account credentials or private admin secrets in this repository. Mobile carrier IP changes, VPNs and IPv6 transitions may cause same-IP checks to fail.
