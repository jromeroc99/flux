#include <iostream>
#include <vector>
// 8.1 Escribe el struct Vec2 y añade una función Vec2 add(const Vec2& a, const Vec2& b).
struct Vec2 {
    double x;
    double y;
};

Vec2 add(const Vec2& a, const Vec2& b) {
    Vec2 v{a.x+b.x,a.y + b.y};
    return v;
}
void print_vector(Vec2 v) {std::cout << '('<<v.x<<','<<v.y<<')' << '\n';}

// 8.2 Escribe un struct Grid con nx, ny y un std::vector<double> para los datos. 
// Añade un constructor que reserve nx * ny ceros.
struct Grid {
    int nx;
    int ny;
    std::vector<double> data;

    Grid(int nx, int ny) : nx(nx), ny(ny), data(std::vector<double>(nx*ny,0.0)) {}
    // 8.3 Añade a Grid un método double& at(int i, int j) que devuelva la casilla usando el índice del módulo 6. 
    // Repite el ejercicio 6.3 con él.
    double& at(int i, int j) {
        return data.at(i*nx +j);
    }
};

// 8.4 Escribe el Buffer del ejemplo, añade un mensaje en el constructor y otro en el destructor, 
//y crea uno dentro de un bloque { }. Observa cuándo se imprime cada mensaje.
struct Buffer {
    int n;
    double* data;

    Buffer(int size) : n(size), data(new double[size]) {std::cout << "Constructor de memoria reservada";}   // reserva
    ~Buffer() { 
        std::cout << "Destructor memoria liberada";
        delete[] data; 
    }                             // libera
};

int main() {
    // 8.1
    Vec2 a{3.0, 4.0};
    Vec2 b{1.0, 2.0};
    Vec2 c = add(a,b);
    print_vector(c);
    // 8.2 8.3 Reserva una malla de `ny = 3` por `nx = 4` en un array 1D. Rellena cada casilla con `10 * i + j` e imprímela como tabla. Comprueba que la casilla `(i = 2, j = 1)` está en el índice 9 y vale 21.
    Grid grid(3,4);
    for (int i=0; i<grid.ny; i++) {
        for (int j=0; j<grid.nx; j++) {
            grid.at(i,j)=10*i+j;
        }
    }
    std::cout << grid.at(2,1);
    // 8.4
    {
        Buffer b(10);
        b.data[0]=2;
    }
}