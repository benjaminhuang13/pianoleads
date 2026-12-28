# Piano Leads

React + Vite site hosted at [pianoleads.benyellow.com](https://pianoleads.benyellow.com).

## Setup

```bash
npm install
```

## Development

```bash
npm run dev
```

Starts local dev server at `http://localhost:5173`.

## Build

```bash
npm run build
```

Bundles `src/` into `dist/`.

## Deploy

```bash
npm run deploy
```

Builds and pushes `dist/` to the `gh-pages` branch on GitHub. GitHub Pages serves from that branch automatically.

## Future Work

- Limit in `firestore.rules` which lead fields the web app can change. A whitelisted user can currently change any field.
- Warn before closing the lead editor with unsaved changes.
- Reload only the saved lead after an edit, not every loaded page (saves Firestore reads).
- Search and filter without having to load every lead first.
- Split the JavaScript bundle so the first page load is smaller.
