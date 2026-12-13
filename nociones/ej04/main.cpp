#include <iostream>

// 4.1 Escribe double mean(double a, double b) y pruébala.
double mean(double a, double b) {
    return (a+b)/2;
}
// 4.2 Escribe bool is_even(int n).
bool is_even(int n) {
    if (n%2 == 0){
        return true;
    }
    return false;
}
// 4.3 Escribe void add_one(int x) que sume 1 a x. Llámala desde main e imprime la variable después. ¿Por qué no cambió? (La solución llega en el módulo 5.)
void add_one(int x) {
    std::cout << x+1 << '\n'; // x es una copia, no se modifica
}
// 4.4 Escribe double integrate(double a, double b, int n) que integre x*x entre a y b con la regla del trapecio. Entre 0 y 1 debe acercarse a 1/3 al aumentar n.
double func(double x) {
    return x*x;
}

double integrate(double a, double b, int n) { // h/2*(f(x0)+2*f(x1)+2*f(x2)...+f(xn))
    double h = (b-a)/n;
    double result = h/2*(func(a)+func(b));
    for (int i=1;i<n+1;i++) {
        result+=h*func(a+i*h);
    }
    return result;
}

int main() {
    std::cout << mean(2,3) << '\n';
    std::cout << is_even(2) << '\n';
    int val = 2;
    add_one(val);
    std::cout << val << '\n';
    std::cout << integrate(0,1,10000) << '\n';



    return 0;
}

