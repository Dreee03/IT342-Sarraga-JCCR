JCCR Asset Integration Notes

Use this checklist when wiring the supplied brand image into the web app:

1. Place the provided image in `frontend/web/public/` and keep the filename used by the app in sync with the HTML and manifest references.
2. Generate `favicon.ico` from the same brand image, then place it in `frontend/web/public/`.
3. Update `public/index.html` and `public/manifest.json` so the app shell points to the brand image and favicon instead of the default CRA logos.
4. Run `npm run build` from `frontend/web` after changing public assets so the checked-in `build/` output stays consistent.
5. If you replace the image again later, update the public files first and rebuild before committing.
