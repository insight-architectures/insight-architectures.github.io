# Social preview images

`og-default.html` is the source of `assets/images/social/og-default.png`, the image shown when a
page is shared (Open Graph and Twitter cards; set as the site-wide `image` in `_config.yml`).

To re-render it after a change, open the HTML file in a Chromium browser at 1200×630, or run
headless Chrome or Edge from the repository root:

```sh
chrome --headless=new --hide-scrollbars --window-size=1200,630 \
  --screenshot=assets/images/social/og-default.png docs/social-preview/og-default.html
```
