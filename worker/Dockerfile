FROM node:22-bookworm-slim AS build
WORKDIR /build
RUN printf '%s\n' '{"private":true,"type":"module","dependencies":{"zod":"^4.6.7"},"devDependencies":{"@types/node":"^22.10.5","typescript":"~5.7.2"}}' > package.json \
  && npm install --no-audit --no-fund
COPY tsconfig.worker.json ./
COPY src ./src
COPY worker ./worker
RUN npx tsc -p tsconfig.worker.json

FROM node:22-bookworm-slim AS runtime
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg ca-certificates \
  && rm -rf /var/lib/apt/lists/*
WORKDIR /app
RUN printf '%s\n' '{"private":true,"type":"module","dependencies":{"zod":"^4.6.7"}}' > package.json \
  && npm install --omit=dev --no-audit --no-fund
COPY --from=build /build/dist-worker ./dist-worker
COPY worker/smoke.sh ./worker/smoke.sh
RUN chmod +x ./worker/smoke.sh && mkdir -p /work && chown node:node /work
ENV NODE_ENV=production
ENV CADAS_VIDEO_WORK_ROOT=/work
USER node
CMD ["node", "dist-worker/worker/render.js", "/work/job.json"]
