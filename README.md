# Bento

An Obsidian theme for developers in which every panel is its own card.

> Status: **panel layout, file tree, tabs, tables and headings.** Editor and code styling come next.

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
| `40-tab-bar.css` | Editor tabs (Obsidian's default shape) with a coloured line on the active tab |
| `50-sidebars.css` | Sidebar view buttons, framed sidebar cards, vault-switcher footer |
| `55-file-explorer.css` | File tree: rows, highlights, folder/file icons, curved guide lines |
| `57-outline.css` | Outline (headings) pane: curved guide lines, indent-aligned highlight |
| `60-dividers.css` | Resize handles in the gaps |
| `70-status-bar.css` | Floating status-bar card |
| `80-tables.css` | Tables with rounded corners and a grey header |
| `85-headings.css` | One size and weight for every heading level |

## Rules this theme follows

- Zero `!important`. Overrides use specificity or variables.
- `:has()` only where unavoidable (one rule, scoped to the editor area), since Obsidian's lint flags it for performance.
- Light and dark mode differ only in `00-tokens.css`.
- Desktop only for now (`body:not(.is-mobile)`); mobile keeps Obsidian's default layout.
