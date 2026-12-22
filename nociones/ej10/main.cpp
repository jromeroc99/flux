#include <iostream>
#include <cstring>

// 10.1 Escribe void allocate(double** p, int n) que reserve n doubles y deje el resultado en *p. 
// Llámala con allocate(&u, n), usa el array y libéralo.
void allocate(double** p, int n) {
    *p = new double[n];
}

void print_vector(double* v, int n) {
    for (int i=0;i<n;i++){std::cout <<v[i] << ' ';}
    std::cout <<'\n';

}

// 10.2 Escribe void copy_bytes(double* dst, const double* src, size_t bytes) con std::memcpy (#include <cstring>)
//  y úsala para copiar un vector en otro. Fíjate en que el tercer argumento son bytes, no elementos.
void copy_bytes(double* dst, const double* src, size_t bytes) {
    std::memcpy(dst,src,bytes);
}
int main() {
    // 10.1
    int n = 10;
    double* u;
    allocate(&u,n);
    for (int i=0;i<n;i++){u[i]=1;}
    print_vector(u,n);
    // 10.2
    double* u2;
    allocate(&u2,n);
    size_t bytes = n * sizeof(u);
    copy_bytes(u2,u,bytes);
    print_vector(u2,n);


    delete[] u;
    delete[] u2;





}