#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>

int main() {
    int mb = 0;
    while (1) {
        // Alokasi 1MB (1024 * 1024 bytes)
        void *ptr = malloc(1024 * 1024);
        if (ptr == NULL) {
            printf("Gagal alokasi memori di %d MB\n", mb);
            return 1;
        }
        
        // Mengisi memori agar benar-benar dialokasikan oleh kernel (dirtying)
        memset(ptr, 0, 1024 * 1024);
        
        mb++;
        printf("Telah mengalokasi: %d MB\n", mb);
        
        // Beri jeda sedikit agar kita bisa melihat outputnya
        usleep(100000); // 100ms
    }
    return 0;
}
