/**
 * Concatenates src/*.css (in filename order) into theme.css, preceded by
 * @font-face rules for any fonts listed below, embedded from fonts/ as base64
 * (Obsidian themes are a single CSS file, so fonts travel inside it).
 *
 *   npm run build   one-off build
 *   npm run dev     rebuild on every change in src/ (Obsidian hot-reloads theme.css)
 */
import { readFileSync, readdirSync, writeFileSync, watch } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = join(root, "src");
const outFile = join(root, "theme.css");
const fontDir = join(root, "fonts");

/*
 * Embedded fonts: [family, file, weight range, style, extra descriptors]
 *
 * JetBrains Mono's ascent and descent are overridden so that inline code's
 * box (its background) has the same top and bottom as the text around it:
 * Obsidian's code is 0.875 of the text size, and at that size these values
 * line its box up with Google Sans Flex's text box (measured in Obsidian;
 * Flex has the same vertical metrics as Google Sans, for which they were
 * first measured). Glyphs don't move; code blocks set their own line height,
 * so they're unaffected.
 *
 * Every font is cut down to what the theme uses, to keep theme.css small:
 * Latin only, and weights 400 to 700 (regular to bold). Google Sans Flex is
 * one file: its width, roundness and optical size are fixed at the defaults
 * (optical size at 14, between the 12-13px interface and the 16px text),
 * and its slant axis makes the italics, so it's declared as an oblique
 * range: the browser draws italic text by slanting it up to 10 degrees.
 */
const monoMetrics = { "ascent-override": "110%", "descent-override": "32%", "line-gap-override": "0%" };
const fonts = [
	["JetBrains Mono", "jetbrains-mono-latin-wght-normal.woff2", "400 700", "normal", monoMetrics],
	["JetBrains Mono", "jetbrains-mono-latin-wght-italic.woff2", "400 700", "italic", monoMetrics],
	["Google Sans Flex", "google-sans-flex-latin-wght-slnt.woff2", "400 700", "oblique 0deg 10deg"],
];

function fontFaces() {
	if (fonts.length === 0) return [];
	const faces = fonts.map(([family, file, weight, style, extra = {}]) => {
		const data = readFileSync(join(fontDir, file)).toString("base64");
		const descriptors = Object.entries(extra).map(([k, v]) => `\t${k}: ${v};\n`).join("");
		return `@font-face {\n\tfont-family: "${family}";\n\tfont-style: ${style};\n\tfont-weight: ${weight};\n${descriptors}\tfont-display: swap;\n\tsrc: url("data:font/woff2;base64,${data}") format("woff2");\n}\n`;
	});
	return [`/* ── fonts/ ── */\n\n${faces.join("\n")}`];
}

/*
 * Third-party notices. A release ships only manifest.json and theme.css, so
 * the licences of everything bundled into theme.css (the fonts' SIL Open
 * Font License, Lucide's ISC licence and the MIT licence of its Feather-
 * derived icons) are copied, verbatim, into a comment at the top of it.
 */
const notices = [
	["Google Sans Flex (SIL Open Font License 1.1)", "fonts/LICENSE-google-sans-flex.txt"],
	["JetBrains Mono (SIL Open Font License 1.1)", "fonts/LICENSE-jetbrains-mono.txt"],
	["Lucide icons (ISC License; Feather-derived icons: MIT License)", "licenses/LICENSE-lucide.txt"],
];

function noticesComment() {
	const sections = notices.map(([title, file]) => {
		const text = readFileSync(join(root, file), "utf8").trim().replaceAll("*/", "* /");
		const body = text.split("\n").map((line) => (line ? ` * ${line}` : " *")).join("\n");
		return ` * ── ${title} ──\n *\n${body}`;
	});
	return `/*\n * Third-party notices\n *\n * theme.css bundles the following fonts and icons, under their own licences:\n *\n${sections.join("\n *\n")}\n */\n`;
}

/*
 * no-descending-specificity compares every selector in a file with every
 * earlier one. Each source file is ordered on purpose (a later rule is meant
 * to win), but once the files are joined, rules from different components
 * get compared too. So theme.css switches the rule off once, at the top,
 * and the source files' own on/off comments for it are dropped here
 * (stylelint rejects switching off a rule that is already off).
 */
const specificityRule = "no-descending-specificity";

function dropSpecificityComments(css) {
	return css.replace(/\/\* stylelint-(disable|enable)(-next-line)? ([^*]*?)\*\/\n?/g, (match, kind, nextLine, rest) => {
		const [rules, reason] = rest.split(" -- ");
		const names = rules.split(",").map((r) => r.trim()).filter(Boolean);
		if (!names.includes(specificityRule)) return match;
		const others = names.filter((r) => r !== specificityRule);
		if (!others.length) return "";
		return `/* stylelint-${kind}${nextLine ?? ""} ${others.join(", ")}${reason ? ` -- ${reason.trim()}` : ""} */\n`;
	});
}

function build() {
	const { name, version } = JSON.parse(readFileSync(join(root, "manifest.json"), "utf8"));
	const parts = readdirSync(srcDir)
		.filter((f) => f.endsWith(".css"))
		.sort()
		.map((f) => `/* ── src/${f} ── */\n\n${dropSpecificityComments(readFileSync(join(srcDir, f), "utf8").trim())}\n`);

	const banner = `/*\n * ${name} v${version} — an Obsidian theme\n * Copyright (c) 2026 Ramakrishna. MIT License (see LICENSE in the repository).\n * Generated from src/ by scripts/build.mjs. Do not edit this file directly.\n */\n`;
	const lintNote = `/* stylelint-disable ${specificityRule} -- rules are ordered within each component on purpose; see scripts/build.mjs */\n`;
	writeFileSync(outFile, [banner, lintNote, noticesComment(), ...fontFaces(), ...parts].join("\n"));
	console.log(`[linen] built theme.css from ${parts.length} files`);
}

build();

if (process.argv.includes("--watch")) {
	let timer;
	watch(srcDir, () => {
		clearTimeout(timer);
		timer = setTimeout(() => {
			try {
				build();
			} catch (err) {
				console.error(err);
			}
		}, 50);
	});
	console.log("[linen] watching src/ …");
}
