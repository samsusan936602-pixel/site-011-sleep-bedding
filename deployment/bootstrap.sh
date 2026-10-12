#!/usr/bin/env bash
set -euo pipefail
exec 9>/var/lock/janizorvex-deploy.lock
flock -n 9
id janizorvex >/dev/null 2>&1 || useradd --system --home-dir /srv/janizorvex --shell /sbin/nologin janizorvex
mkdir -p /srv/janizorvex/releases /srv/janizorvex/backups /opt/janizorvex/runtime /var/www/janizorvex-acme
if [ ! -x /opt/janizorvex/runtime/node-v22.23.2-linux-x64/bin/node ]; then
  cp -a /opt/ericmavora/runtime/node-v22.23.2-linux-x64 /opt/janizorvex/runtime/
fi
ln -sfn node-v22.23.2-linux-x64 /opt/janizorvex/runtime/current
if [ -f /etc/nginx/conf.d/janizorvex.conf ]; then
  cp -a /etc/nginx/conf.d/janizorvex.conf /srv/janizorvex/backups/nginx-$(date +%s).conf
else
  cat > /etc/nginx/conf.d/janizorvex.conf <<'NGINX'
server {
  listen 80;
  server_name janizorvex.com www.janizorvex.com;
  location ^~ /.well-known/acme-challenge/ { root /var/www/janizorvex-acme; }
  location / { return 503; }
}
NGINX
  nginx -t
  systemctl reload nginx
fi
certbot certonly --webroot -w /var/www/janizorvex-acme -d janizorvex.com -d www.janizorvex.com --cert-name janizorvex.com --non-interactive --agree-tos --email kerron040@gmail.com --keep-until-expiring
