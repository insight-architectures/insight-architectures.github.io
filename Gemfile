source "https://rubygems.org"

ruby "~> 3.4.0"

# The site is built by GitHub Actions, not the legacy GitHub Pages gem.
gem "jekyll", "~> 4.4.1"

group :jekyll_plugins do
  gem "jekyll-seo-tag", "~> 2.9"            # Meta tags, Open Graph, structured data
  gem "jekyll-sitemap", "~> 1.4"            # sitemap.xml
  gem "jekyll-redirect-from", "~> 0.16"     # Redirects for moved pages (/team/ → /about/)
end

# Windows and JRuby do not include zoneinfo files.
platforms :windows, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end

# Performance-booster for watching directories on Windows
gem "wdm", "~> 0.2", platforms: [:windows]
