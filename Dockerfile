# Use official Node.js LTS version
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json first
COPY package*.json ./

# Install only production dependencies
RUN npm install --production

# Copy all project files
COPY . .

# Build the NestJS app
RUN npm run build

# Expose the port your NestJS app runs on
EXPOSE 4000

# Start the app in production mode
CMD ["npm", "run", "start:prod"]
