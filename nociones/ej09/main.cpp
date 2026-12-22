#include <iostream>
#include "grid.h"

int main() {
    Grid grid(3,4);
    for (int i=0; i<grid.ny; i++) {
        for (int j=0; j<grid.nx; j++) {
            grid.at(i,j)=10*i+j;
        }
    }
    std::cout << grid.at(2,1);
}