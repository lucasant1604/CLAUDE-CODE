#!/usr/bin/env bash
# Publica o site institucional da EvooPay no servidor.
#
#   sudo ./instalar.sh evoopay-site-estatico.tar.gz
#
# Faz deploy atomico: extrai numa release nova, so troca o symlink no fim.
# Nada sai do ar se algo falhar, e o rollback e uma linha (ver o final).

set -euo pipefail

TARBALL="${1:-}"
BASE="/var/www/evoopay-site"
RELEASE="$BASE/releases/$(date +%Y%m%d-%H%M%S)"
CONF_SRC="$(dirname "$0")/nginx/evoopay.io.conf"
CONF_DST="/etc/nginx/sites-available/evoopay.io"

die() { echo "ERRO: $*" >&2; exit 1; }
ok()  { echo "  ok  $*"; }

[ -n "$TARBALL" ] || die "uso: sudo $0 <tarball.tar.gz>"
[ -f "$TARBALL" ] || die "nao achei o arquivo: $TARBALL"
[ "$(id -u)" = "0" ] || die "rode com sudo"
command -v nginx >/dev/null || die "nginx nao encontrado"

echo "==> 1/6  Extraindo o site"
mkdir -p "$RELEASE"
tar -xzf "$TARBALL" -C "$RELEASE" --strip-components=1
[ -f "$RELEASE/index.html" ] || die "o tarball nao tem index.html na raiz"
ok "$(find "$RELEASE" -type f | wc -l) arquivos em $RELEASE"

echo "==> 2/6  Ajustando permissoes"
WWW_USER="$(ps -o user= -C nginx 2>/dev/null | grep -v '^root' | head -1 || true)"
WWW_USER="${WWW_USER:-www-data}"
id "$WWW_USER" >/dev/null 2>&1 || WWW_USER="nginx"
chown -R "$WWW_USER":"$WWW_USER" "$RELEASE" 2>/dev/null || chown -R root:root "$RELEASE"
find "$RELEASE" -type d -exec chmod 755 {} +
find "$RELEASE" -type f -exec chmod 644 {} +
ok "dono: $WWW_USER"

echo "==> 3/6  Salvando a configuracao atual do nginx"
if [ -f "$CONF_DST" ]; then
  cp -a "$CONF_DST" "$CONF_DST.bak-$(date +%Y%m%d-%H%M%S)"
  ok "backup: $CONF_DST.bak-*"
else
  echo "  --  ainda nao existe $CONF_DST"
  echo "      Confira onde esta hoje o redirecionamento 302 de evoopay.io:"
  grep -rln "evoopay.io" /etc/nginx/ 2>/dev/null | sed 's/^/      /' || true
  echo "      Desative o server block antigo antes de seguir."
fi

echo "==> 4/6  Instalando a nova configuracao"
# "http2 on;" so existe no nginx 1.25.1+. Em versoes anteriores a diretiva
# nao e reconhecida e o nginx nem sobe, entao voltamos para "listen ... http2".
NGV="$(nginx -v 2>&1 | sed -n 's#.*nginx/\([0-9][0-9.]*\).*#\1#p')"
TMPCONF="$(mktemp)"; trap 'rm -f "$TMPCONF"' EXIT
cp "$CONF_SRC" "$TMPCONF"
if [ -n "$NGV" ] && [ "$(printf '%s\n1.25.1\n' "$NGV" | sort -V | head -1)" != "1.25.1" ]; then
  sed -i '/^[[:space:]]*http2 on;[[:space:]]*$/d'                 "$TMPCONF"
  sed -i 's#^\([[:space:]]*\)listen 443 ssl;$#\1listen 443 ssl http2;#'           "$TMPCONF"
  sed -i 's#^\([[:space:]]*\)listen \[::\]:443 ssl;$#\1listen [::]:443 ssl http2;#' "$TMPCONF"
  ok "nginx $NGV: usando a sintaxe antiga de http2"
else
  ok "nginx ${NGV:-?}: usando \"http2 on;\""
fi
# Sem IPv6 no kernel, "listen [::]:..." derruba o nginx inteiro.
if [ ! -f /proc/net/if_inet6 ]; then
  sed -i '/^[[:space:]]*listen \[::\]:/d' "$TMPCONF"
  ok "sem IPv6 na maquina: linhas listen [::] removidas"
fi
install -m 644 "$TMPCONF" "$CONF_DST"
if [ -d /etc/nginx/sites-enabled ]; then
  ln -sfn "$CONF_DST" /etc/nginx/sites-enabled/evoopay.io
  ok "link em sites-enabled"
fi

echo "==> 5/6  Apontando o site para a release nova"
mkdir -p "$BASE/releases"
ln -sfn "$RELEASE" "$BASE/current"
ok "$BASE/current -> $RELEASE"

echo "==> 6/6  Testando e recarregando o nginx"
if ! nginx -t; then
  # desfaz a config, mantem o ar como estava
  LAST_BAK="$(ls -1t "$CONF_DST".bak-* 2>/dev/null | head -1 || true)"
  [ -n "$LAST_BAK" ] && cp -a "$LAST_BAK" "$CONF_DST" && echo "config revertida para $LAST_BAK"
  die "nginx -t falhou; nada foi recarregado"
fi
if systemctl reload nginx 2>/dev/null || nginx -s reload 2>/dev/null; then
  ok "nginx recarregado"
else
  systemctl start nginx 2>/dev/null || nginx
  ok "nginx iniciado (estava parado)"
fi

# limpa releases antigas, guarda as 5 ultimas
ls -1dt "$BASE"/releases/*/ 2>/dev/null | tail -n +6 | xargs -r rm -rf

echo
echo "Pronto. Confira:"
echo "  curl -sI https://evoopay.io | head -3"
echo
echo "Rollback (volta para a release anterior):"
echo "  sudo ln -sfn \$(ls -1dt $BASE/releases/*/ | sed -n 2p) $BASE/current && sudo systemctl reload nginx"
