# UX Access Toolkit

A browser-based toolkit for designers and developers to run a few useful first-pass accessibility checks.

**Status:** Early MVP · **License:** MIT

## Features

- Calculate the contrast ratio between foreground and background colours.
- Check text contrast against WCAG 2.2 AA and AAA thresholds for normal and large text.
- Preview sample text with the selected colours.
- Review an eight-point manual accessibility checklist covering keyboard use, focus, labels, headings, images, colour, motion, and zoom/reflow.
- Works in the browser without an account, backend, or build step.

## Run locally

No dependencies or build tools are required.

1. Clone or download this repository.
2. Open `index.html` in a modern browser.

Alternatively, start a local server from this directory:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Project structure

```
ux-access-toolkit/
├── index.html
├── styles.css
├── script.js
├── LICENSE
└── README.md
```

## Accessibility and scope

The contrast calculator uses the WCAG relative-luminance and contrast-ratio formula for sRGB colours. It reports the text contrast thresholds:

| Level | Normal text | Large text |
|---|---:|---:|
| WCAG AA | 4.5:1 | 3:1 |
| WCAG AAA | 7:1 | 4.5:1 |

For this tool, large text means at least 18 pt regular or 14 pt bold.

This is a learning aid, not a formal WCAG conformance audit or certification. A passing colour ratio does not guarantee an accessible interface. The tool does not automatically assess semantics, screen-reader behaviour, images of text, non-text contrast, focus appearance, or every WCAG success criterion. Test finished experiences with keyboard, assistive technology, and people with disabilities.

## Contributing

Contributions are welcome. Please open an issue to discuss substantial changes before submitting a pull request. Explain the user impact, keep changes focused, and include manual test steps.

## License

Released under the MIT License. See [LICENSE](LICENSE).
