# Studio AI

![Studio AI banner](docs/banner.svg)

## What it does

Studio AI turns your own study notes into revision material. Paste a text and it generates:

- a short summary made from the first two substantial sentences;
- the most important keywords;
- flashcards built from the key sentences;
- a multiple-choice quiz based on those keywords.

It works completely offline in the browser: no account, no API key and no AI service. The analysis is rule-based, using Italian and English stop-word lists. The web interface is in Italian and comes pre-filled with a short example text about photosynthesis.

The same logic also exists as a small TypeScript module in `src/studio.ts`, which prints a demo analysis to the console.

## Requirements

- For the web app: any modern browser with JavaScript enabled. Nothing else.
- Optionally, Python 3 or another static file server, to serve the folder over `http://localhost`.
- For the TypeScript demo: Node.js 18 or newer and npm. The only development dependency is `typescript` (see `package.json`).

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/lxrelove/studio-ai.git
   cd studio-ai
   ```

2. For the web app, there is nothing to install: `index.html` is self-contained.
3. Only if you want to compile the TypeScript demo, install the development dependency:

   ```bash
   npm install
   ```

## Running it

### Web app (recommended)

1. Open `index.html` in your browser by double-clicking it, or serve the folder:

   ```bash
   python3 -m http.server 8000
   ```

   then open <http://localhost:8000>. Stop the server with `Ctrl+C`.

2. Replace the example text with your own notes.
3. Press **Genera studio** (generate study material).
4. Read the summary, keywords, flashcards and quiz in the four cards below.

### TypeScript demo

`src/studio.ts` contains typed versions of the same functions (`keywords`, `sentences`, `flashcards`, `quiz`, `analyze`) plus a built-in demo text. Compile and run it with:

```bash
npx tsc src/studio.ts --outDir dist --module commonjs --target es2020
node dist/studio.js
```

This prints the analysis of the demo text as JSON.

> Note: the `start` script in `package.json` points to an `index.js` file that is not in the repository, so `npm start` does not work at the moment. Use one of the two methods above instead.

## Usage examples

Paste notes such as:

```text
Photosynthesis is the process by which plants convert sunlight into energy. Chlorophyll in the leaves absorbs light, and the plant produces glucose and oxygen.
```

Then press **Genera studio**. You will get:

- **Riassunto (summary):** the first two sentences longer than 25 characters;
- **Parole chiave (keywords):** up to eight frequent words of at least four letters, excluding Italian and English stop words, for example `photosynthesis`, `plants`, `sunlight`;
- **Flashcard:** one card per key sentence, with a question such as "Che cosa puoi dire su *photosynthesis*?" (what can you say about photosynthesis?) and the sentence as the answer;
- **Quiz:** up to five multiple-choice questions asking which keyword belongs to the text, each with three options.

Longer, well-punctuated notes with full sentences give the best results. Try it first with the pre-filled example, then with a page of your own notes.

## Project structure

```text
studio-ai/
|-- index.html       # Self-contained web app: layout, styles and logic
|-- src/
|   `-- studio.ts    # TypeScript version of the analysis functions + demo
|-- docs/
|   `-- banner.svg   # README banner image
|-- package.json     # Project metadata and typescript dev dependency
|-- .gitignore
`-- README.md
```

The web app and the TypeScript module implement the same logic independently: the page does not load `src/studio.ts`, so changes to one do not affect the other.

## Limits

- Rule-based, not AI: the summary keeps the first sentences instead of rewriting them, flashcards follow a fixed question template, and quiz distractors are always the same generic words (`cucina`, `sport`, `fotografia`). Always check the output against your notes.
- Only sentences longer than 25 characters are used, so very short notes or bullet lists produce few or no flashcards and an empty summary.
- Keywords are words of at least four letters ranked by frequency; Italian and English stop words are filtered, but other languages are not supported.
- The quiz has at most five questions and the keyword list at most eight words, however long the text is.
- Nothing is saved: there are no accounts, no storage and no export, so closing or reloading the page loses your text and the generated material. Copy anything you want to keep.
- The TypeScript functions are not exported, so `src/studio.ts` currently works as a runnable demo rather than an importable library.
- As noted above, `npm start` refers to a missing `index.js`; run the web app or compile the TypeScript demo instead.
