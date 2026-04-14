## Metadata
name: LandingPage Project
description: Standalone project folder for a new landing page build under webcraft4. Use this as the root for project-specific setup, source files, and workflow artifacts.

# LandingPage

Standalone single-page conversion landing page under `project/`.

## Purpose

Use this folder for the luxury-light conversion page targeting Hong Kong diamond shoppers coming from Instagram.

## Files

- `index.html`
  Single landing page shell.
- `styles.css`
  Premium light-theme layout and responsive styling.
- `script.js`
  Loads the CTA copy from `src/CTA` and wires WhatsApp links.
- `src/`
  Raw project assets, including the CTA text file and source video.
- `.impeccable.md`
  Project design context.

## Run

Serve the folder locally from `project/LandingPage/`, for example:

```bash
python3 -m http.server 4321
```
