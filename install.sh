#!/usr/bin/env bash
# install.sh — Claude skills installer for macOS / Linux
#
# Usage:
#   ./install.sh                    # install all skills
#   ./install.sh school-graduation-ppt   # install a specific skill

set -e

SKILLS_DIR="${HOME}/.claude/skills"
REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

install_skill() {
  local skill="$1"
  local src="${REPO_DIR}/${skill}"
  local dst="${SKILLS_DIR}/${skill}"

  if [ ! -d "$src" ]; then
    echo "Error: skill '${skill}' not found in this repository." >&2
    exit 1
  fi

  mkdir -p "$SKILLS_DIR"

  if [ -d "$dst" ]; then
    read -r -p "Skill '${skill}' already exists. Overwrite? [y/N] " confirm
    if [[ "$confirm" != "y" && "$confirm" != "Y" ]]; then
      echo "Skipped '${skill}'."
      return
    fi
    rm -rf "$dst"
  fi

  cp -r "$src" "$dst"
  echo "Installed: ${skill} → ${dst}"
}

# Collect skills to install
if [ $# -eq 0 ]; then
  # Install all skill directories (those containing SKILL.md)
  skills=()
  for dir in "${REPO_DIR}"/*/; do
    if [ -f "${dir}SKILL.md" ]; then
      skills+=("$(basename "$dir")")
    fi
  done
  if [ ${#skills[@]} -eq 0 ]; then
    echo "No skills found in repository."
    exit 0
  fi
else
  skills=("$@")
fi

for skill in "${skills[@]}"; do
  install_skill "$skill"
done

echo ""
echo "Done. Restart Claude Code to load new skills."
