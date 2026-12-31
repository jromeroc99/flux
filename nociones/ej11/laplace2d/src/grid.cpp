#include <iostream>
#include "grid.h"
#include "utils.h"

void Grid::initialize(int i, int j) {
    int initial = i*nj+j;
    for (int idx=0;idx<ni*nj;idx++) {
        if (idx==initial) {
            data[idx]=1;
            continue;
        }
        data[idx]=0;
    }
}

Grid::Grid(int ni, int nj) : ni(ni), nj(nj) {
    allocate(&data,ni*nj);
}

double& Grid::at(int i, int j) {
    int idx = i*nj + j;
    return data[idx];
}

int Grid::jmm(int j) {return (nj-1+j)%nj;}
int Grid::jpp(int j) {return (nj+1+j)%nj;}
int Grid::imm(int i) {return (ni-1+i)%ni;}
int Grid::ipp(int i) {return (ni+1+i)%ni;}

Grid::~Grid() {
    delete[] data;
}