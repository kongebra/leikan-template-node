#!/usr/bin/env bash
# Sjekker at verktøyene TrønderLeikan trenger er på plass, og kjører npm install.
# Grønn linje = ok, rød linje = mangler (med lenke), gul linje = anbefalt men ikke påkrevd.
# Exit-kode 1 hvis noe påkrevd mangler.

set -u
cd "$(dirname "$0")"

GREEN=$'\033[32m'; RED=$'\033[31m'; YELLOW=$'\033[33m'; BOLD=$'\033[1m'; RESET=$'\033[0m'
missing=0

ok()   { printf '%s[OK]%s %s\n' "$GREEN" "$RESET" "$1"; }
fail() { printf '%s[MANGLER]%s %s\n   -> %s\n' "$RED" "$RESET" "$1" "$2"; missing=1; }
warn() { printf '%s[ANBEFALT]%s %s\n   -> %s\n' "$YELLOW" "$RESET" "$1" "$2"; }

printf '%sTrønderLeikan - sjekk av utviklingsmiljø%s\n\n' "$BOLD" "$RESET"

# Node.js 26+ og npm. Hele stacken kjøres med npm
node_ok=0
if command -v node >/dev/null 2>&1 && command -v npm >/dev/null 2>&1 && [ "$(node -p 'process.versions.node.split(".")[0]')" -ge 26 ]; then
  node_ok=1
  ok "Node.js $(node --version), npm $(npm --version 2>/dev/null)"
else
  fail "Node.js 26 eller nyere med npm mangler" "https://nodejs.org/en/download (LTS)"
fi

# Git
if command -v git >/dev/null 2>&1; then
  ok "$(git --version)"
else
  fail "Git mangler" "https://git-scm.com/downloads"
fi

# GitHub CLI er anbefalt til issues og PR-er i workshopen. GitHub MCP eller nettleseren er alternativer
if command -v gh >/dev/null 2>&1; then
  if gh auth status >/dev/null 2>&1; then
    ok "GitHub CLI innlogget"
  else
    warn "GitHub CLI finnes men er ikke innlogget" "Kjør: gh auth login, eller bruk GitHub MCP/nettleseren"
  fi
else
  warn "GitHub CLI mangler (anbefalt, GitHub MCP eller nettleseren er alternativer)" "https://cli.github.com/"
fi

# Agent-harness. Claude Code er default i workshopen, men andre er lov
# 2.1.281 er første versjon som leser AGENTS.md i alle sesjoner, også med telemetri av
claude_min="2.1.281"
if command -v claude >/dev/null 2>&1; then
  claude_version=$(claude --version 2>/dev/null | head -1 | grep -oE '[0-9]+\.[0-9]+\.[0-9]+' | head -1)
  if [ -n "$claude_version" ] && [ "$(printf '%s\n%s\n' "$claude_min" "$claude_version" | sort -V | head -1)" = "$claude_min" ]; then
    ok "Claude Code $claude_version"
  else
    warn "Claude Code ${claude_version:-ukjent versjon} er eldre enn $claude_min og leser kanskje ikke AGENTS.md" "Kjør: claude update"
  fi
else
  warn "Claude Code mangler. Bruker du en annen harness er det greit" "https://code.claude.com/docs/en/quickstart"
fi

# Avhengigheter for hele monorepoet
if [ "$node_ok" -eq 1 ]; then
  if npm install >/dev/null 2>&1; then
    ok "npm install"
  else
    fail "npm install feilet" "Kjør: npm install, og se feilmeldingen"
  fi
fi

echo
if [ "$missing" -ne 0 ]; then
  printf '%sNoe mangler. Installer det som er rødt og kjør scriptet igjen.%s\n' "$RED" "$RESET"
  exit 1
fi

printf '%sAlt påkrevd er på plass.%s\n\n' "$GREEN" "$RESET"
cat <<'NEXT'
Neste steg:

  npm run dev

API-et og frontend starter sammen. Databasen migreres og fylles med demodata ved første oppstart.

  Frontend:  http://localhost:3000
  API:       http://localhost:5080/api/v1
  Admin:     http://localhost:3000/admin
  Bruker:    admin@leikan.local
  Passord:   Password1!
NEXT
