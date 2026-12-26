FROM node:24-alpine AS base
WORKDIR /app

FROM base AS deps
RUN corepack enable
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile --production

FROM base AS build
ARG VITE_S3_URL
ENV VITE_S3_URL=$VITE_S3_URL
RUN corepack enable
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile
COPY . .
RUN yarn build

FROM base AS production
WORKDIR /app

# Корневой сертификат Минцифры для HTTPS-запросов к platform-api2.max.ru.
COPY certs/russian-trusted-root-ca.pem /etc/ssl/certs/russian-trusted-root-ca.pem
ENV NODE_EXTRA_CA_CERTS=/etc/ssl/certs/russian-trusted-root-ca.pem

# MAX_CHAT_ID и MAX_BOT_ACCESS_TOKEN передаются при запуске через docker run --env-file .env.
# Не добавляйте токен в ARG или ENV образа.

RUN apk add --no-cache nginx && \
    mkdir -p /run/nginx && \
    chown -R nginx:nginx /run/nginx

# Копирование файлов приложения
COPY --from=deps /app/node_modules ./node_modules
RUN node -e "require('@maxhub/max-bot-api'); if (!require('node:tls').getCACertificates('extra').length) throw Error('MAX CA unavailable')"
COPY --from=build /app/.output ./.output
COPY --from=build /app/public ./public

COPY nginx.conf /etc/nginx/http.d/default.conf

RUN chown -R nginx:nginx /app && \
    chmod -R 755 /app && \
    ln -sf /dev/stdout /var/log/nginx/access.log && \
    ln -sf /dev/stderr /var/log/nginx/error.log

EXPOSE 80
EXPOSE 443

CMD ["sh", "-c", "node .output/server/index.mjs & exec nginx -g 'daemon off;'"]
