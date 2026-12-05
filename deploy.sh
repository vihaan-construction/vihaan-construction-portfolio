#!/usr/bin/env bash
set -e

MSG="${1:-Update portfolio}"

echo "Preparing clean single-commit deploy..."
git checkout --orphan fresh_main
git add -A
git commit -m "$MSG"
git branch -D main
git branch -m main

echo "Pushing to GitHub..."
git push -f origin main

echo "Done! Your live portfolio will update in ~30-60 seconds:"
echo "https://vihaan-construction.github.io/vihaan-construction-portfolio/"
