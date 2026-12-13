#!/usr/bin/env bash
set -Eeuo pipefail

# Fetches the exact, unmodified image binaries already referenced by the public portfolio.
# It does not download the edited Cyber Security 101 certificate image.
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEST="$ROOT/assets/downloads"
RAW="https://raw.githubusercontent.com/mohammad-alshiekh/portfolio/main/assets"
mkdir -p "$DEST"

fetch() {
  local source="$1"
  local target="$2"
  local tmp="$target.part"
  printf '  %-38s ' "$(basename "$target")"
  if command -v curl >/dev/null 2>&1; then
    curl --fail --location --silent --show-error --retry 2 "$source" --output "$tmp"
  elif command -v wget >/dev/null 2>&1; then
    wget --quiet --tries=3 --output-document="$tmp" "$source"
  else
    echo 'curl or wget is required.' >&2
    exit 1
  fi
  if [[ ! -s "$tmp" ]]; then
    rm -f "$tmp"
    echo 'FAILED (empty response)' >&2
    return 1
  fi
  mv "$tmp" "$target"
  echo 'downloaded'
}

printf '\nDownloading original application images and icons...\n'
fetch "$RAW/toys101-icon.png" "$DEST/toys101-icon.png"
fetch "$RAW/toys101-shot-2.webp" "$DEST/toys101-shot-2.webp"
fetch "$RAW/sakba-icon.png" "$DEST/sakba-icon.png"
fetch "$RAW/sakba-shot-2.webp" "$DEST/sakba-shot-2.webp"
fetch "$RAW/cryomain-icon.jpg" "$DEST/cryomain-icon.jpg"
fetch "$RAW/cryomain-shot-2.png" "$DEST/cryomain-shot-2.png"

printf '\nDownloading original credential and employment-document scans...\n'
fetch "$RAW/certificates/hcia-scs-attendance.webp" "$DEST/hcia-scs-attendance.webp"
fetch "$RAW/certificates/layer-experience-en.webp" "$DEST/layer-experience-en.webp"
fetch "$RAW/certificates/layer-recommendation.webp" "$DEST/layer-recommendation.webp"
fetch "$RAW/certificates/layer-appreciation.webp" "$DEST/layer-appreciation.webp"

printf '\nDownloading the official TryHackMe Pre Security PDF...\n'
fetch "https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-DMJFVKL4IC.pdf" "$DEST/tryhackme-pre-security.pdf"

printf '\nAsset sync complete. Original scans are stored in: %s\n' "$DEST"
printf 'The included Pre Security PNG is the original image supplied in this conversation.\n'
printf 'No modified Cyber Security 101 certificate is downloaded or displayed as a credential.\n\n'
