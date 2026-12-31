#include <cstdio>

__global__ void hello() {                 
    printf("bloque %d, hilo %d\n", blockIdx.x, threadIdx.x);
}

__global__ void unique_number() {
    printf("Number %d\n", blockDim.x * blockIdx.x + threadIdx.x);
}

__host__ void print_last_cuda_error() {
    cudaError_t error = cudaGetLastError();
    if (error == cudaError_t::cudaSuccess){
        return ;
    }
    printf("error: %s\n",cudaGetErrorString(error));
}

int main() {
    // 13.1 Compila y ejecuta el ejemplo diez veces. ¿Sale siempre en el mismo orden?
    // hello<<<2, 4>>>();

    // 13.2 Cambia a 4 bloques de 2 hilos. ¿Cuántas líneas se imprimen? ¿Qué cambia respecto al original?
    // hello<<<4, 2>>>();

    // 13.3 Haz que cada hilo imprima un número único entre 0 y 7, calculado con blockIdx.x, blockDim.x y threadIdx.x. blockDim.x es el número de hilos por bloque.
    // unique_number<<<4,2>>>();

    // 13.4 Lanza un bloque de 2000 hilos y comprueba el valor de cudaGetLastError() con cudaGetErrorString. ¿Qué habría pasado si no lo miras?
    unique_number<<<1,2000>>>();
    cudaDeviceSynchronize();              // espera a que la GPU termine
    print_last_cuda_error();
    return 0;
}