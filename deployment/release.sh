#!/usr/bin/env bash
set -euo pipefail
exec 9>/var/lock/janizorvex-deploy.lock
flock -n 9
release="/srv/janizorvex/releases/$(date -u +%Y%m%dT%H%M%SZ)"
mkdir -p "$release"
tar -xzf /tmp/janizorvex-source.tar.gz -C "$release"
chown -R janizorvex:janizorvex "$release"
install -d -o janizorvex -g janizorvex /srv/janizorvex/.npm
runuser -u janizorvex -- env PATH=/opt/janizorvex/runtime/current/bin:/usr/bin:/bin HOME=/srv/janizorvex NEXT_TELEMETRY_DISABLED=1 NODE_OPTIONS=--max-old-space-size=768 bash -ec 'cd "$1"; npm ci --no-fund; npm run build' bash "$release"
mkdir -p "$release/.next/standalone/.next"
cp -a "$release/public" "$release/.next/standalone/public"
cp -a "$release/.next/static" "$release/.next/standalone/.next/static"
chown -R janizorvex:janizorvex "$release/.next"
previous="$(readlink -f /srv/janizorvex/current || true)"
if [ -n "$previous" ] && [ -d "$previous" ]; then
  printf '%s\n' "$previous" > /srv/janizorvex/backups/previous-release.txt
fi
ln -sfn "$release" /srv/janizorvex/current
install -m 644 /tmp/janizorvex.service /etc/systemd/system/janizorvex.service
systemctl daemon-reload
systemctl enable --now janizorvex.service
systemctl restart janizorvex.service
healthy=false
for attempt in $(seq 1 20); do
  if curl -fsS -o /dev/null http://127.0.0.1:3211/; then healthy=true; break; fi
  sleep 1
done
if [ "$healthy" != true ]; then
  if [ -n "$previous" ] && [ -d "$previous" ]; then ln -sfn "$previous" /srv/janizorvex/current; systemctl restart janizorvex; fi
  journalctl -u janizorvex -n 30 --no-pager
  exit 1
fi
cp -a /etc/nginx/conf.d/janizorvex.conf /srv/janizorvex/backups/nginx-before-publish.conf
install -m 644 /tmp/janizorvex.conf /etc/nginx/conf.d/janizorvex.conf
if nginx -t; then
  systemctl reload nginx
else
  cp -a /srv/janizorvex/backups/nginx-before-publish.conf /etc/nginx/conf.d/janizorvex.conf
  exit 1
fi
curl --fail --silent --show-error --retry 5 --retry-all-errors --retry-delay 1 --resolve janizorvex.com:443:127.0.0.1 -o /dev/null https://janizorvex.com/
printf 'Published %s\n' "$release"
