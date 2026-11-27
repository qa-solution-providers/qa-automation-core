#!/bin/bash
set -e

PROJECT_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$PROJECT_ROOT"

NODE_VERSION=$(cat .nvmrc)
NPM_VERSION=$(cat .npm-version)

# Load NVM
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"

if [ -s "$NVM_DIR/nvm.sh" ]; then
  source "$NVM_DIR/nvm.sh"
else
  echo "ERROR: Install NVM first."
  exit 1
fi

# Install and activate pinned Node version
nvm install "$NODE_VERSION"
nvm use "$NODE_VERSION"

# Install pinned npm version under NVM
if [ "$(npm -v)" != "$NPM_VERSION" ]; then
  npm install --global "npm@$NPM_VERSION"
fi

# Verify versions
echo "Node: $(node -v)"
echo "npm:  $(npm -v)"

# Install project dependencies
npm ci

# Install Playwright browsers
npx playwright install chromium webkit

# Create environment file if missing
if [ ! -f .env ]; then
  cp .env.example .env
fi

echo "Framework setup completed!"