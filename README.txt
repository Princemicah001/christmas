CHRISTMAS GREETING — VERCEL DEPLOY BUNDLE

Contents
- index.html              Updated greeting page
- joy-to-the-world.mp3    Supplied background music
- preview.png             Optimized 1200 x 630 social thumbnail (46.7 KB)
- vercel.json              Cache headers for static assets

Deploy to the existing Vercel project
1. Extract this ZIP into a folder.
2. Open a terminal in that folder.
3. Run: npx vercel link
4. Select the existing project: merry-christmas-greeting
5. Run: npx vercel --prod

Autoplay note
The page requests music autoplay on load and retries on the visitor's first tap or key press. Mobile browsers may block audible autoplay until that interaction; this is enforced by the browser and cannot be overridden by the page.
