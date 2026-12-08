#!/bin/bash
set -e

cd "$(dirname "$0")"
bundle exec jekyll serve --host 0.0.0.0 --port 4000 --livereload --livereload-port 35729 --force_polling "$@"
