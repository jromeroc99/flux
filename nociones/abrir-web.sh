#!/usr/bin/env bash
# Abre el curso en el navegador. Uso: ./abrir-web.sh [número de lección]
set -euo pipefail

web="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/web"
pagina="$web/index.html"

if [[ $# -gt 0 ]]; then
    if [[ ! $1 =~ ^[0-9]{1,2}$ ]]; then
        echo "Uso: $0 [número de lección]" >&2
        exit 1
    fi
    pagina="$(compgen -G "$web/$(printf '%02d' "$((10#$1))")-*.html" || true)"
    if [[ -z $pagina ]]; then
        echo "No existe la lección $1" >&2
        exit 1
    fi
fi

if command -v wslpath >/dev/null && command -v explorer.exe >/dev/null; then
    # explorer.exe devuelve un código de error aunque abra bien la página
    explorer.exe "$(wslpath -w "$pagina")" || true
else
    xdg-open "$pagina"
fi
