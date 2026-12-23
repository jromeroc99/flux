#include <iostream>
#include <cstring>

void allocate(double** ptr,int n) {
    *ptr = new double[n]; 
}

void copy_bytes(double* dst, const double* src, size_t bytes) {
    std::memcpy(dst,src,bytes);
}

void calculate_new_time(double* u, double* u_new, const double r, const double n) {
    for (int i=1;i<n-1;i++) {
        u_new[i] = u[i] + r * (u[i-1] - 2*u[i] + u[i+1]);
    }
    copy_bytes(u,u_new,n*sizeof(double));
}

void boundary_conditions(double* u, int n) {
    for (int i = 0; i<n; i++) {u[i]=0;}
    u[5] = 1;
} 

void print_vector(double* v, int n) {
    for (int i=0;i<n;i++){std::cout <<v[i] << ' ';}
    std::cout <<'\n';
}

int main() {
    const int npass = 100;
    const int n = 11;
    const double r = 0.25;
    double* u; 
    double* u_new;
    allocate(&u,n);
    allocate(&u_new,n);

    boundary_conditions(u,n);
    
    int counter = 0;
    while (counter<npass) {
        counter++;
        calculate_new_time(u,u_new,r,n);
    }
    print_vector(u,n);
    delete[] u;
    delete[] u_new;
}