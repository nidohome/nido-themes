# Nido Themes

Themes change the look of every Nido interface in the browser and in the desktop app: admin area, dashboard and wall mode, Photos, Files, Media and the guest pages. Each folder here is a theme that ships with the [Nido Server](https://github.com/nidohome/nido-server).

| Theme | What it looks like |
| --- | --- |
| [`tageslicht`](tageslicht/) Daylight | Bright, warm paper. Turns the dark default look around completely. |
| [`ozean`](ozean/) Ocean | Deep blue with turquoise. Only changes colors. |
| [`morgenzeitung`](morgenzeitung/) Morning Paper | The dashboard as a daily newspaper: navigation as a column on the left, devices as a list, weather in the margin. Rearranges everything. |
| [`terminal`](terminal/) Terminal | Green text on black, angular, with flickering lines. Shows how far a theme may go. |

In Nido you find the themes in the admin area under **Appearance**. There you choose what applies to everyone, and each device may pick its own. You can also build a theme right there, with color pickers, free CSS, your own images and fonts, and a preview next to it.

## Structure

```
my-theme/
  manifest.json     name, id, light or dark, main colors
  theme.css         the theme itself
  background.jpg    any number of images and fonts
  my-font.woff2
```

`manifest.json`:

```json
{
  "id": "my-theme",
  "name": "Mein Theme",
  "version": "1.0.0",
  "author": "Mio",
  "description": "Kurz, was es ausmacht.",
  "appearance": "dark",
  "colors": { "bg": "#0b0a0d", "text": "#f6f3ee", "accent": "#ffb367", "card": "#1f1b24" },
  "css": "theme.css",
  "preview": "preview.jpg",
  "i18n": { "en": { "name": "My Theme", "description": "Briefly, what makes it special." } }
}
```

- `id`: lowercase letters, digits, hyphens. The folder has the same name.
- `appearance`: `dark` or `light`. Browser controls such as scroll bars follow it.
- `colors`: for the preview in the admin area and for apps that do not use CSS.
- `preview`: optional, an image from the theme. Without one, Nido shows the main colors.
- `i18n`: optional, name and description in other languages. Nido shows them when the device is set to that language.
- Raise the `version` with every change, otherwise browsers keep the old one.

## What is allowed

Everything CSS can do: colors, gradients, fonts, spacing, shapes, shadows, animations, your own backgrounds, hiding or rebuilding whole areas. The theme is loaded as the last CSS file, so it may override anything.

Not allowed, so that someone else's theme cannot read along or send anything out:

- JavaScript, including hidden JavaScript (`expression()`, `javascript:`, code in SVG files)
- Files from the internet: no `@import`, no addresses with `http://` or `https://`. Images and fonts belong in the theme, or directly in the CSS as `data:`.
- File types other than CSS, PNG, JPG, WebP, AVIF, GIF, SVG, WOFF2, WOFF, TTF, OTF
- More than 8 MB per file or 25 MB in total

Nido checks this during installation and tells you what does not fit.

## What a theme can hook into

**Variables**, the easiest way:

| Variable | What for |
| --- | --- |
| `--bg` | Page background |
| `--text`, `--dim`, `--faint` | Text, muted text and very quiet text |
| `--line` | Dividers and borders |
| `--card`, `--card-2` | Surfaces of cards and buttons |
| `--accent` | Accent: switches, primary buttons, links |
| `--ember`, `--mint`, `--water`, `--violet`, `--danger` | More colors, for example for states |
| `--r`, `--r-s` | Corners of cards and input fields |
| `--sky-a`, `--sky-b`, `--sky-c` | Color glow in the background. Nido sets it by time of day, a theme overrides it with `!important`. |

**Markers on the `<html>` element:**

- `data-app`: the interface that is running: `admin`, `dashboard`, `photos`, `files`, `media`, `control`, `tv`, `guest`. Use it to style each app on its own, for example `html[data-app="photos"] .card { … }`.
- `data-theme`: id of the theme. `data-appearance`: `dark` or `light`.

**Building blocks** that appear everywhere: `.card`, `.glass`, `.btn` (plus `.primary`, `.danger`, `.small`), `.icon-btn`, `.input`, `.toggle`, `.chip`, `.badge`, `.sheet`, `.bar`, `.slider`, `.list`, `.row`. Headings are `h1` to `h3`, the display typeface has the class `.serif`. The color glow in the background is `body::before`.

### Dashboard

The dashboard (also on wall tablets) is its own app built with Tailwind. It follows the same variables and adds these:

- `html[data-page]`: the open page, for example `home`, `rooms`, `devices`, `energy`, `doors`, `settings`.
- Color steps: Nido calculates the steps 50 to 950 for `--accent`, `--ember`, `--mint`, `--water`, `--violet` and the states `--ok`, `--warn`, `--danger`. Light steps move toward the text color, dark ones toward the background. You can set single steps, such as `--accent-200` or `--ok-500`.
- `--surface`: base tone of the glass surfaces. `--ink`: what counts as "white" in the dashboard, normally `--text`.
- `.nido-sky`: the sky in the background (animated, with sun, moon and weather). Tone it down or hide it for light themes.
- Glass surfaces: `.lg`, `.liquid-glass`, `.liquid-glass-strong`, `.liquid-glass-pill`. Small headings: `.label-caps`.
- Fixed names for all main parts: `.nido-add-device-modal`, `.nido-always-on-display`, `.nido-ble-picker-overlay`, `.nido-bottom-dock`, `.nido-connect-screen`, `.nido-connectivity-page`, `.nido-control-center`, `.nido-device-tile`, `.nido-devices-page`, `.nido-dock-area`, `.nido-doors-page`, `.nido-energy-core`, `.nido-energy-page`, `.nido-home-page`, `.nido-internet-card`, `.nido-left-brightness-rail`, `.nido-light-color-control`, `.nido-main`, `.nido-moods-modal`, `.nido-moon-phase-disc`, `.nido-night-overlay`, `.nido-overview-page`, `.nido-pin-modal`, `.nido-ring-dial`, `.nido-ring-panel`, `.nido-room-editor`, `.nido-room-switcher`, `.nido-rooms-page`, `.nido-scanner-modal`, `.nido-security-page`, `.nido-server-add-modal`, `.nido-server-layer`, `.nido-server-panel`, `.nido-settings-page`, `.nido-shell`, `.nido-simple-home`, `.nido-sky`, `.nido-smooth-energy-chart`, `.nido-sun-arc-card`, `.nido-top`, `.nido-top-bar`, `.nido-view-mode-toggle`, `.nido-weather-layer`, `.nido-weather-widget`.

`tageslicht` shows how a light theme rebuilds the dashboard, `terminal` how type and shapes carry through everywhere.

### Changing the layout

A theme may change not only colors but also where things are. The trick is to dissolve the containers in between with `display: contents`. The blocks then become direct children of a grid and can be placed freely with `grid-template-areas`, as in `morgenzeitung`:

```css
html[data-app="dashboard"] .nido-overview-page {
  display: grid; grid-template-columns: 2fr 1fr;
  grid-template-areas: "hero hero" "rooms weather" "rooms costs" "energy energy";
}
html[data-app="dashboard"] :is(.nido-row, .nido-side) { display: contents; }
html[data-app="dashboard"] .nido-block-rooms { grid-area: rooms; }
```

Blocks on the overview: `.nido-block-hero` (greeting), `.nido-block-weather`, `.nido-block-energy`, `.nido-block-rooms` (rooms and devices), `.nido-block-costs`, `.nido-block-shortcuts` (doors, cameras), plus `.nido-moods` (scenes) and `.nido-tiles` (the device tiles). The rows are `.nido-row-top` and `.nido-row-bottom`, the right column is `.nido-side`.

The frame of the dashboard: `.nido-shell` > `.nido-top` (header), `.nido-main` (content), `.nido-dock-area` (navigation). Turn it into a grid and you can, for example, put the dock on the left edge as a column.

## Sharing a theme

```
node pack.mjs my-theme
```

turns it into `my-theme.nido-theme`. Install that file in Nido under Appearance with **Install file**. The arrow button saves themes you built in Nido in the same format.

## Building with an AI

[`AGENTS.md`](AGENTS.md) describes everything an AI needs to know to build a theme. The website has a ready-made prompt to copy under "Build your own", generated from this file.

## Bundling

A new folder in this repo becomes a bundled theme the next time the server starts. For development, keep this repo next to `nido-server`.

## Contributing

Bug reports, plugins, themes, code and test reports are welcome. The [contributing guide](https://github.com/nidohome/.github/blob/main/CONTRIBUTING.md) shows how to start, and you can reach us on [Discord](https://discord.gg/mFAbaxENmp).

## License

[MIT](LICENSE). You may copy, change and share this, also as a base for your own themes.
