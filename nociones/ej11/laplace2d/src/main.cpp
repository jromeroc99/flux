#include <iostream>
#include "grid.h"
#include "utils.h"


void initial_conditions(Grid& grid,int i, int j) {
    grid.at(i,j) = 1;    
}

void represent_matrix(Grid& grid) {
    for (int i=0;i<grid.ni;i++) {
        for (int j=0;j<grid.nj;j++) {
            std::cout << grid.at(i,j) << ' ';
        }
        std::cout << '\n';
    }
}

void calculate(Grid& u,Grid& u_new,const double r) {
    for (int i=1;i<u.ni-1;i++) {
        for (int j=0;j<u.nj;j++) {
            int ppi = u.ipp(i);
            int mmi = u.imm(i);
            int ppj = u.jpp(j);
            int mmj = u.jmm(j);
            u_new.at(i,j) = u.at(i,j) + r * (
                u.at(ppi,j)
                + u.at(mmi,j)
                + u.at(i,ppj)
                + u.at(i,mmj)
                - 4*u.at(i,j)
            );
        }
    }
}

int main() {
    const int n=1; // number of calculations
    const double r=0.25; 
    int ni=5;
    int nj=4;
    Grid u(ni,nj);
    u.initialize(2,0);
    
    represent_matrix(u); // init

    Grid u_new(ni,nj);
    copy_bytes(u_new.data,u.data,u.ni*u.nj*sizeof(double));


    for (int z=0;z<n;z++) {
        calculate(u,u_new,r);
        copy_bytes(u.data,u_new.data,u.ni*u.nj*sizeof(double));
    }

    represent_matrix(u); // end



}