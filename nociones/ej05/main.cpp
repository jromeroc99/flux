#include <iostream>

void add_one_pointer(int* p) {
    *p +=1;
}

void add_one_reference(int& ref) {
    ref +=1;
}

int main() {
    // 5.1 Declara un int, imprime su valor, su dirección (&x) y el valor a través de un puntero.
    int x = 3;
    int* p = &x;
    std::cout << &x << '\n';
    std::cout << *p << '\n';
    // 5.2 Arregla el ejercicio 4.3 de dos formas: con una referencia y con un puntero.
    add_one_pointer(p);
    add_one_pointer(&x);
    std::cout << *p << '\n';


}
    // 5.3 Escribe void swap_values(double& a, double& b) que intercambie dos valores.
    // 5.4 Escribe una función que reciba un puntero a double y un tamaño n, y ponga a cero los n elementos. Pruébala con un array de 5 elementos.
    // 5.5 Desreferencia a propósito un nullptr y lee el informe del sanitizer: aprende a reconocerlo.