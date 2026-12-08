# Insight Architectures

Source of [www.insightarchitectures.com](https://www.insightarchitectures.com), a Jekyll site
published to GitHub Pages by GitHub Actions.

## Local development

Open the repository in the dev container, or use Ruby 3.4 and Bundler 4 directly:

```sh
bundle install
./serve.sh
```

Open `http://localhost:4000`.

## Validation

```sh
bundle exec jekyll build --trace
bundle exec jekyll doctor
bundle exec ruby scripts/check-site.rb
```

The smoke test serves the generated site on an ephemeral loopback port, checks the main
pages (heading, title, canonical URL, sitemap entry) and follows every local reference in
the generated HTML and CSS and the web manifest icons.

## Design

The visual system is documented in [`docs/design_language.md`](docs/design_language.md) and
implemented in `assets/css/ia-theme.css` (tokens) and `assets/css/main.css` (components).

Bootstrap and the IBM Plex fonts are served from the site itself. To update them, run
`scripts/vendor-assets.sh <bootstrap-version> <plex-sans-version> <plex-mono-version>` and update
the paths in `_includes/head.html` and `_includes/scripts.html`.

The social preview image is rendered from `docs/social-preview/og-default.html`; see the
README in that folder.

## Analytics

The site uses PostHog (EU cloud), loaded by `assets/js/analytics.js` from a pinned copy of
posthog-js in `assets/lib`. Until a visitor accepts the cookie banner, PostHog keeps its state in
memory only: page views are counted, but nothing is stored in the browser. Clicks on elements with
a `data-track="<name>"` attribute are sent as `cta_clicked` events.

`assets/js/analytics-config.js` is `null` in the repository, so local and pull request builds load
no analytics. The deploy job fills it in from the `POSTHOG_PUBLIC_KEY` and `POSTHOG_API_URL`
Actions variables.

## Deployment

`.github/workflows/pages.yml` builds and smoke-tests every pull request, and deploys
`main` to GitHub Pages. The repository's Pages source must be set to **GitHub Actions**.
