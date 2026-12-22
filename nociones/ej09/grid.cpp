#include "grid.h"

Grid::Grid(int nx, int ny) : nx(nx), ny(ny), data(std::vector<double>(nx*ny,0.0)) {}
// 8.3 Añade a Grid un método double& at(int i, int j) que devuelva la casilla usando el índice del módulo 6. 
// Repite el ejercicio 6.3 con él.
double& Grid::at(int i, int j) {
    return data.at(i*nx +j);
}