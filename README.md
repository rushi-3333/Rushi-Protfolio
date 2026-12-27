# M Rushendra Sai Murali Krishna

[Portfolio](https://rushi-3333.github.io/Rushi-Protfolio/)

One continuous React portfolio with seven anchored sections. The old HTML entry points still resolve to their matching sections.

## Development

Use Node.js 24, then run `npm ci` and `npm run dev`. Check changes with `npm run lint`, `npm run build` and `npm run preview`. GitHub Actions checks pull requests and publishes the production build on pushes to main.

## Content

- Edit project descriptions, credentials, skills and links in src/content.js.
- The first four projects have workflow previews. The rest are listed under Explore More. The certificate orbit groups training by issuer. Narration starts on entry when permitted and continues while scrolling. The only intro control is Stop. It ends both the narration and the animation. If autoplay with sound is blocked, the narration can join the running intro on an eligible interaction.
- Keep the résumé Google Doc public for viewing. The download handler retrieves a PDF without cookies or account redirects. The site has a same-origin backup. On main builds and hourly checks, scripts/sync-resume.sh validates the public export and refreshes the deployed PDF when needed. Scheduled syncs do not commit files back to Git.
- The contact form uses Formspree. Mock requests when testing.
- The intro is rendered from studio/scene.js. Run `python studio/envelope.py` with FFmpeg and NumPy installed to refresh the mouth animation after editing the narration. Open /studio/ in development to preview the scene. Render window.draw(frame / 20) at 864 × 720 for frames 0–379 and encode as H.264, 20 fps, yuv420p, with faststart. Save the first frame as public/desk.jpg. The separate narration is public/intro.mp3. The site respects reduced motion and does not require WebGL.

## [Project demos](https://rushi-3333.github.io/Rushi-Protfolio/demos/)

The production build uses Python 3, curl and npm. Each entry in `src/demos.json` pins a reviewed Git revision. Update the commit after testing a new demo, then run `npm run build` and `npm run preview`. Open `/demos/` to check all links. For local development use the preview server for demo links, since the gallery is created after Vite builds.

The publisher copies static web assets, builds the Alunite directory separately, and selects only the standalone sample HTML for server-backed apps. No API credentials or database files are required. A failed download or missing page stops publication.
