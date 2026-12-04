# Linen

![Linen, a calm Obsidian theme with rounded cards, clean tables, callouts, tags and highlights, in light and dark](images/poster.webp)

> I'm actively working on Linen, and there's more coming.

A calm, soft theme for [Obsidian](https://obsidian.md). Your notes sit on clean white cards over a light grey frame. Corners are round, spacing is even, and nothing is louder than your writing.

![Linen in light and dark mode](images/overview.webp)

Linen comes in light and dark.

## What it looks like

- **Cards, not lines.** The editor and sidebars are rounded cards. There are no divider lines.
- **Pill tabs.** Other tabs are soft grey pills. The open tab is white and curves into the note.

![Linen: pill tabs with the open tab flowing into the note](images/tabs.webp)

- **Tidy file explorer.** Folder and file icons, curved guide lines, and a pill shape for the open note.

![Linen: the file explorer](images/file-explorer.webp)

- **Stacked tabs** look like a neat pile of cards.

![Linen: stacked tabs as overlapping cards](images/stacked-tabs.webp)

- **Easy tables.** Rounded corners, a light header and a thin grid.
- **Colourful highlights** that stay rounded, even across lines.

![Linen: a table, coloured highlights and a callout](images/notes.webp)

- **Soft callouts.** Each callout has a light tint of its own colour and a small icon tile.
- **Clear quotes.** Quotes sit in a rounded box with a blue bar on the left.
- **Friendly links.** Links to other notes are blue, with a small chain icon.

![Linen: callouts and a quote in Reading view](images/callouts-quotes.webp)

Code blocks, inline code, tags and embedded notes are styled to match.

## Compatibility

Linen is designed for Obsidian on **macOS**, and has been built and tested on macOS with Obsidian 1.15. It hasn't been tested on Windows, Linux, iOS, Android or other devices. On mobile, Obsidian's own layout is used, with Linen's fonts and colours.

## Installation

In Obsidian, open **Settings → Appearance → Themes → Manage**, search for **Linen**, then select **Install and use**.

To install it by hand, download `manifest.json` and `theme.css` from the [latest release](https://github.com/dhikon/Linen/releases/latest) into a folder named `Linen` inside your vault's `.obsidian/themes/` folder, then choose Linen in **Settings → Appearance → Themes**.

## Privacy

Linen makes **no network calls**. Its fonts and icons are embedded in `theme.css`, so nothing is downloaded when the theme loads, and it works fully offline.

## Credits

Linen bundles these fonts and icons, each under its own licence. Their notices are included at the top of `theme.css`, and the full licence texts are in this repository.

- **[Google Sans Flex](https://github.com/googlefonts/googlesans-flex)**: the interface and text font. Copyright 2015 The Google Sans Flex Authors. Licensed under the [SIL Open Font License 1.1](fonts/LICENSE-google-sans-flex.txt).
- **[JetBrains Mono](https://github.com/JetBrains/JetBrainsMono)**: the code font. Copyright 2020 The JetBrains Mono Project Authors. Licensed under the [SIL Open Font License 1.1](fonts/LICENSE-jetbrains-mono.txt).
- **[Lucide](https://lucide.dev)**: the file-explorer icons and the note-link icon. Copyright Lucide Icons and Contributors, licensed under the [ISC License](licenses/LICENSE-lucide.txt). The link icon is derived from [Feather](https://feathericons.com), copyright Cole Bemis, licensed under the MIT License (included in the same file).

Linen is an independent community theme. It isn't made or endorsed by Obsidian.

## Building from source

The theme is written in `src/` and built into a single `theme.css`, with the fonts embedded:

```sh
npm install
npm run check   # lint, then build theme.css
npm run dev     # rebuild on every change
```

## Support

Linen is free, and I build it in my spare time. If it makes your notes nicer to live in, you can [buy me a coffee](https://buymeacoffee.com/dhikon) ☕. It's never expected, but it's always appreciated, and it helps me keep improving the theme.

## License

Linen is released under the [MIT License](LICENSE). You're free to use, change and share it, as long as the copyright and licence notice stay with the CSS, including in any snippets you take from it. The bundled fonts and icons keep their own licences, listed under [Credits](#credits).

If you publish a fork or build on Linen's code, I'd be grateful if you kept the [buy me a coffee](https://buymeacoffee.com/dhikon) link in your README.

## Disclaimer

Linen is shared as is, without any warranty. I design it for the way I use Obsidian on macOS, so it hasn't been checked against every system, setup or workflow.

Linen restyles large parts of Obsidian's interface. A future Obsidian update may break parts of it until the theme catches up, and it may not play well with other CSS snippets or with plugins that bring their own styling. If something looks wrong, please [open an issue](https://github.com/dhikon/Linen/issues).
