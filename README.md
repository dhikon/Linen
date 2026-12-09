# Linen

A calm, all-in-one theme for Obsidian. Soft surfaces, rounded cards, thoughtful notches, and a consistent feel in light and dark mode.

[![A short tour of the Linen theme: quotes that grow as you type, callouts that glow on hover, concentric image and table borders, the status bar notch following the panes, the connected file tree, and Bases tables](images/linen-intro.webp)](images/linen-intro.mp4)

Linen gives your vault a composed, tactile feel while keeping the writing front and center. Rounded panes and softly separated cards bring structure to the workspace; careful spacing and restrained color keep long sessions comfortable.

## What makes Linen different

- **Rounded card surfaces** give panes and content clear boundaries without making the interface feel heavy.
- **Thoughtful notch details** shape the transitions between surfaces and give the workspace its own visual signature.
- **A considered tab system** keeps open notes easy to scan, with stacked tabs that remain legible when many notes are open.
- **A connected file tree** uses subtle hierarchy lines to make folders and nested notes easier to follow.
- **Bases and Canvas feel at home** with Linen’s same soft surfaces, rounded corners, and quiet contrast.
- **A responsive corner status bar** follows the workspace edge and adapts as the layout changes.
- **Light and dark appearances** carry the same visual language across both modes.

## The interface

### A quiet, rounded workspace

Linen brings the editor, file explorer, and outline together in a balanced layout. The active note stays clear, while the surrounding panes feel distinct without competing for attention.

![Linen editor with rounded panes, callouts, highlights, outline, and file tree](images/editor-showcase.webp)

### Tabs that stay composed

Open notes sit in a softly rounded tab row. When you work with stacked tabs, the layout preserves a clear center for the active note while keeping neighboring tabs visible.

![Linen stacked tabs with the file tree and active note](images/tab-stacks.webp)

### A connected Canvas

Canvas cards, notes, and links use the same calm surfaces as the rest of the theme. The result is a board that feels connected to your vault rather than like a separate interface.

![Linen styling for Obsidian Canvas](images/canvas.webp)

### Bases, styled consistently

Linen carries its surfaces and spacing into Bases. Review notes in a table, adjust filters, or scan a card view without leaving the theme’s visual language.

![Linen Base table view](images/bases-table.webp)

![Linen Base filter controls](images/bases-filter.webp)

![Linen nested Base filter groups](images/bases-nested-filters.webp)

![Linen Base cards view](images/bases-cards.webp)

## Install

1. In Obsidian, open **Settings → Appearance → Themes**.
2. Select **Manage** and search for **Linen**.
3. Select **Install**, then choose **Linen** from your installed themes.

## Privacy

Linen makes **no network calls**. Its fonts and icons are embedded in `theme.css`, so nothing is downloaded when the theme loads, and it works fully offline.


## Building from source

The theme is written in `src/` and built into a single `theme.css`, with the fonts embedded:

```sh
npm install
npm run check   # lint, then build theme.css
npm run dev     # rebuild on every change
```

## Credits

Linen bundles these fonts and icons, each under its own licence. Their notices are included at the top of `theme.css`, and the full licence texts are in this repository.

- **[Google Sans Flex](https://github.com/googlefonts/googlesans-flex)**: the interface and text font. Copyright 2015 The Google Sans Flex Authors. Licensed under the [SIL Open Font License 1.1](fonts/LICENSE-google-sans-flex.txt).
- **[JetBrains Mono](https://github.com/JetBrains/JetBrainsMono)**: the code font. Copyright 2020 The JetBrains Mono Project Authors. Licensed under the [SIL Open Font License 1.1](fonts/LICENSE-jetbrains-mono.txt).
- **[Lucide](https://lucide.dev)**: the file-explorer icons and the note-link icon. Copyright Lucide Icons and Contributors, licensed under the [ISC License](licenses/LICENSE-lucide.txt). The link icon is derived from [Feather](https://feathericons.com), copyright Cole Bemis, licensed under the MIT License (included in the same file).

## Support

Linen is free, and I build it in my spare time. If it makes your notes nicer to live in, you can [buy me a coffee](https://buymeacoffee.com/dhikon) ☕. It's never expected, but it's always appreciated, and it helps me keep improving the theme.

## License

Linen is released under the [MIT License](LICENSE). You're free to use, change and share it, as long as the copyright and licence notice stay with the CSS, including in any snippets you take from it. The bundled fonts and icons keep their own licences, listed under [Credits](#credits).

If you publish a fork or build on Linen's code, I'd be grateful if you kept the [buy me a coffee](https://buymeacoffee.com/dhikon) link in your README.

## Disclaimer

Linen is shared as is, without any warranty. I design it for the way I use Obsidian on macOS, so it hasn't been checked against every system, setup or workflow.

Linen restyles large parts of Obsidian's interface. A future Obsidian update may break parts of it until the theme catches up, and it may not play well with other CSS snippets or with plugins that bring their own styling. If something looks wrong, please [open an issue](https://github.com/dhikon/Linen/issues).
