FROM node:22-bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg ca-certificates && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package*.json ./
RUN npm install --no-audit --no-fund
COPY tsconfig*.json ./
COPY src ./src
COPY worker ./worker
RUN npx tsc -p tsconfig.worker.json
COPY worker/smoke.sh ./worker/smoke.sh
RUN chmod +x ./worker/smoke.sh
ENV NODE_ENV=production
CMD ["node", "dist-worker/render.js", "/work/job.json"]
