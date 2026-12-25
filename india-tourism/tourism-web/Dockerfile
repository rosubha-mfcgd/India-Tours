# Stage 1: Build the React application
FROM node:20-slim AS build
# You MUST declare the ARG here
ARG REACT_APP_SERVER_URI
ARG REACT_APP_MITRAM_TOURISM_API_URI
# Now it's available for the build command
ENV REACT_APP_SERVER_URI=$REACT_APP_SERVER_URI
ENV REACT_APP_MITRAM_TOURISM_API_URI=$REACT_APP_MITRAM_TOURISM_API_URI
WORKDIR /app
COPY package*.json ./
#RUN npm install --legacy-peer-deps
RUN npm config set registry https://registry.npmjs.org/
RUN npm config set maxsockets 50

RUN --mount=type=cache,target=/root/.npm,sharing=locked npm ci --legacy-peer-deps --prefer-offline --no-audit --no-fund --progress=false --maxsockets=10 --fetch-retries=2 \
    --fetch-retry-mintimeout=1000 \
    --fetch-retry-maxtimeout=10000 \
    --fetch-timeout=60000 \
    --loglevel=verbose
COPY . .
# Build the app (outputs to 'dist' for Vite or 'build' for CRA)
RUN npm run build

# Stage 2: Serve the application with Nginx
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy the static build from the previous stage
# Note: Use /app/build if using Create React App
COPY --from=build /app/build /usr/share/nginx/html
# Ensure the path to your nginx.conf is correct relative to this Dockerfile
EXPOSE 80
# Command to run Nginx and keep it in the foreground for Docker to manage
CMD ["nginx", "-g", "daemon off;"]
