#pragma once               

struct Grid {
    int ni, nj;
    double* data;
    Grid(int ni, int nj);
    ~Grid();
    void initialize(int i, int j);
    double& at(int i, int j);
    int jmm(int j); // j-1
    int jpp(int j); // j+1
    int imm(int i); // i-1
    int ipp(int i); // i+1
};