# Menggunakan image Nginx yang ringan
FROM nginx:alpine

# Menyalin file konfigurasi default (opsional, default nginx sudah cukup untuk statis)
# COPY nginx.conf /etc/nginx/conf.d/default.conf

# Menyalin file project ke folder root Nginx
COPY . /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Jalankan Nginx
CMD ["nginx", "-g", "daemon off;"]