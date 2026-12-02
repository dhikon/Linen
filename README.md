# Softspace

A calm, card-based theme for [Obsidian](https://obsidian.md). The sidebars and the editor sit as rounded white cards on a soft grey frame, tabs are pills that flow into the note below, and every corner, gap and shadow is drawn to one consistent geometry.

![Softspace: the file explorer, pill tabs, note links, a highlight with inline code, tags, a quote and callouts](images/overview.png)

## Highlights

- **Cards and a clean frame.** The file explorer, the editor and the right sidebar are rounded cards on a grey frame, with no divider lines.
- **Clean tabs.** Unselected tabs are pills; the open tab is white and curves into the note below it.
- **Stacked tabs** read as overlapping cards with rounded edges.
- **File explorer** with folder and file icons and curved indentation guides.
- **Callouts** in a soft tint of their own colour, each with a rounded icon tile.
- **Quotes** in a rounded box with a blue bar that curves round its corners; short quotes fit their text.
- **Code blocks and inline code** set in JetBrains Mono, with soft grey fills and hairline borders.
- **Tables** with rounded corners, a light header row and a thin grid.
- **Tags** as light blue pills.
- **Note links** in Royal Blue with a chain-link icon.
- **Highlights** as rounded pills that stay rounded on every line they wrap onto, with inline code inside them lining up exactly.
- **Embedded notes** as cards with a soft shadow.

![Softspace: a table, a long quote, a code block and inline code](images/tables-quotes-code.png)

![Softspace: stacked tabs as overlapping cards](images/stacked-tabs.png)

## Compatibility

Softspace is designed for Obsidian on **macOS**, and has been built and tested on macOS with Obsidian 1.15. It hasn't been tested on Windows, Linux, iOS, Android or other devices. On mobile, Obsidian's own layout is used, with Softspace's fonts and colours.

## Installation

Once Softspace is listed in the community directory: in Obsidian, open **Settings → Appearance → Themes → Manage**, search for **Softspace**, then select **Install and use**.

To install it by hand, download `manifest.json` and `theme.css` from the [latest release](https://github.com/dhikonda-ramakrishna/Softspace/releases/latest) into a folder named `Softspace` inside your vault's `.obsidian/themes/` folder, then choose Softspace in **Settings → Appearance → Themes**.

## Privacy

Softspace makes **no network calls**. Its fonts and icons are embedded in `theme.css`, so nothing is downloaded when the theme loads, and it works fully offline.

## Credits

Softspace bundles these fonts and icons, each under its own licence. Their notices are included at the top of `theme.css`, and the full licence texts are in this repository.

- **Google Sans**: the interface and text font. Copyright 2017 Google, Inc. Licensed under the [SIL Open Font License 1.1](fonts/LICENSE-google-sans.txt).
- **[JetBrains Mono](https://github.com/JetBrains/JetBrainsMono)**: the code font. Copyright 2020 The JetBrains Mono Project Authors. Licensed under the [SIL Open Font License 1.1](fonts/LICENSE-jetbrains-mono.txt).
- **[Lucide](https://lucide.dev)**: the file-explorer icons and the note-link icon. Copyright Lucide Icons and Contributors, licensed under the [ISC License](licenses/LICENSE-lucide.txt). The link icon is derived from [Feather](https://feathericons.com), copyright Cole Bemis, licensed under the MIT License (included in the same file).

Softspace is an independent community theme. It isn't made or endorsed by Obsidian.

## Building from source

The theme is written in `src/` and built into a single `theme.css`, with the fonts embedded:

```sh
npm install
npm run check   # lint, then build theme.css
npm run dev     # rebuild on every change
```

## License

Softspace is released under the [MIT License](LICENSE). The bundled fonts and icons keep their own licences, listed under [Credits](#credits).
