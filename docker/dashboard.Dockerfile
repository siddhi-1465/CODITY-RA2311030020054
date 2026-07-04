FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
COPY apps/api/package.json apps/api/package.json
COPY packages/database/package.json packages/database/package.json
COPY packages/shared/package.json packages/shared/package.json
COPY packages/logger/package.json packages/logger/package.json
RUN npm install
COPY . .
RUN npm run db:generate
CMD ["npm","run","dev:dashboard"]
