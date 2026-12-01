// 1.1 Escribe un programa que imprima tu nombre y, en otra línea, el resultado de 2 + 3.
// 1.2 Quita un ; a propósito, compila y localiza en el mensaje el archivo, la línea y la columna.
// 1.3 Lee un número entero del teclado con std::cin e imprime su doble.
#include <iostream>


int main() {
    // 1.1
    std::cout << "Javier Romero caparros\n";
    std::cout << 2+3;
    std::cout << "\n";

    // 1.2
    // std::cout << "Javier Romero caparros\n"

    // 1.3
    int a;
    std::cout << "Introduce un entero: ";
    std::cin >> a;
    std::cout << "Su doble es:  ";
    std::cout << 2*a;
    std::cout << "\n";
    return 0;
}