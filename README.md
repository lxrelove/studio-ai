# Studio AI

![Studio AI banner](docs/banner.svg)

Study smarter from your own notes: paste text, get keywords, flashcards and a quick quiz. No account, no API key, works offline.

## What it does
- Extracts the most important keywords
- Builds flashcards from key sentences
- Generates multiple-choice quiz questions
- Italian and English stop words

## Web app
Open `index.html` in your browser (double-click the file, or serve the folder with any static server). Paste your text into the page, then generate flashcards and a quiz from it. No installation or account is needed.

## Run it
```bash
npm start
```
Requires Node.js 18+. The demo text runs immediately and prints keywords, flashcards and quiz.

## Use your text
Replace the `demo` string in `src/studio.ts` with your notes and run again.

## Tech
HTML, TypeScript, Node.js. MIT license.
