Instructions for updating the site logo

- Place the provided logo image file (the one you uploaded here) at:

  frontend/web/public/jccr-logo.png

- Recommended sizes: 512x512 and 192x192 are used by the web manifest.

- Generate a `favicon.ico` from the PNG (Windows PowerShell with ImageMagick):

  magick convert frontend\\web\\public\\jccr-logo.png -resize 64x64 frontend\\web\\public\\favicon.ico

- If you don't have ImageMagick, you can use many online converters or install ImageMagick from https://imagemagick.org.

- After placing `jccr-logo.png` and `favicon.ico`, rebuild the web app (`npm run build`) if needed.

This repository now references `jccr-logo.png` in `public/manifest.json` and `index.html` so the same image will be used consistently.
