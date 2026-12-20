#!/usr/bin/env bash
#
# Deploys the EstateCamp website on the Namecheap cPanel server.
#
# GitHub Actions builds every push to main into the production branch
# (.github/workflows/deploy.yml). Run on the server, from the folder the site
# was cloned into, this script brings that build in:
#
#   bash ~/estatecamp-website/deploy.sh
#
# The first run also writes .env with the production settings and a new app key.
# Later runs keep .env as it is: edit it on the server to change a setting, then run this again.
#
# Once deployed, add the team's admin panel accounts (database/seeders/AdminUserSeeder.php).
# Running it again later is safe: accounts already there are left as they are.
#
#   /opt/alt/php83/usr/bin/php artisan db:seed --force

set -euo pipefail

# PHP 8.3, the version the site is built and tested on; the server's default php is newer.
PHP_BIN="${PHP_BIN:-/opt/alt/php83/usr/bin/php}"
DEPLOY_BRANCH="${DEPLOY_BRANCH:-production}"

write_production_env() {
    cat > .env <<'EOF'
APP_NAME=EstateCamp
APP_ENV=production
APP_KEY=
APP_DEBUG=false
APP_URL=https://estatecamp.com

LOG_CHANNEL=daily
LOG_LEVEL=warning

# Demo requests and the admin panel's settings live in database/database.sqlite
# (or set DB_CONNECTION=mysql and the DB_* settings for a cPanel MySQL database);
# sessions live in the encrypted cookie and the cache on local disk.
DB_CONNECTION=sqlite
SESSION_DRIVER=cookie
CACHE_STORE=file
QUEUE_CONNECTION=sync

# Who is emailed when someone books a demo, separated by commas.
DEMO_REQUEST_NOTIFY_EMAILS=
ESTATECAMP_TIMEZONE=Asia/Dubai

# Until SMTP is saved in the admin panel (/admin/settings/mail), emails are only logged.
MAIL_MAILER=log
MAIL_FROM_ADDRESS=hello@estatecamp.com
MAIL_FROM_NAME=EstateCamp

# Pages arrive as full HTML, for search engines, AI assistants and slow phones. Shared hosting
# cannot keep the Inertia SSR server running, so Node draws each page once and it is kept.
INERTIA_SSR_ENABLED=true
INERTIA_SSR_DRIVER=process
INERTIA_SSR_NODE=/opt/alt/alt-nodejs22/root/usr/bin/node

# Where "Log in" and "Get started" go: https://app.estatecamp.com once the app runs there.
ESTATECAMP_APP_URL=https://app.medzsolutions.com
EOF
}

# Rules for this server only, put ahead of the repo's public/.htaccess: PHP 8.3 for the site,
# and one address for it, https without www. Certificate checks under /.well-known pass through.
server_htaccess_rules() {
    local host="$1"
    local host_pattern="${host//./\\.}"

    cat <<EOF
# Added by deploy.sh on the server: edit public/.htaccess in the repo instead.
<IfModule mime_module>
    AddHandler application/x-httpd-alt-php83 .php .php8 .phtml
</IfModule>

<IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteCond %{REQUEST_URI} !^/\.well-known/
    RewriteCond %{HTTPS} off [OR]
    RewriteCond %{HTTP_HOST} !^${host_pattern}$ [NC]
    RewriteRule ^ https://${host}%{REQUEST_URI} [L,R=301]
</IfModule>

EOF
}

main() {
    local app_dir site_host is_first_deploy=false

    app_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
    cd "$app_dir"

    echo "→ Fetching the latest build from the $DEPLOY_BRANCH branch"
    git fetch --depth 1 origin "$DEPLOY_BRANCH"
    git reset --hard FETCH_HEAD

    echo "→ Installing Composer packages"
    "$PHP_BIN" "$(command -v composer)" install --no-dev --optimize-autoloader --no-interaction --no-progress

    if [[ ! -f .env ]]; then
        echo "→ Writing .env with the production settings"
        write_production_env
        "$PHP_BIN" artisan key:generate --force
        is_first_deploy=true
    fi

    echo "→ Adding the server's rules to public/.htaccess"
    site_host="$(sed -n 's#^APP_URL=https\{0,1\}://\([^/]*\).*#\1#p' .env)"
    { server_htaccess_rules "$site_host"; cat public/.htaccess; } > public/.htaccess.new
    mv public/.htaccess.new public/.htaccess

    echo "→ Caching config, routes, views and events"
    "$PHP_BIN" artisan optimize

    # SQLite is the default: its file sits in database/, which git leaves alone.
    if ! grep -qE '^DB_CONNECTION=[^s]' .env; then
        touch database/database.sqlite
    fi

    echo "→ Updating the database"
    "$PHP_BIN" artisan migrate --force

    echo "✓ Deployed: $(git log -1 --format=%s)"

    # The first visit after a deploy has Node draw the home page; this makes that visit ours.
    local home_page
    home_page="$(curl --silent --show-error --max-time 60 "https://${site_host}/" || true)"

    if grep --quiet '<h1' <<<"$home_page"; then
        echo "✓ The home page arrives as full HTML"
    else
        echo "! The home page is not drawn on the server: check INERTIA_SSR_* in .env and storage/logs"
    fi

    if [[ "$is_first_deploy" == true ]]; then
        echo "→ Next, add the admin panel accounts: $PHP_BIN artisan db:seed --force"
    fi
}

# One line, so bash has read all of it before git reset replaces this file.
main "$@"; exit
