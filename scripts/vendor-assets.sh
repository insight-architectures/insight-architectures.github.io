#!/usr/bin/env bash
# Refreshes the third-party files served from assets/lib and assets/fonts. Run from the
# repository root:
#
#   scripts/vendor-assets.sh <bootstrap-version> <plex-sans-version> <plex-mono-version>
#
# Bootstrap goes in a versioned folder; afterwards update the paths in _includes/head.html
# and _includes/scripts.html and delete the old folder.
#
# IBM Plex Sans and IBM Plex Mono are licensed under the SIL Open Font License 1.1, which
# allows self-hosting. Only the Latin subset of the weights the site uses is copied.
set -euo pipefail

bootstrap_version="${1:?bootstrap version, e.g. 5.3.8}"
sans_version="${2:?@fontsource/ibm-plex-sans version, e.g. 5.3.1}"
mono_version="${3:?@fontsource/ibm-plex-mono version, e.g. 5.3.2}"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

(cd "$work" && npm pack --silent "bootstrap@$bootstrap_version" \
  "@fontsource/ibm-plex-sans@$sans_version" "@fontsource/ibm-plex-mono@$mono_version" >/dev/null)

bootstrap_dir="assets/lib/bootstrap-$bootstrap_version"
mkdir -p "$bootstrap_dir"
tar -xzf "$work/bootstrap-$bootstrap_version.tgz" -C "$work" package/dist/css/bootstrap.min.css package/dist/js/bootstrap.bundle.min.js
cp "$work/package/dist/css/bootstrap.min.css" "$work/package/dist/js/bootstrap.bundle.min.js" "$bootstrap_dir/"
rm -rf "$work/package"

mkdir -p "$work/sans" "$work/mono"
tar -xzf "$work/fontsource-ibm-plex-sans-$sans_version.tgz" -C "$work/sans"
tar -xzf "$work/fontsource-ibm-plex-mono-$mono_version.tgz" -C "$work/mono"

fonts="assets/fonts/ibm-plex"
mkdir -p "$fonts"
for weight in 400 500 600 700; do
  cp "$work/sans/package/files/ibm-plex-sans-latin-$weight-normal.woff2" "$fonts/"
done
cp "$work/sans/package/files/ibm-plex-sans-latin-400-italic.woff2" "$fonts/"
cp "$work/mono/package/files/ibm-plex-mono-latin-500-normal.woff2" "$fonts/"
cp "$work/sans/package/LICENSE" "$fonts/LICENSE"
