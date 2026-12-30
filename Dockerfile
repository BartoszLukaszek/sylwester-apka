FROM node:24-bookworm-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --include=dev
COPY client client
COPY server server
COPY shared shared
COPY seed seed
COPY tsconfig.json vite.config.ts songs.ts ./
RUN npm run build
ENV NODE_ENV=production STATE_FILE=/data/state.json ONLINE_ONLY=1
EXPOSE 3000
CMD ["npm","start"]
