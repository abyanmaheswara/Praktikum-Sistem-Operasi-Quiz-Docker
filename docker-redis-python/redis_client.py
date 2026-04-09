# redis_client.py
import redis
import time

# Host menggunakan nama container Redis (karena satu network)
r = redis.Redis(host='redis-server', port=6379, decode_responses=True)

# Set data
r.set('nama', 'Mahasiswa Docker')
r.set('waktu', time.strftime('%Y-%m-%d %H:%M:%S'))

# Get data
nama = r.get('nama')
waktu = r.get('waktu')

print(f"Data dari Redis:")
print(f"Nama: {nama}")
print(f"Waktu disimpan: {waktu}")

# Simpan dan baca counter
counter = r.incr('hits')
print(f"Jumlah akses: {counter}")
