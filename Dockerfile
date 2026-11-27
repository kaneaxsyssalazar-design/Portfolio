# Stage 1: build the production bundle
FROM node:20-alpine AS build
WORKDIR /salazar_kane_final_site
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: serve the build with nginx on port 5575
FROM nginx:1.27-alpine
WORKDIR /salazar_kane_final_site
COPY --from=build /salazar_kane_final_site/build ./
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 5575
CMD ["nginx", "-g", "daemon off;"]