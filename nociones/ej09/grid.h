#pragma once               
#include <vector>

struct Grid {
    int nx, ny;
    std::vector<double> data;
    Grid(int nx, int ny);
    double& at(int i, int j);
};