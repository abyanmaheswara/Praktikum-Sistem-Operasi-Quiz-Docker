# Laporan Praktikum Docker (Extra Task)

**Persiapan:**
1.  **File `mem-hog.c`**: Program C untuk alokasi memori paksa.
2.  **File `fork-bomb.c`**: Program C untuk membuat proses baru tak terbatas.
3.  **File `Dockerfile`**: Konfigurasi untuk mengompilasi program di atas ke dalam image Alpine.
4.  **Build Image**: Jalankan `docker build -t extra-hog .` untuk membuat image percobaan.

---

**1. Eksperimen Memori**
- **Langkah:** 
  1. Menjalankan container dengan limit memori 128MB: `docker run --name mem-test --memory=128m extra-hog ./mem-hog`.
  2. Mengamati log alokasi memori sampai menyentuh batas.
  3. Mengecek status container dengan `docker inspect`.
- **Hasil:** Container otomatis mati (exited) dengan status **`OOMKilled: true`** (Exit Code 137). Ini membuktikan pembatasan memori berhasil karena kernel mengintervensi proses yang boros RAM.

**2. Eksperimen PID**
- **Langkah:** 
  1. Menjalankan container dengan limit proses 10: `docker run --name fork-test --pids-limit=10 extra-hog ./fork-bomb`.
  2. Menjalankan program fork bomb di dalamnya.
  3. Mengecek jumlah PIDS melalui `docker stats`.
- **Hasil:** Jumlah **PIDS tertahan tepat di angka 10** dan tidak bisa bertambah lagi. Sistem host tetap aman dan tidak hang meskipun ada serangan fork bomb di dalam container.
