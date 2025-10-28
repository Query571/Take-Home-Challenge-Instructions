# Book Finder (Open Library)

A React + Vite app to search books from Open Library by title, with optional author and subject filters, client-side sorting, pagination, responsive UI, and accessible status messages.

## Tech
- React 18 + Vite 5
- Vanilla CSS
- No external state library

## Local development
```bash
npm install
npm run dev
```
Open the printed local URL.

## Quick deploy
- CodeSandbox: New Sandbox → Import from local folder (this project)
- StackBlitz: New Project → Vite → Upload this folder, or “Import from GitHub” after pushing
- Static host: `npm run build` then serve `dist/`

## Features
- Search by title; optional `author` and `subject`
- Sort: relevance, year ascending/descending (client-side)
- Pagination using `page` and `limit`
- Loading, error, and empty states with ARIA roles
- Mobile-first responsive layout

## API
Open Library Search API: `https://openlibrary.org/search.json`

Parameters used: `title`, `author`, `subject`, `page`, `limit`

Covers: `https://covers.openlibrary.org/b/id/{cover_i}-M.jpg`

## Project structure
```
src/
  App.jsx              # App shell, state, sorting, pagination
  main.jsx             # Entry
  styles.css           # Styling
  components/
    SearchBar.jsx      # Inputs, sort, submit
    Pagination.jsx     # Prev/Next controls
    BookCard.jsx       # Result card with cover
  hooks/
    useOpenLibrarySearch.js  # Data fetching with abort + guards
```

## Notes on quality (SonarLint-aligned)
- Aborts in-flight requests on new queries
- Skips fetch when all inputs are empty
- Extracted constants, safe external links (`rel="noopener noreferrer"`)
- ARIA roles for status and alerts

## How to share your AI work (Level 1)
- Share this chat link with your reviewers

## License
MIT
