# Wager Calculator

**This project is obsolete. It has moved to [howsure.org](https://howsure.org/)**, which has the
same calculator, and also accounts, saved wagers and private predictions.

Its source code is at [github.com/omarkohl/howsure.org](https://github.com/omarkohl/howsure.org).

## What is left here

The old address [w.ratfr.de](https://w.ratfr.de) redirects to howsure.org and keeps the part of the
link after `#`, so old shared links still work. It will stay online until at least the end of 2027.

- `site/index.html`: tells visitors about the move and redirects them after a 30 second countdown
- `site/sw.js`: removes the service worker and cache of the old app

GitHub Actions publishes `site/` to GitHub Pages on each push to `main`. There is nothing to build.

The source of the old calculator is in the version history, up to commit `3503a86`.

## License

MIT, see [LICENSE](LICENSE).

## Attribution

Icon by [Freepik](https://www.freepik.com/icon/handshake_1006657).
