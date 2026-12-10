// 2.1 Imprime sizeof de cada tipo de la tabla y compáralo con ella.
// 2.2 Imprime 7 / 2, 7 / 2.0 y 7 % 2. Explica cada resultado en un comentario.
// 2.3 Suma 0.1 diez millones de veces, una vez acumulando en float y otra en double. El valor exacto es 1 000 000. ¿Cuál se desvía más y por qué? (Esto importa: en GPU se usa mucho float.)
// 2.4 Declara una variable const e intenta modificarla. Lee el error del compilador.

#include <iostream>
int main() {
    // 2.1
    // std::cout << "Number of Bytes:";
    // std::cout << "\nint: ";
    // std::cout << sizeof(int);
    // std::cout << "\nsize_t: ";
    // std::cout << sizeof(size_t);
    // std::cout << "\nfloat: ";
    // std::cout << sizeof(float);
    // std::cout << "\ndouble: ";
    // std::cout << sizeof(double);
    // std::cout << "\nchar: ";
    // std::cout << sizeof(char);
    // std::cout << "\nbool: ";
    // std::cout << sizeof(bool);
    // std::cout << "\n ";

    // 2.2
    // std::cout << 7 / 2; // Da el cociente entero de la división
    // std::cout << "\n ";
    // std::cout << 7 / 2.0; //Da el conciente decimal de la división
    // std::cout << "\n ";
    // std::cout << 7 % 2; // Da el resto de la división
    // std::cout << "\n ";

    //2.3
    // float tiene más error al tener menos precisón, ese error se va acumulando en cada iter pero ocupa menos memoria
    int limit = 1000;
    float my_float = 0;
    double my_double = 0;

    for (int i=1; i<=limit; i++) {
        my_double+=0.1;
        my_float+=0.1;
        std::cout << "\nIter: ";
        std::cout << i;
        std::cout << "\n ";
        std::cout << my_float;
        std::cout << "\n ";
        std::cout << my_double;
    }

    // 2.4
    const int a = 3;
    a=3+1;


    return 0;
}