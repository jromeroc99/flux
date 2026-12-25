#include <iostream>
#include "include/grid.h"
#include "include/utils.h"

void Grid::initialize() {
    allocate(&data,ni*nj);
    for (int idx=0;idx<ni*nj;idx++) {
        data[idx]=0;
    }
}

