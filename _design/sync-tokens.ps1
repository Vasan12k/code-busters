# Copies the design-system masters into each standalone project folder.
# Usage (from anywhere):  pwsh portfolio/_design/sync-tokens.ps1
$ErrorActionPreference = 'Stop'
$design = Split-Path -Parent $MyInvocation.MyCommand.Path
$root = Split-Path -Parent $design
$projects = @('hub', 'abishake', 'prabhagaran', 'srinivasan')
$files = @('tokens.css', 'styles.css', 'app.js')
$brandFiles = @('forge3-mark.png', 'forge3-logo.png', 'favicon.png', 'apple-touch-icon.png')
$avatarFiles = @('avatar-abishake.jpg', 'avatar-prabhagaran.jpg', 'avatar-srinivasan.jpg')

foreach ($project in $projects) {
    $dest = Join-Path $root $project
    if (-not (Test-Path $dest)) { New-Item -ItemType Directory -Path $dest | Out-Null }
    foreach ($file in $files) {
        $src = Join-Path $design $file
        if (-not (Test-Path $src)) { throw "Missing master file: $src" }
        Copy-Item -Path $src -Destination (Join-Path $dest $file) -Force
    }
    foreach ($file in $brandFiles) {
        $src = Join-Path (Join-Path $design 'brand') $file
        if (-not (Test-Path $src)) { throw "Missing brand asset: $src" }
        Copy-Item -Path $src -Destination (Join-Path $dest $file) -Force
    }
    foreach ($file in $avatarFiles) {
        $src = Join-Path (Join-Path $design 'avatars') $file
        if (-not (Test-Path $src)) { throw "Missing avatar asset: $src" }
        Copy-Item -Path $src -Destination (Join-Path $dest $file) -Force
    }
    Write-Host "Synced -> $project"
}
