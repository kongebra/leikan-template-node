#Requires -Version 7
# Sjekker at verktøyene TrønderLeikan trenger er på plass, og kjører npm install.
# Grønn linje = ok, rød linje = mangler (med lenke), gul linje = anbefalt men ikke påkrevd.
# Exit-kode 1 hvis noe påkrevd mangler.
#
# Kjør slik hvis Windows nekter å kjøre script:
#   pwsh -ExecutionPolicy Bypass -File .\bootstrap.ps1

$ErrorActionPreference = "SilentlyContinue"
Set-Location $PSScriptRoot
$script:missing = $false

function Ok($text)          { Write-Host "[OK] " -ForegroundColor Green -NoNewline; Write-Host $text }
function Fail($text, $hint) { Write-Host "[MANGLER] " -ForegroundColor Red -NoNewline; Write-Host $text; Write-Host "   -> $hint"; $script:missing = $true }
function Warn($text, $hint) { Write-Host "[ANBEFALT] " -ForegroundColor Yellow -NoNewline; Write-Host $text; Write-Host "   -> $hint" }
function Has($cmd)          { return [bool](Get-Command $cmd -ErrorAction SilentlyContinue) }
# Kjører en kommando stille og returnerer true hvis exit-koden er 0
function Succeeds([scriptblock]$cmd) { & $cmd *> $null; return $LASTEXITCODE -eq 0 }

Write-Host "TrønderLeikan - sjekk av utviklingsmiljø" -ForegroundColor White
Write-Host ""

# Node.js 26+ og npm. Hele stacken kjøres med npm
$nodeMajor = if (Has node) { [int](node -p 'process.versions.node.split(".")[0]' 2>$null) } else { 0 }
$nodeOk = $nodeMajor -ge 26 -and (Has npm)
if ($nodeOk) { Ok "Node.js $(node --version), npm $(npm --version 2>$null)" }
else { Fail "Node.js 26 eller nyere med npm mangler" "https://nodejs.org/en/download (LTS)" }

# Git
if (Has git) { Ok "$(git --version)" }
else { Fail "Git mangler" "https://git-scm.com/downloads" }

# GitHub CLI er anbefalt til issues og PR-er i workshopen. GitHub MCP eller nettleseren er alternativer
if (Has gh) {
    if (Succeeds { gh auth status }) { Ok "GitHub CLI innlogget" }
    else { Warn "GitHub CLI finnes men er ikke innlogget" "Kjør: gh auth login, eller bruk GitHub MCP/nettleseren" }
}
else { Warn "GitHub CLI mangler (anbefalt, GitHub MCP eller nettleseren er alternativer)" "https://cli.github.com/" }

# Agent-harness. Claude Code er default i workshopen, men andre er lov
# 2.1.281 er første versjon som leser AGENTS.md i alle sesjoner, også med telemetri av
$claudeMin = [version]'2.1.281'
if (Has claude) {
    $claudeVersion = if ((claude --version 2>$null | Select-Object -First 1) -match '(\d+\.\d+\.\d+)') { [version]$Matches[1] } else { $null }
    if ($claudeVersion -and $claudeVersion -ge $claudeMin) { Ok "Claude Code $claudeVersion" }
    else { Warn "Claude Code $(if ($claudeVersion) { $claudeVersion } else { 'ukjent versjon' }) er eldre enn $claudeMin og leser kanskje ikke AGENTS.md" "Kjør: claude update" }
}
else { Warn "Claude Code mangler. Bruker du en annen harness er det greit" "https://code.claude.com/docs/en/quickstart" }

# Avhengigheter for hele monorepoet
if ($nodeOk) {
    if (Succeeds { npm install }) { Ok "npm install" }
    else { Fail "npm install feilet" "Kjør: npm install, og se feilmeldingen" }
}

Write-Host ""
if ($script:missing) {
    Write-Host "Noe mangler. Installer det som er rødt og kjør scriptet igjen." -ForegroundColor Red
    exit 1
}

Write-Host "Alt påkrevd er på plass." -ForegroundColor Green
Write-Host ""
Write-Host @"
Neste steg:

  npm run dev

API-et og frontend starter sammen. Databasen migreres og fylles med demodata ved første oppstart.

  Frontend:  http://localhost:3000
  API:       http://localhost:5080/api/v1
  Admin:     http://localhost:3000/admin
  Bruker:    admin@leikan.local
  Passord:   Password1!
"@
exit 0
