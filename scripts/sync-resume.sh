#!/usr/bin/env bash
set -eu
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
name=Rushendra-Resume.pdf
source_url=$(node --input-type=module -e "import {resume} from './src/content.js'; console.log(resume)")
download() {
  curl -fsSL --proto '=https' --max-time 35 --retry 2 --max-filesize 10000000 "$1" -o "$2" &&
    test "$(head -c5 "$2")" = '%PDF-' && tail -c 1024 "$2" | grep -aq '%%EOF'
}
if download "$source_url" "$work/current"; then
  if [ "${GITHUB_EVENT_NAME:-}" = schedule ] &&
      download "https://rushi-3333.github.io/Rushi-Protfolio/$name" "$work/live" &&
      cmp -s "$work/current" "$work/live"; then
    echo "publish=false" >> "$GITHUB_OUTPUT"
    exit 0
  fi
  cp "$work/current" "public/$name"
elif [ "${GITHUB_EVENT_NAME:-}" = schedule ]; then
  echo 'Google PDF unavailable. Keeping the deployed copy.' >&2
  exit 1
else
  echo 'Using the last available PDF.'
  if download "https://rushi-3333.github.io/Rushi-Protfolio/$name" "$work/live"; then
    cp "$work/live" "public/$name"
  fi
fi
echo "publish=true" >> "$GITHUB_OUTPUT"
