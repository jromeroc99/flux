#include <iostream>

int main() {
    // - 6.1 Reserva un array de `n` elementos en el heap, rellénalo con `i * i`, imprime la suma y libéralo. Para `n = 10` la suma es 285.
    int n = 10;
    int* p = new int[n];
    int result = 0;
    for (int i=0;i<n;i++) {
        p[i] = i*i;
        result += p[i];
    }
    delete[] p;
    std::cout << result << '\n';
    // - 6.2 Provoca a propósito, uno por uno, un acceso fuera de rango, una fuga y un uso tras liberar. Lee cada informe del sanitizer.
    int* u = new int[5];
    for (int i=0; i<5;i++) u[i]=0;
    // 6.2.1
    // std::cout << u[5];
    // 6.2.2
    // delete[] u;
    // 6.2.3
    delete[] u;
    // std::cout << u[4];

    // - 6.3 Reserva una malla de `ny = 3` por `nx = 4` en un array 1D. Rellena cada casilla con `10 * i + j` e imprímela como tabla. Comprueba que la casilla `(i = 2, j = 1)` está en el índice 9 y vale 21.
    int ny = 3; // filas
    int nx = 4; // columnas
    int tam = ny * nx; // nx*ny
    int* malla = new int[tam];
    for (int i=0; i<ny; i++) {
        for (int j=0; j<nx; j++) {
            malla[i*nx+j]=10*i+j;
        }
    }
    std::cout <<2*nx+1<<' '<< malla[2*nx+1] << '\n';
    delete[] malla;
    // - 6.4 Sobre la misma malla, escribe las fórmulas inversas: dado `idx`, recupera `i` y `j`.
    int idx=9;
    int i = idx/ny-1; // cociente entero
    int j = idx-i*nx;
    std::cout << i <<' ' <<j;
        

    
}