# install.ps1 — Claude skills installer for Windows
#
# Usage:
#   .\install.ps1                         # install all skills
#   .\install.ps1 school-graduation-ppt  # install a specific skill

param(
  [string[]]$Skills = @()
)

$SkillsDir = Join-Path $env:USERPROFILE ".claude\skills"
$RepoDir   = $PSScriptRoot

function Install-Skill {
  param([string]$Skill)

  $src = Join-Path $RepoDir $Skill
  $dst = Join-Path $SkillsDir $Skill

  if (-not (Test-Path $src)) {
    Write-Error "Skill '$Skill' not found in this repository."
    exit 1
  }

  if (-not (Test-Path $SkillsDir)) {
    New-Item -ItemType Directory -Path $SkillsDir -Force | Out-Null
  }

  if (Test-Path $dst) {
    $confirm = Read-Host "Skill '$Skill' already exists. Overwrite? [y/N]"
    if ($confirm -ne 'y' -and $confirm -ne 'Y') {
      Write-Host "Skipped '$Skill'."
      return
    }
    Remove-Item -Recurse -Force $dst
  }

  Copy-Item -Recurse $src $dst
  Write-Host "Installed: $Skill -> $dst"
}

# Collect skills to install
if ($Skills.Count -eq 0) {
  $Skills = Get-ChildItem -Path $RepoDir -Directory |
    Where-Object { Test-Path (Join-Path $_.FullName "SKILL.md") } |
    ForEach-Object { $_.Name }

  if ($Skills.Count -eq 0) {
    Write-Host "No skills found in repository."
    exit 0
  }
}

foreach ($skill in $Skills) {
  Install-Skill -Skill $skill
}

Write-Host ""
Write-Host "Done. Restart Claude Code to load new skills."
