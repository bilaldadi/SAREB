# SAREB Technology website Tamplate

React, TypeScript and Vite. Arabic is the main language (`/`, `/services`); English lives under `/en`.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production files in dist/
```

| To change | Edit |
| --- | --- |
| Email and phone | `src/site.ts` |
| Arabic text | `src/content/ar.ts` |
| English text | `src/content/en.ts` |
| Colours, type sizes, light and dark | `src/styles/base.css` |
| Logo (redrawn as vectors) | `src/components/logo-paths.ts` |
| 3D mark in the hero | `src/stage/` |

Both content files share one shape, so TypeScript reports anything translated in one language and missing in the other.

The host must serve `index.html` for unknown paths so that links such as `/en/services` open directly.

Fonts: Fustat and Mona Sans, both under the SIL Open Font License, served from this site.
