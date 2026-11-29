#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT/frontend"
echo "[1/3] Install dependency frontend..."
npm install
echo "[2/3] Build React ke static Spring Boot..."
npm run build
echo "[3/3] Jalankan satu server Spring Boot..."
cd "$ROOT/backend"
mvn spring-boot:run
