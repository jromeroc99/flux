#include <iostream>

void add_one_pointer(int* p) {
    *p +=1;
}

void add_one_reference(int& ref) {
    ref +=1;
}
// 5.3
void swap_values(double& a, double& b) {
    double c = a; // creamos una variable intermedia con el valor de a
    a=b;
    b=c;
}   
// 5.4 Escribe una función que reciba un puntero a double y un tamaño n, y ponga a cero los n elementos. 

void array_to_zero(double*a, int n) {
    for (int i = 0; i<n; i++) {
        *a=0.0;
        a++;
    }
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
    std::cout << p << '\n';
    std::cout << &p << '\n';

    // 5.3 Escribe void swap_values(double& a, double& b) que intercambie dos valores.
    double pi=3.1416;
    double e=2.71;

    swap_values(pi,e);
    std::cout << pi << '\n';
    std::cout << e << '\n';

    // 5.4 Escribe una función que reciba un puntero a double y un tamaño n, y ponga a cero los n elementos. 
    double numeros[3] ={1.0,2.0,3.0};
    array_to_zero(numeros,3);
    std::cout << numeros << '\n';
    for (int i=0;i<3;i++) {
        std::cout << numeros[i] << ' ';
    
    }
    // 5.5 Desreferencia a propósito un nullptr y lee el informe del sanitizer: aprende a reconocerlo.
    int* ptr = nullptr;
    *ptr = 2;
    

}