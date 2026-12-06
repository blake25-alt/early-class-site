# Early Morning Classes Site Starter

## Start editing

Open `docs/index.html` in a browser. The compiled CSS is already included.
Replace the placeholder text, then put your own graphics in `docs/assets/`.
The layout includes an introduction, two mock ad placements, three research
cards, registration advice, and sources. The only JavaScript is the mobile
navigation.

If you add or change Tailwind classes or edit `src/input.css`, run these
commands in this folder:

```sh
npm ci
npm run watch
```

Refresh the page after changes. Use `npm run build` to produce the minified
stylesheet before committing. Commit `docs/styles.css` so GitHub Pages can
serve it directly.

## Publish on GitHub Pages

1. Put the contents of this folder, including the `docs` folder, at the root
   of your GitHub repo and push to `main`.
2. Open **Settings → Pages** and select **Deploy from a branch**.
3. Choose **main** and **/docs**, then save.
4. Open the published URL in a private window and check the page and source
   links before submitting.

Keep site asset paths relative (for example, `./assets/alarm-ad.svg`) so they
work both locally and under the repository name on GitHub Pages.
