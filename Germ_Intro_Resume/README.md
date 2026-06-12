# German Interview Intro (Standalone Voice Practice App)

This project is a standalone static website for German interview preparation.
You can copy this folder into a new repository as-is.

## Project structure

- `index.html` -> landing page linking all chapters
- `chapter-intro.html` -> intro speech chapter
- `chapter-company-qa.html` -> company Q&A chapter
- `chapter-experience.html` -> experience summary chapter
- `chapter-regular-verbs.html` -> regular verbs chapter
- `chapter-irregular-verbs.html` -> irregular verbs chapter
- `chapter-modal-verbs.html` -> modal verbs chapter
- `chapter-doppelkonnektoren-qa.html` -> doppelkonnektoren chapter
- `chapter-family-relations.html` -> family relations chapter
- `styles.css` -> shared styling
- `app.js` -> chapter page interaction logic
- `voice-playback.js` -> speech synthesis + recording + helper logic
- `data/*.json` -> chapter-specific content data

## Features

- Guided German self-introduction practice.
- Voice playback and pace support.
- Chapter-based practice with dedicated pages.
- Data-driven Q&A and vocabulary pages from local JSON files.

## Run locally

Because some pages use `fetch("data/*.json")`, run through a local web server (do not open with `file://`).

Example:

```bash
python3 -m http.server 8080
```

Then open:

`http://localhost:8080/`

## Deploy to GitHub Pages (standalone repository)

1. Create a new repository and copy all files from this folder into the repository root.
2. Push to `main` (or your default branch).
3. In GitHub, open Settings -> Pages.
4. Source: Deploy from a branch.
5. Branch: `main`, Folder: `/(root)`.
6. Your site URL will be:
	`https://<your-username>.github.io/<your-repo-name>/`

## Browser notes

- Best experience: Chrome or Edge.
- Speech recognition availability depends on browser support.
- Use HTTPS (for example GitHub Pages) for microphone permissions.
