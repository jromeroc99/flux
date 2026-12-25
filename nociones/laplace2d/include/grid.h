#pragma once               

struct Grid {
    int ni, nj;
    double* data;
    Grid(int ni, int nj);
    void initialize();
    double& at(int i, int j);
    int left(int j);
    int right(int j);
    int up(int i);
    int down(int i);
};