# Lyrics Display

A minimal, keyboard-accessible web app that displays song lyrics one line at a time.

## Features

- **Line-by-line display** — each lyric line is shown individually with a smooth slide-fade transition
- **Playback controls** — Play/Pause auto-advances lines every 2 seconds; Prev/Next navigate manually
- **Progress tracking** — "Line X of Y" label and an animated progress bar
- **Keyboard shortcuts** — fully usable without a mouse
- **Accessible** — `aria-live` regions announce each new line to screen readers
- **Responsive** — adapts to mobile screens down to 320px wide
- **No dependencies** — plain HTML, CSS, and JavaScript

## Keyboard Shortcuts

| Key         | Action        |
|-------------|---------------|
| `Space`     | Play / Pause  |
| `←`         | Previous line |
| `→`         | Next line     |

## File Structure

```
lyrics-display/
├── index.html   # Markup and structure
├── style.css    # All styles, variables, and responsive rules
├── app.js       # Playback logic, UI updates, keyboard handling
├── lyrics.txt   # Source lyrics (reference copy)
└── README.md
```

## Usage

Open `index.html` in any browser — no build step or server required.

To use different lyrics, edit the template literal at the top of `app.js`. Blank lines in the source are rendered as a `♪` spacer.
