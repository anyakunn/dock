FROM node:22-bookworm-slim

RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 \
    curl \
    git \
    bash \
    ca-certificates \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY tsconfig.json server.ts ./
RUN npm run build

RUN mkdir -p /workspace

ENV HOST=0.0.0.0
ENV WORKSPACE_ROOT=/workspace
EXPOSE 8080

CMD ["node", "dist/server.js"]
