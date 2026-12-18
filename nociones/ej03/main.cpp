<<<<<<< Updated upstream
    // 3.3 Con dos bucles anidados, imprime una tabla de 3 filas por 4 columnas donde cada casilla sea fila * 4 + columna. 
    // La última casilla debe valer 11.
    // 3.4 Aproxima pi con la serie de Leibniz 4 * (1 - 1/3 + 1/5 - 1/7 + ...) hasta que el término sea menor que 1e-6. Cuenta cuántas iteraciones hacen falta.
    // 3.5 Resuelve 3.4 otra vez, ahora con do-while. ¿Sale el mismo número de iteraciones? ¿Qué versión te resulta más clara?
=======
    // 3.6 Con un switch, imprime el nombre de una operación según un char: '+' → suma, '-' → resta, '*' → producto, cualquier otro → desconocida.
>>>>>>> Stashed changes
    // 3.7 Recorre los números del 1 al 50. Sáltate los múltiplos de 3 con continue y termina con break en el primer número cuyo cuadrado sea mayor que 1000. 
    // El último número impreso debe ser 31.

#include <iostream>

int main() {
    // 3.1 Imprime los múltiplos de 3 entre 1 y 30.
    for (int i=1;i<31;i++) {
        if (i%3==0) {
            std::cout << i << '\n';
        }
    }

    // 3.2 Calcula la suma 1 + 2 + ... + 100 con un bucle (resultado: 5050).
    int sum =0;
    for (int i=1;i<101;i++) {
        sum+=i;
    }
    std::cout << sum << '\n';

    // 3.3 Con dos bucles anidados, imprime una tabla de 3 filas por 4 columnas donde cada casilla sea fila * 4 + columna. La última casilla debe valer 11.
    int nf = 3;
    int nc = 4;
    for (int i=0; i<nf; i++){
        std::cout << '\n' << '|';
        for (int j=0; j<nc; j++){
            std::cout << 4*i + j << '|';
        }

    }
    std::cout << '\n';

    // 3.4 Aproxima pi con la serie de Leibniz 4 * (1 - 1/3 + 1/5 - 1/7 + ...) hasta que el término sea menor que 1e-6. Cuenta cuántas iteraciones hacen falta.
    const float pi = 3.1415926; 
    float tol = 1e-6;
    int contador = 0;
    int dividendo = 1;
    float leibniz = 0;
    float diferencia = pi -leibniz;
    float signo;
    while (diferencia > tol) {
        if (contador%2==0){
            signo=1;
        }
        else{
            signo=-1;
        }
        leibniz += 4*signo*1/dividendo;

        diferencia = signo*(leibniz-pi);
        contador++;
        dividendo +=2;

    }
    std::cout << "El numero pi es: " << leibniz << " obtenido en " << contador << " iteraciones (while)\n";

    // 3.5 Resuelve 3.4 otra vez, ahora con do-while. ¿Sale el mismo número de iteraciones? ¿Qué versión te resulta más clara?

    int count = 0;
    int div = 1;
    float sign = 1;
    float result=0;
    // 4 * (1 - 1/3 + 1/5 - 1/7 + ...)
    do {
        result += 4*sign*1/div;
        sign *=-1;
        div +=2;
        count++;
    } while ((pi-result)*sign > tol);
    std::cout << "El numero pi es: " << result << " obtenido en " << count << " iteraciones (do-while)\n";

    // 3.6 Con un switch, imprime el nombre de una operación según un char: '+' → suma, '-' → resta, '*' → producto, cualquier otro → desconocida.
    char option = '+';
    switch(option) {
        case '+':
            std::cout << "\n La operación es : suma";
            break;
        case '-':
            std::cout << "\n La operación es : resta";
            break;
        case '*':
            std::cout << "\n La operación es : producto";
            break;
        default:
            std::cout << "\n La operación es : desconocido";
        }
        
    // 3.7 Recorre los números del 1 al 50. Sáltate los múltiplos de 3 con continue y termina con break en el primer número cuyo cuadrado sea mayor que 1000. 
    // El último número impreso debe ser 31.
    for (int i=1;i<51;i++) {
        if (i%3==0) {
            continue;
        }
        if (i*i>1000) {
            break;
        }
        std::cout << "\nEl numeró " << i << " con cuadrado " << i*i;
    }

    
}