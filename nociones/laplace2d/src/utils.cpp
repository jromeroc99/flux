#include <iostream>
#include <cstring>

void allocate(double** ptr,int n) {
    *ptr = new double[n];
}

void copy_bytes(double* dst, const double* src, size_t bytes) {
    std::memcpy(dst,src,bytes);
}