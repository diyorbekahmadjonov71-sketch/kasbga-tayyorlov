# Bilga: the site and its server in one image. Build from the repository root: docker build -t bilga .
FROM node:22-alpine
WORKDIR /app
COPY server/package.json server/
RUN cd server && npm install --omit=dev && npm cache clean --force
COPY docs docs
COPY server server
RUN mkdir -p server/data && chown -R node server/data
ENV NODE_ENV=production PORT=8080 TRUST_PROXY=1
EXPOSE 8080
USER node
HEALTHCHECK --interval=30s --timeout=5s CMD wget -qO- http://127.0.0.1:8080/api/health || exit 1
CMD ["node", "server/server.mjs"]
