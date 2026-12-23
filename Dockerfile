FROM --platform=linux/amd64 nginx:alpine

# Copy custom Nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy your static files
COPY terminal.html /usr/share/nginx/html/terminal.html
COPY embed.js /usr/share/nginx/html/embed.js

# Render default port
EXPOSE 10000

CMD ["nginx", "-g", "daemon off;"]
