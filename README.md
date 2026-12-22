# Nido Themes

Themes ändern das Aussehen aller Nido-Oberflächen im Browser und in der Desktop-App: Verwaltung, Dashboard und Wand-Modus, Photos, Files, Media und die Seiten für Gäste. Jeder Ordner hier ist ein Theme, das der [Nido Server](https://github.com/nidohome/nido-server) mitbringt.

| Theme | Wie es aussieht |
| --- | --- |
| [`tageslicht`](tageslicht/) Tageslicht | Hell, warmes Papier. Dreht das dunkle Grundaussehen ganz um. |
| [`ozean`](ozean/) Ozean | Tiefes Blau mit Türkis. Ändert nur Farben. |
| [`morgenzeitung`](morgenzeitung/) Morgenzeitung | Das Dashboard als Tageszeitung: Navigation als Spalte links, Geräte als Liste, Wetter in der Randspalte. Ordnet alles neu an. |
| [`terminal`](terminal/) Terminal | Grüne Schrift auf Schwarz, eckig, flimmernde Zeilen. Zeigt, wie weit ein Theme gehen darf. |

In Nido stehen die Themes in der Verwaltung unter **Aussehen**. Dort legst du fest, was für alle gilt. Jedes Gerät darf zusätzlich ein eigenes wählen. Ein Theme lässt sich dort auch direkt bauen: mit Farbwählern, freiem CSS, eigenen Bildern und Schriften und einer Vorschau auf der Seite.

## Aufbau

```
mein-theme/
  manifest.json     Name, Kennung, hell oder dunkel, Hauptfarben
  theme.css         das eigentliche Theme
  hintergrund.jpg   beliebig viele Bilder und Schriften
  meine-schrift.woff2
```

`manifest.json`:

```json
{
  "id": "mein-theme",
  "name": "Mein Theme",
  "version": "1.0.0",
  "author": "Mio",
  "description": "Kurz, was es ausmacht.",
  "appearance": "dark",
  "colors": { "bg": "#0b0a0d", "text": "#f6f3ee", "accent": "#ffb367", "card": "#1f1b24" },
  "css": "theme.css",
  "preview": "vorschau.jpg",
  "i18n": { "en": { "name": "My Theme", "description": "Briefly, what makes it special." } }
}
```

- `id`: Kleinbuchstaben, Ziffern, Bindestriche. Der Ordner heißt genauso.
- `appearance`: `dark` oder `light`. Danach richten sich Bedienelemente des Browsers wie Scrollbalken.
- `colors`: für die Vorschau in der Verwaltung und für Apps, die kein CSS nutzen.
- `preview`: optional, ein Bild aus dem Theme. Ohne Bild zeigt Nido die Hauptfarben.
- `i18n`: optional, Name und Beschreibung in anderen Sprachen. Nido zeigt sie, wenn das Gerät auf diese Sprache gestellt ist.
- Bei jeder Änderung die `version` erhöhen, sonst behalten Browser die alte Fassung.

## Was erlaubt ist

Alles, was CSS kann: Farben, Verläufe, Schriften, Abstände, Formen, Schatten, Animationen, eigene Hintergrundbilder, ganze Bereiche ausblenden oder umbauen. Das Theme wird als letzte CSS-Datei geladen und darf deshalb alles überschreiben.

Nicht erlaubt, damit ein fremdes Theme nichts mitlesen oder nach draußen schicken kann:

- JavaScript, auch versteckt (`expression()`, `javascript:`, Code in SVG-Dateien)
- Dateien aus dem Internet: kein `@import`, keine Adressen mit `http://` oder `https://`. Bilder und Schriften gehören ins Theme oder als `data:` direkt ins CSS.
- Andere Dateiarten als CSS, PNG, JPG, WebP, AVIF, GIF, SVG, WOFF2, WOFF, TTF, OTF
- Mehr als 8 MB je Datei oder 25 MB insgesamt

Nido prüft das beim Installieren und sagt, was nicht passt.

## Woran sich ein Theme festhalten kann

**Variablen**, am einfachsten:

| Variable | Wofür |
| --- | --- |
| `--bg` | Hintergrund der Seite |
| `--text`, `--dim`, `--faint` | Schrift, gedämpfte und ganz leise Schrift |
| `--line` | Trennlinien und Rahmen |
| `--card`, `--card-2` | Flächen von Karten und Knöpfen |
| `--accent` | Akzent: Schalter, Hauptknöpfe, Links |
| `--ember`, `--mint`, `--water`, `--violet`, `--danger` | Weitere Farben, zum Beispiel für Zustände |
| `--r`, `--r-s` | Ecken von Karten und Eingabefeldern |
| `--sky-a`, `--sky-b`, `--sky-c` | Farbschein im Hintergrund. Nido stellt ihn nach Tageszeit ein, ein Theme überschreibt ihn mit `!important`. |

**Kennzeichen am `<html>`-Element:**

- `data-app`: welche Oberfläche gerade läuft: `admin`, `dashboard`, `photos`, `files`, `media`, `control`, `tv`, `guest`. Damit gestaltest du jede App einzeln, zum Beispiel `html[data-app="photos"] .card { … }`.
- `data-theme`: Kennung des Themes. `data-appearance`: `dark` oder `light`.

**Bausteine**, die überall vorkommen: `.card`, `.glass`, `.btn` (dazu `.primary`, `.danger`, `.small`), `.icon-btn`, `.input`, `.toggle`, `.chip`, `.badge`, `.sheet`, `.bar`, `.slider`, `.list`, `.row`. Überschriften sind `h1` bis `h3`, die Zierschrift hat die Klasse `.serif`. Der Farbschein im Hintergrund ist `body::before`.

### Dashboard

Das Dashboard (auch auf Wandtablets) ist eine eigene App mit Tailwind. Es folgt denselben Variablen, dazu kommen:

- `html[data-page]`: die offene Seite, zum Beispiel `home`, `rooms`, `devices`, `energy`, `doors`, `settings`.
- Farbstufen: Zu `--accent`, `--ember`, `--mint`, `--water`, `--violet` und den Zuständen `--ok`, `--warn`, `--danger` rechnet Nido die Stufen 50 bis 950 selbst aus. Helle Stufen gehen Richtung Schrift, dunkle Richtung Hintergrund. Einzelne Stufen lassen sich setzen, etwa `--accent-200` oder `--ok-500`.
- `--surface`: Grundton der Glasflächen. `--ink`: was im Dashboard „weiß“ ist, normalerweise `--text`.
- `.nido-sky`: der Himmel im Hintergrund (bewegt, mit Sonne, Mond und Wetter). Für helle Themes dämpfen oder ausblenden.
- Glasflächen: `.lg`, `.liquid-glass`, `.liquid-glass-strong`, `.liquid-glass-pill`. Kleine Überschriften: `.label-caps`.
- Feste Namen für alle Hauptteile: `.nido-add-device-modal`, `.nido-always-on-display`, `.nido-ble-picker-overlay`, `.nido-bottom-dock`, `.nido-connect-screen`, `.nido-connectivity-page`, `.nido-control-center`, `.nido-device-tile`, `.nido-devices-page`, `.nido-dock-area`, `.nido-doors-page`, `.nido-energy-core`, `.nido-energy-page`, `.nido-home-page`, `.nido-internet-card`, `.nido-left-brightness-rail`, `.nido-light-color-control`, `.nido-main`, `.nido-moods-modal`, `.nido-moon-phase-disc`, `.nido-night-overlay`, `.nido-overview-page`, `.nido-pin-modal`, `.nido-ring-dial`, `.nido-ring-panel`, `.nido-room-editor`, `.nido-room-switcher`, `.nido-rooms-page`, `.nido-scanner-modal`, `.nido-security-page`, `.nido-server-add-modal`, `.nido-server-layer`, `.nido-server-panel`, `.nido-settings-page`, `.nido-shell`, `.nido-simple-home`, `.nido-sky`, `.nido-smooth-energy-chart`, `.nido-sun-arc-card`, `.nido-top`, `.nido-top-bar`, `.nido-view-mode-toggle`, `.nido-weather-layer`, `.nido-weather-widget`.

`tageslicht` zeigt, wie ein helles Theme das Dashboard umbaut, `terminal`, wie Schrift und Formen überall mitgehen.

### Anordnung ändern

Ein Theme darf nicht nur Farben ändern, sondern auch, wo etwas steht. Der Trick: Zwischen-Container mit `display: contents` auflösen. Danach sind die Blöcke direkte Kinder eines Grids und lassen sich mit `grid-template-areas` frei anordnen, wie in `morgenzeitung`:

```css
html[data-app="dashboard"] .nido-overview-page {
  display: grid; grid-template-columns: 2fr 1fr;
  grid-template-areas: "hero hero" "rooms weather" "rooms costs" "energy energy";
}
html[data-app="dashboard"] :is(.nido-row, .nido-side) { display: contents; }
html[data-app="dashboard"] .nido-block-rooms { grid-area: rooms; }
```

Blöcke der Übersicht: `.nido-block-hero` (Begrüßung), `.nido-block-weather`, `.nido-block-energy`, `.nido-block-rooms` (Räume und Geräte), `.nido-block-costs`, `.nido-block-shortcuts` (Türen, Kameras), dazu `.nido-moods` (Szenen) und `.nido-tiles` (die Gerätekacheln). Die Zeilen heißen `.nido-row-top` und `.nido-row-bottom`, die rechte Spalte `.nido-side`.

Das Gerüst des Dashboards: `.nido-shell` > `.nido-top` (Kopfzeile), `.nido-main` (Inhalt), `.nido-dock-area` (Navigation). Wer daraus ein Grid macht, kann zum Beispiel das Dock als Spalte an den linken Rand stellen.

## Theme weitergeben

```
node pack.mjs mein-theme
```

macht daraus `mein-theme.nido-theme`. Diese Datei spielt man in Nido unter Aussehen mit **Datei installieren** ein. Themes, die du in Nido baust, speichert der Knopf mit dem Pfeil genauso als Datei.

## Mit einer KI bauen

[`AGENTS.md`](AGENTS.md) beschreibt auf Englisch alles, was eine KI für ein Theme wissen muss. Den fertigen Prompt zum Kopieren gibt es auf der Website unter „Selbst bauen“, er entsteht aus dieser Datei.

## Mitliefern

Ein neuer Ordner hier wird beim nächsten Start des Servers zum mitgelieferten Theme. Zum Entwickeln muss dieses Repo neben `nido-server` liegen.

## Lizenz

[MIT](LICENSE). Kopieren, ändern und weitergeben ist erlaubt, auch als Grundlage für eigene Themes.
