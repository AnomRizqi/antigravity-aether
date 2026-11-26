<#
  Aether Workbench — Windows Deployment Bootstrapper
  Copyright 2026 nomskii | SPDX-License-Identifier: Apache-2.0

  Quick Launch:
    irm https://raw.githubusercontent.com/AnomRizqi/antigravity-aether/main/setup/bootstrap.ps1 | iex
#>
param(
  [ValidateSet('deploy', 'revert', 'inspect', 'check', 'state', 'catalog')]
  [string]$Command = $(if ($env:AETHER_CMD) { $env:AETHER_CMD } else { 'deploy' }),

  [string]$Target = $(if ($env:ANTIGRAVITY_APP_PATH) { $env:ANTIGRAVITY_APP_PATH } else { '' }),

  [string]$Branch = $(if ($env:AETHER_BRANCH) { $env:AETHER_BRANCH } else { 'main' })
)

$ErrorActionPreference = 'Stop'
$Upstream = "https://raw.githubusercontent.com/AnomRizqi/antigravity-aether/$Branch"
$Artifacts = @(
  'bin/aether-cli.cjs',
  'build/workbench-preload.bundle.js',
  'build/host-daemon.bundle.js'
)

Write-Host ""
Write-Host "  ╔══════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "  ║   AETHER WORKBENCH FOR ANTIGRAVITY  ·  by nomskii    ║" -ForegroundColor Cyan
Write-Host "  ╚══════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  throw "Node.js >= 18.0 is required. Install via: winget install OpenJS.NodeJS.LTS"
}

$localRoot = if ($PSScriptRoot) { Split-Path -Parent $PSScriptRoot } else { $null }
$stageDir = $null

if ($localRoot -and (Test-Path (Join-Path $localRoot 'bin/aether-cli.cjs'))) {
  $runRoot = $localRoot
} else {
  $stageDir = Join-Path ([System.IO.Path]::GetTempPath()) ("nomskii-aether-" + [guid]::NewGuid().ToString('N'))
  New-Item -ItemType Directory -Path (Join-Path $stageDir 'bin'), (Join-Path $stageDir 'build') -Force | Out-Null
  $runRoot = $stageDir

  Write-Host "  [•] Fetching precompiled bundles ($Branch)..." -ForegroundColor DarkCyan
  foreach ($item in $Artifacts) {
    $out = Join-Path $runRoot ($item -replace '/', [IO.Path]::DirectorySeparatorChar)
    Invoke-WebRequest -Uri "$Upstream/$item" -OutFile $out -UseBasicParsing
  }
}

try {
  $cli = Join-Path $runRoot 'bin/aether-cli.cjs'
  $invokeArgs = @($cli, $Command)
  if ($Target) { $invokeArgs += $Target }

  & node @invokeArgs
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
} finally {
  if ($stageDir -and (Test-Path $stageDir)) {
    Remove-Item -Path $stageDir -Recurse -Force -ErrorAction SilentlyContinue
  }
}
