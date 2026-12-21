#include <iostream>
#include <vector>

// 7.1 Reserva un array de `n` elementos en el heap, rellénalo con `i * i`, imprime la suma y libéralo. Para `n = 10` la suma es 285.
void fill_vector(std::vector<int>& v) {
    int* ptr = v.data();
    int n = v.size();
    for (int i=0;i<n;i++) {
        *ptr = i*i;
        ptr++;
    }
}
double sum_vector(const std::vector<int>& v) {
    int result = 0;
    for (int val : v) {result +=val;}
    return result;
}

// 7.2 Escribe double max_value(const std::vector<double>& v).
double max_value(const std::vector<double>& v) {
    double maximum = v.at(0);
    for (double val : v) {
        if (val>maximum) {maximum = val;}
    }
    return maximum;
}

// 7.3 Escribe void fill_linear(std::vector<double>& v, double a, double b) que rellene v con valores equiespaciados de a a b (ambos incluidos). Con 5 elementos entre 0 y 1: 0 0.25 0.5 0.75 1.
void fill_linear(std::vector<double>& v, double a, double b) {
    int n = v.size();
    double delta = (b-a)/(n-1);
    for (int i=0;i<n;i++) {v[i]=a+i*delta;}
}

// 7.4 Pasa v.data() y v.size() a tu función del ejercicio 5.4 y comprueba que el vector queda a cero.
void array_to_zero(double* p, int n) {
    for (int i = 0; i<n; i++) {
        *p=0.0;
        p++;
    }
}

int main() {
    // 7.1
    int n = 10;
    std::vector<int> u(n, 0.0);
    fill_vector(u);
    int result = sum_vector(u);
    std::cout << result << '\n';

    // 7.2
    const std::vector<double> vec = {1.0,2.0,1.0};
    double max = max_value(vec);
    std::cout << max << '\n';
    // 7.3
    double a = 0.0;
    double b = 1.0;
    std::vector<double> v(5, 0.0);
    fill_linear(v,a,b);
    for (double val : v) {std::cout << val << ' ';}
    // 7.4
    array_to_zero(v.data(),v.size());
    for (double val : v) {std::cout << val << ' ';}

}