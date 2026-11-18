# Bento

An Obsidian theme for developers in which every panel is its own card.

> Status: **step 1 — panel layout.** Typography, editor and code styling come next.

## Develop

```bash
npm install
npm run dev     # rebuilds theme.css on every change in src/; Obsidian hot-reloads it
npm run check   # lint (Obsidian's official stylelint rules) + build
```

Edit files in `src/` only. `theme.css` is generated.

| File | What it styles |
| --- | --- |
| `00-tokens.css` | All colours, radii and spacing for light and dark mode |
| `10-canvas.css` | Window background and the gaps between panels |
| `20-cards.css` | The single card surface every panel uses |
| `30-ribbon.css` | Ribbon action card |
| `40-tab-bar.css` | Editor tabs as pills |
| `50-sidebars.css` | Sidebar icon strips, sidebar bodies, vault-switcher footer |
| `60-dividers.css` | Resize handles in the gaps |
| `70-status-bar.css` | Floating status-bar card |

## Rules this theme follows

- Zero `!important`. Overrides use specificity or variables.
- Zero `:has()`, which Obsidian's lint flags for performance.
- Light and dark mode differ only in `00-tokens.css`.
- Desktop only for now (`body:not(.is-mobile)`); mobile keeps Obsidian's default layout.
