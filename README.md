# M Rushendra Sai Murali Krishna

[Live portfolio](https://rushi-3333.github.io/Rushi-Protfolio/)

Seven pages built with React and Vite. The HTML entries are generated at build time from the input list in vite.config.js and the matching HTML files. Keep paths relative for deployment under the repository name.

## Development

Use Node.js 24. Run `npm ci`, then `npm run dev`.
Use `npm run lint`, `npm run build` and `npm run preview` before publishing.
GitHub Actions checks pull requests and publishes dist on each push to main.

## Content

- Edit the project list, training, skills and links in src/content.js. Add new public repositories there.
- The primary PDF buttons request a fresh export of the same Google Doc. Keep that document viewable by link and suitable for public sharing. Creating a different document requires updating its ID. The dated backup in public is a separate snapshot.
- The contact page uses Formspree. Test with a mocked endpoint unless an actual message is intended.
- The illustrated introduction uses AI narration with captions and a transcript. Playback starts only after a visitor presses play.
