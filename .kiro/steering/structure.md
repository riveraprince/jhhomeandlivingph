# Project Structure

## Overview
Single-page React application. All UI lives in one component file. Assets are served statically from `/public`.

```
/
├── public/                  # Static assets served at root URL
│   ├── *.jpg / *.jpeg       # Project photos, logo, banner (filenames may contain spaces)
│   └── index.html           # HTML entry point
├── src/
│   └── App.jsx              # Entire application — single component file
├── .kiro/
│   └── steering/            # AI assistant guidance files
└── package.json             # (expected, not yet committed)
```

## Component Organization
Everything is in `App.jsx` as a single default export. Internal structure:

- **Asset map** (`assets` object) — centralized filename references at the top of the component
- **`ImageWithFallback`** — inline sub-component for safe image rendering with placeholder fallback
- **Data arrays** — `features`, `processSteps`, `projects` defined inside the component
- **Sections rendered inline** in JSX order: Nav → Hero → Features Banner → Process → Portfolio → About → Contact → Footer
- **Custom animations** — injected via `<style dangerouslySetInnerHTML>` at the bottom of the JSX

## Conventions
- No separate component files — keep everything in `App.jsx` unless the file grows unwieldy
- No CSS files — all styling via Tailwind utility classes
- Images referenced by filename string only; always wrap in `ImageWithFallback` (never bare `<img>`)
- New portfolio projects added to the `projects` array; new filter categories added to both the array and the filter button list
- Section IDs match nav link hrefs: `#home`, `#portfolio`, `#process`, `#about`, `#contact`
- `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` is the standard content container pattern used across all sections
