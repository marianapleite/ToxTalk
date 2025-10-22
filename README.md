ToxTalk
=====

A lightweight, static website for a podcast with chapters and active substance pages.

Getting started
---------------

- Open `index.html` in your browser (double‑click on Windows) — no build step needed.
- Place your audio files in `public/` and add a `<source>` inside the `<audio>` tag on the Home page in `app.js` or `index.html`.
- The site uses hash routing: `#/` for Home and `#/metamizol` for the Metamizol page.

Customize colors
----------------

The color palette is defined as CSS variables in `styles.css`:

- FDF3D3, FEE3EC, F9B2BC, FFBE98, D3EDC5, C2DAD6, 9CCFCE

Project structure
-----------------

```
public/           # assets like logo.png and audio files
index.html        # shell with sidebar and root outlet
styles.css        # styles and color theme
app.js            # router, pages, podcast player with chapters
```

Adding chapters
---------------

Edit `getSampleChapters()` in `app.js` or replace it with a dynamic loader. Each chapter has a title and a start time in seconds.

