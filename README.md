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

## Deployment

`.github/workflows/pages.yml` builds and smoke-tests every pull request, and deploys
`main` to GitHub Pages. The repository's Pages source must be set to **GitHub Actions**.
