# Tech Stack

## Framework & Language
- **React** (functional components, hooks)
- **JavaScript** (no TypeScript)
- Single-file app: `App.js` / `App.jsx`

## Styling
- **Tailwind CSS** – utility-first, no separate CSS files
- Custom animations defined inline via `<style dangerouslySetInnerHTML>` (slow-zoom, bounce-subtle, slide-down, pulse-slow)
- Responsive breakpoints: `sm`, `md`, `lg` (mobile-first)

## Icons
- **lucide-react** – all icons imported individually from this package

## Asset Handling
- Static images placed in `/public` folder, referenced by filename only (no `/` prefix needed in CRA, use `encodeURI()` for filenames with spaces)
- `ImageWithFallback` component wraps `<img>` tags to gracefully handle missing images with a placeholder UI

## State Management
- Local `useState` only — no external state library
- Key state: `isMenuOpen`, `scrolled`, `activeCategory`

## Build / Dev Commands
> No package.json is present in the repo yet. This project is assumed to be bootstrapped with **Create React App** or **Vite + React**.

| Task | CRA Command | Vite Command |
|------|-------------|--------------|
| Start dev server | `npm start` | `npm run dev` |
| Production build | `npm run build` | `npm run build` |
| Run tests | `npm test -- --watchAll=false` | `npm run test` |

## Dependencies (expected)
```json
{
  "react": "^18.x",
  "react-dom": "^18.x",
  "lucide-react": "latest",
  "tailwindcss": "^3.x"
}
```
