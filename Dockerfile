# syntax=docker/dockerfile:1

# The EstateCamp marketing site in one image: nginx and PHP-FPM serve Laravel,
# and the Inertia SSR server runs beside them so pages arrive as full HTML.
#
#   docker build -t estatecamp-marketing .
#   docker run -p 8001:80 \
#       -e APP_KEY=base64:... \
#       -e APP_URL=https://estatecamp.com \
#       -e ESTATECAMP_APP_URL=https://app.estatecamp.com \
#       estatecamp-marketing
#
# Settings come from environment variables; no .env file goes into the image.

ARG PHP_VERSION=8.3
ARG NODE_VERSION=22

FROM node:${NODE_VERSION}-alpine AS node

# PHP with OPcache and production settings, shared by the build and the final image.
FROM php:${PHP_VERSION}-fpm-alpine AS php

RUN docker-php-ext-install opcache \
    && cp "$PHP_INI_DIR/php.ini-production" "$PHP_INI_DIR/php.ini"

WORKDIR /var/www/html

# Composer packages, without dev tools, and the app's source.
FROM php AS vendor

ENV COMPOSER_ALLOW_SUPERUSER=1

RUN apk add --no-cache unzip
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

COPY composer.json composer.lock ./
RUN composer install --no-dev --no-scripts --no-autoloader --prefer-dist --no-interaction --no-progress

COPY . .
RUN composer dump-autoload --no-dev --optimize --no-interaction

# The browser bundle (public/build) and the SSR bundle (bootstrap/ssr).
FROM node AS assets

WORKDIR /var/www/html

COPY package.json package-lock.json .npmrc ./
RUN npm ci --no-audit --no-fund

COPY . .
# vite.config.js points ziggy-js at the Composer package.
COPY --from=vendor /var/www/html/vendor ./vendor
RUN npm run build

# The image that runs.
FROM php AS app

RUN apk add --no-cache nginx supervisor libstdc++ libgcc \
    && ln -sf /dev/stdout /var/log/nginx/access.log \
    && ln -sf /dev/stderr /var/log/nginx/error.log \
    && mkdir -p /run/nginx

# Node only runs the SSR bundle, which carries its own dependencies.
COPY --from=node /usr/local/bin/node /usr/local/bin/node

COPY <<'EOF' /usr/local/etc/php/conf.d/zz-app.ini
expose_php = Off
memory_limit = 256M

opcache.enable = 1
opcache.memory_consumption = 128
opcache.interned_strings_buffer = 16
opcache.max_accelerated_files = 20000
; The code never changes inside the container, so OPcache need not check files.
opcache.validate_timestamps = 0
EOF

COPY <<'EOF' /usr/local/etc/php-fpm.d/zz-app.conf
[www]
; nginx already logs each request.
access.log = /dev/null
EOF

COPY <<'EOF' /etc/nginx/http.d/default.conf
server {
    listen 80 default_server;
    server_name _;
    root /var/www/html/public;
    index index.php;
    charset utf-8;

    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";

    gzip on;
    gzip_types text/css application/javascript application/json image/svg+xml;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    # Vite names each file after its contents, so browsers may keep them for a year.
    location /build/ {
        try_files $uri =404;
        expires 1y;
        add_header Cache-Control "public, immutable";
        access_log off;
    }

    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }

    error_page 404 /index.php;

    location ~ ^/index\.php(/|$) {
        fastcgi_pass 127.0.0.1:9000;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
        fastcgi_hide_header X-Powered-By;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}
EOF

COPY <<'EOF' /etc/supervisord.conf
[supervisord]
nodaemon=true
user=root
logfile=/dev/null
logfile_maxbytes=0
pidfile=/run/supervisord.pid

[program:php-fpm]
command=php-fpm --nodaemonize
stopsignal=QUIT
autorestart=true
stdout_logfile=/dev/stdout
stdout_logfile_maxbytes=0
stderr_logfile=/dev/stderr
stderr_logfile_maxbytes=0

[program:nginx]
command=nginx -g "daemon off;"
stopsignal=QUIT
autorestart=true
stdout_logfile=/dev/stdout
stdout_logfile_maxbytes=0
stderr_logfile=/dev/stderr
stderr_logfile_maxbytes=0

; Without it Laravel still serves every page, drawn in the browser instead.
[program:inertia-ssr]
command=node bootstrap/ssr/ssr.js
directory=/var/www/html
user=www-data
autorestart=true
stopasgroup=true
killasgroup=true
stdout_logfile=/dev/stdout
stdout_logfile_maxbytes=0
stderr_logfile=/dev/stderr
stderr_logfile_maxbytes=0
EOF

COPY --chmod=755 <<'EOF' /usr/local/bin/docker-entrypoint
#!/bin/sh
set -e

# Laravel encrypts its cookies with APP_KEY, so every page would fail without one.
if [ -z "$APP_KEY" ]; then
    echo "APP_KEY is not set. Make one with: php artisan key:generate --show" >&2
    exit 1
fi

# Cache config, routes, views and events now that the environment is known.
php artisan optimize
chown -R www-data:www-data storage bootstrap/cache

exec "$@"
EOF

COPY --from=vendor /var/www/html ./
COPY --from=assets /var/www/html/public/build ./public/build
COPY --from=assets /var/www/html/bootstrap/ssr ./bootstrap/ssr

RUN mkdir -p storage/app/public storage/framework/cache/data storage/framework/sessions storage/framework/views storage/logs bootstrap/cache \
    && chown -R www-data:www-data storage bootstrap/cache

# The site keeps nothing between requests, so it needs no database:
# sessions live in the encrypted cookie and the cache on local disk.
ENV APP_NAME=EstateCamp \
    APP_ENV=production \
    APP_DEBUG=false \
    LOG_CHANNEL=stderr \
    SESSION_DRIVER=cookie \
    CACHE_STORE=file \
    QUEUE_CONNECTION=sync

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
    CMD wget -qO /dev/null http://127.0.0.1/up || exit 1

STOPSIGNAL SIGTERM
ENTRYPOINT ["docker-entrypoint"]
CMD ["supervisord", "-c", "/etc/supervisord.conf"]
