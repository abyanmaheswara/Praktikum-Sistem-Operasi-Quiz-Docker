# Gunakan base image Node.js versi 18 yang ringan (Alpine Linux)
FROM node:18-alpine

# Tentukan working directory di dalam container
WORKDIR /app

# Tambahkan kerangka instalasi dependensi (optimasi caching layer)
COPY package*.json ./
RUN npm install

# Copy sisa file aplikasi ke dalam container
COPY . .

# Ekspos port yang digunakan aplikasi
EXPOSE 3000

# Perintah default saat container dijalankan
CMD ["node", "app.js"]