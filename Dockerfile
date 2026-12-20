FROM node:22-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
VOLUME ["/app/data"]
CMD ["npm", "start"]
