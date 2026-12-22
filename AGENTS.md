# Nido theme specification

Nido is a self-hosted smart home. A theme changes how every Nido screen looks: the dashboard on phones, computers and wall tablets, the admin area, and the Photos, Files and Media apps. A theme is pure CSS. It loads last, so it may override everything, from colors to the layout.

## Files

```
manifest.json     required
theme.css         required
background.jpg    optional: images and fonts, all in the same folder, no subfolders
```

## manifest.json

```json
{
  "id": "my-theme",
  "name": "Mein Theme",
  "version": "1.0.0",
  "author": "Your name",
  "description": "Ein kurzer Satz auf Deutsch.",
  "appearance": "dark",
  "colors": { "bg": "#0b0a0d", "text": "#f6f3ee", "accent": "#ffb367", "card": "#1f1b24" },
  "css": "theme.css",
  "i18n": { "en": { "name": "My Theme", "description": "A short sentence in English." } }
}
```

- `id`: lowercase letters, digits and hyphens, at most 40 characters. Not `morgenzeitung`, `ozean`, `tageslicht` or `terminal`, those come with Nido.
- `name`: at most 60 characters. `description`: at most 300 characters.
- `appearance`: `dark` or `light`.
- `colors`: four hex colors for the preview. They must match the CSS.

## Not allowed

Nido refuses the theme if it contains any of this:

- JavaScript in any form, also `expression()`, `javascript:`, `behavior:` or scripts inside SVG files
- `@import`, and any address with `http://`, `https://` or `//`. Fonts and images must be files in the theme or `data:` URLs.
- Files other than CSS, PNG, JPG, WebP, AVIF, GIF, SVG, WOFF2, WOFF, TTF, OTF
- More than 8 MB per file or 25 MB in total

## Variables

Set these on `:root`. For most themes that is already half the work.

| Variable | Used for |
| --- | --- |
| `--bg` | page background |
| `--text`, `--dim`, `--faint` | text, muted text, very quiet text |
| `--line` | dividers and borders |
| `--card`, `--card-2` | surfaces of cards and buttons |
| `--accent` | switches, main buttons, links |
| `--ember`, `--mint`, `--water`, `--violet`, `--danger` | more colors, for example for states |
| `--r`, `--r-s` | corner radius of cards and of input fields |
| `--sky-a`, `--sky-b`, `--sky-c` | glow in the background. Nido sets it by time of day, override it with `!important`. |
| `--surface`, `--ink` | dashboard: base tone of the glass surfaces, and what counts as "white" there |

For the dashboard, Nido derives the steps 50 to 950 of `--accent`, `--ember`, `--mint`, `--water`, `--violet`, `--ok`, `--warn` and `--danger` by itself. You can set single steps such as `--accent-200`.

## Selectors

On the `<html>` element:

- `data-app`: `dashboard`, `admin`, `photos`, `files`, `media`, `control`, `tv` or `guest`
- `data-appearance`: `dark` or `light`
- `data-page`, dashboard only: `home`, `rooms`, `devices`, `energy`, `doors`, `settings` and others

Everywhere: `.card`, `.glass`, `.btn` (with `.primary`, `.danger`, `.small`), `.icon-btn`, `.input`, `.toggle` (`[aria-checked='true']`), `.chip` (`[aria-pressed='true']`), `.badge` (`.ok`, `.bad`, `.warm`), `.sheet`, `.bar`, `.slider`, `.list`, `.row`, `h1` to `h3`. `.serif` is the display font. `body::before` is the glow in the background.

Admin area: `.side button[aria-current]` is the chosen menu item.

Dashboard, always written with `html[data-app="dashboard"]` in front:

- `.nido-sky`: the moving sky in the background. Dim or hide it in light themes.
- `.nido-shell` contains `.nido-top` (header), `.nido-main` (content) and `.nido-dock-area` (navigation).
- `.lg`, `.liquid-glass`, `.liquid-glass-strong`, `.liquid-glass-pill`: the glass surfaces. `.label-caps`: small headings.
- `.nido-overview-page` with the blocks `.nido-block-hero`, `.nido-block-weather`, `.nido-block-energy`, `.nido-block-rooms`, `.nido-block-costs`, `.nido-block-shortcuts`, and `.nido-moods` (scenes), `.nido-tiles` and `.nido-device-tile` (devices).

## Changing the layout

A theme may also move things. Dissolve the containers in between with `display: contents`, then place the blocks on a grid:

```css
html[data-app="dashboard"] .nido-overview-page {
  display: grid; grid-template-columns: 2fr 1fr;
  grid-template-areas: "hero hero" "rooms weather" "rooms costs" "energy energy";
}
html[data-app="dashboard"] :is(.nido-row, .nido-side) { display: contents; }
html[data-app="dashboard"] .nido-block-hero { grid-area: hero; }
html[data-app="dashboard"] .nido-block-rooms { grid-area: rooms; }
html[data-app="dashboard"] .nido-block-weather { grid-area: weather; }
html[data-app="dashboard"] .nido-block-costs { grid-area: costs; }
html[data-app="dashboard"] .nido-block-energy { grid-area: energy; }
```

Only do this above a width of about 900 px and leave phones alone.

## Quality

- Text needs a contrast of at least 4.5 to 1 against its background, also `--dim` text on `--card`.
- Buttons stay at least 40 px high. The keyboard focus stays visible.
- Do not hide warnings, error messages or anything that has to do with doors and locks.
- Put animations into `@media (prefers-reduced-motion: no-preference)`. Wall tablets run all day, so keep them calm and cheap.
- Style the dashboard and the shared elements, so that the admin area and the other apps fit as well.

## Example: a small theme

```css
:root {
  --bg: #06121c; --text: #e9f4f7; --dim: rgba(233, 244, 247, 0.62); --faint: rgba(233, 244, 247, 0.4);
  --accent: #43d1c6; --mint: #7cf0c4; --water: #5cb8ff;
  --sky-a: rgba(40, 140, 190, 0.3) !important; --sky-b: rgba(67, 209, 198, 0.16) !important; --sky-c: rgba(20, 60, 120, 0.35) !important;
}
.btn.primary { background: linear-gradient(180deg, #6ee3da, #2fb8ae); color: #03201d; }
.toggle[aria-checked='true'] { background: var(--accent); }
```
