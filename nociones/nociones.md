# Nociones básicas de C++ (orientadas a CUDA)

Curso corto para recuperar C++ desde cero, con lo justo para escribir después el
solver de `flux` en CUDA. Cada módulo tiene una idea, un ejemplo mínimo, los
errores típicos y ejercicios **sin resolver**: el código lo escribes tú.

## Cómo usar este curso

1. Lee el módulo y teclea el ejemplo a mano (no lo copies y pegues).
2. Resuelve los ejercicios en `nociones/ejNN/main.cpp` (por ejemplo `nociones/ej03/main.cpp`).
3. Compila siempre con avisos y comprobaciones activadas:

```bash
g++ -std=c++17 -Wall -Wextra -g -fsanitize=address,undefined main.cpp -o main && ./main
```

| Opción | Para qué sirve |
|--------|----------------|
| `-std=c++17` | Versión del lenguaje |
| `-Wall -Wextra` | Avisos del compilador; trátalos como errores |
| `-g` | Información de depuración (números de línea en los fallos) |
| `-fsanitize=address,undefined` | Detecta en ejecución accesos fuera de rango, fugas de memoria y comportamiento indefinido |

Un ejercicio está terminado cuando compila **sin avisos**, el sanitizer no
protesta y la salida coincide con la esperada.

## Progreso

- [x] 1. Programa mínimo y compilación
- [x] 2. Tipos y variables
- [ ] 3. Control de flujo
- [ ] 4. Funciones
- [ ] 5. Punteros y referencias
- [ ] 6. Arrays y memoria
- [ ] 7. `std::vector`
- [ ] 8. `struct` y clases
- [ ] 9. Varios archivos y headers
- [ ] 10. Puente hacia CUDA
- [ ] 11. Proyecto final: laplaciano en una malla 2D

---

## 1. Programa mínimo y compilación

**Idea.** C++ es compilado: el código fuente se traduce a un ejecutable antes de
correr. El proceso tiene tres fases.

| Fase | Qué hace | Error típico |
|------|----------|--------------|
| Preprocesado | Resuelve `#include` y `#define` (copia texto) | `No such file or directory` |
| Compilación | Traduce cada `.cpp` a código objeto (`.o`) | Errores de sintaxis y de tipos |
| Enlazado | Une los `.o` y las bibliotecas en un ejecutable | `undefined reference to ...` |

```cpp
#include <iostream>   // declara std::cout

int main() {          // punto de entrada del programa
    std::cout << "Hola\n";
    return 0;         // 0 = terminó bien
}
```

**Errores típicos.** Olvidar el `;`, olvidar `std::`, y leer solo el último error:
el que importa casi siempre es el **primero** de la lista.

**Ejercicios**

- 1.1 Escribe un programa que imprima tu nombre y, en otra línea, el resultado de `2 + 3`.
- 1.2 Quita un `;` a propósito, compila y localiza en el mensaje el archivo, la línea y la columna.
- 1.3 Lee un número entero del teclado con `std::cin` e imprime su doble.

---

## 2. Tipos y variables

**Idea.** Cada variable tiene un tipo fijo decidido al compilar. El tipo determina
cuánta memoria ocupa y qué operaciones admite.

| Tipo | Tamaño habitual (Linux x86-64) | Uso |
|------|--------------------------------|-----|
| `int` | 4 bytes | Contadores, índices pequeños |
| `size_t` | 8 bytes, sin signo | Tamaños e índices de memoria |
| `float` | 4 bytes, ~7 cifras | Reales en simple precisión (habitual en GPU) |
| `double` | 8 bytes, ~16 cifras | Reales en doble precisión |
| `bool` | 1 byte | `true` / `false` |
| `char` | 1 byte | Un carácter |

```cpp
int n = 10;
double dx = 1.0 / n;      // 1.0 es double: división real
const double pi = 3.141592653589793;  // const: no se puede modificar
auto steps = 100;         // auto: el compilador deduce el tipo (int)
```

**Errores típicos**

- **División entera:** `7 / 2` vale `3`. Para obtener `3.5`, al menos un operando debe ser real: `7 / 2.0`.
- **Variable sin inicializar:** `int x;` contiene basura y leerla es comportamiento indefinido. Inicializa siempre.
- **Mezclar con signo y sin signo:** comparar `int` con `size_t` genera avisos y errores sutiles.

**Ejercicios**

- 2.1 Imprime `sizeof` de cada tipo de la tabla y compáralo con ella.
- 2.2 Imprime `7 / 2`, `7 / 2.0` y `7 % 2`. Explica cada resultado en un comentario.
- 2.3 Suma `0.1` diez millones de veces, una vez acumulando en `float` y otra en `double`. El valor exacto es 1 000 000. ¿Cuál se desvía más y por qué? (Esto importa: en GPU se usa mucho `float`.)
- 2.4 Declara una variable `const` e intenta modificarla. Lee el error del compilador.

---

## 3. Control de flujo

```cpp
for (int i = 0; i < n; ++i) {       // i va de 0 a n-1
    if (i % 2 == 0) {
        std::cout << i << " es par\n";
    } else {
        std::cout << i << " es impar\n";
    }
}

double t = 0.0;
while (t < 1.0) {                    // se repite mientras la condición sea cierta
    t += 0.25;
}

int intentos = 0;
do {                                 // el cuerpo se ejecuta al menos una vez
    ++intentos;
} while (intentos < 3);              // la condición se comprueba al final; lleva ';'

for (int i = 0; i < 10; ++i) {
    if (i == 2) continue;            // salta directamente a la siguiente iteración
    if (i == 5) break;               // sale del bucle
    std::cout << i << '\n';          // imprime 0 1 3 4
}

int opcion = 2;
switch (opcion) {                    // solo con enteros, char o enum
    case 1:
        std::cout << "uno\n";
        break;                       // sin break, sigue ejecutando el case siguiente
    case 2:
    case 3:                          // varios case pueden compartir código
        std::cout << "dos o tres\n";
        break;
    default:                         // ningún case coincide
        std::cout << "otro\n";
}
```

**Cuándo usar cada uno**

- `for`: sabes cuántas vueltas hay (recorrer índices).
- `while`: repites mientras se cumpla algo que puede ser falso desde el principio.
- `do-while`: la condición depende de algo que se calcula dentro del bucle, así que hace falta al menos una vuelta.
- `switch`: eliges entre varios valores concretos de un entero; es más legible que una cadena de `else if`.

**Errores típicos**

- **Fallo por uno:** `i <= n` en lugar de `i < n` recorre un elemento de más.
- **`=` frente a `==`:** `if (x = 0)` asigna, no compara. `-Wall` lo avisa.
- **Comparar reales con `==`:** casi nunca funciona; compara con una tolerancia (`std::abs(a - b) < 1e-12`).
- **Olvidar `break` en un `case`:** la ejecución "cae" al siguiente `case`. `-Wextra` lo avisa.
- **`break` en bucles anidados:** solo sale del bucle más interno, no de todos.
- **Olvidar el `;` tras `do { } while (...)`:** error de compilación.

**Ejercicios**

- 3.1 Imprime los múltiplos de 3 entre 1 y 30.
- 3.2 Calcula la suma `1 + 2 + ... + 100` con un bucle (resultado: 5050).
- 3.3 Con dos bucles anidados, imprime una tabla de 3 filas por 4 columnas donde cada casilla sea `fila * 4 + columna`. La última casilla debe valer 11.
- 3.4 Aproxima `pi` con la serie de Leibniz `4 * (1 - 1/3 + 1/5 - 1/7 + ...)` hasta que el término sea menor que `1e-6`. Cuenta cuántas iteraciones hacen falta.
- 3.5 Resuelve 3.4 otra vez, ahora con `do-while`. ¿Sale el mismo número de iteraciones? ¿Qué versión te resulta más clara?
- 3.6 Con un `switch`, imprime el nombre de una operación según un `char`: `'+'` → `suma`, `'-'` → `resta`, `'*'` → `producto`, cualquier otro → `desconocida`.
- 3.7 Recorre los números del 1 al 50. Sáltate los múltiplos de 3 con `continue` y termina con `break` en el primer número cuyo cuadrado sea mayor que 1000. El último número impreso debe ser 31.

---

## 4. Funciones

**Idea.** Una función tiene tipo de retorno, nombre y parámetros con tipo. Por
defecto los argumentos se pasan **por valor**: la función recibe una copia.

```cpp
double square(double x) {      // recibe una copia de x
    return x * x;
}

void print_line(int n);        // declaración: dice que existe

int main() {
    print_line(3);             // se puede usar antes de definirla
    return 0;
}

void print_line(int n) {       // definición: dice cómo funciona
    for (int i = 0; i < n; ++i) std::cout << '-';
    std::cout << '\n';
}
```

**Errores típicos.** Olvidar el `return` en una función que no es `void`
(comportamiento indefinido), y esperar que una función modifique un argumento
pasado por valor.

**Ejercicios**

- 4.1 Escribe `double mean(double a, double b)` y pruébala.
- 4.2 Escribe `bool is_even(int n)`.
- 4.3 Escribe `void add_one(int x)` que sume 1 a `x`. Llámala desde `main` e imprime la variable después. ¿Por qué no cambió? (La solución llega en el módulo 5.)
- 4.4 Escribe `double integrate(double a, double b, int n)` que integre `x*x` entre `a` y `b` con la regla del trapecio. Entre 0 y 1 debe acercarse a `1/3` al aumentar `n`.

---

## 5. Punteros y referencias

**Idea.** La memoria es una fila de bytes numerados; ese número es la dirección.

| Concepto | Sintaxis | Qué es |
|----------|----------|--------|
| Dirección de una variable | `&x` | Dónde vive `x` |
| Puntero | `double* p = &x;` | Variable que guarda una dirección |
| Desreferenciar | `*p` | El valor que hay en esa dirección |
| Puntero nulo | `nullptr` | "No apunta a nada" |
| Referencia | `double& r = x;` | Otro nombre para `x`; no puede ser nula ni reasignarse |

```cpp
double x = 2.0;
double* p = &x;    // p guarda la dirección de x
*p = 5.0;          // ahora x vale 5.0

void scale(double& v, double k) { v *= k; }      // modifica el original
double norm(const std::vector<double>& v);        // no copia y no modifica
```

Regla práctica para parámetros:

| Quiero... | Uso |
|-----------|-----|
| Leer un tipo pequeño (`int`, `double`) | Por valor |
| Leer algo grande sin copiarlo | `const T&` |
| Modificar el original | `T&` |
| Trabajar con un bloque de memoria cruda (lo habitual en CUDA) | `T*` más el tamaño |

**Errores típicos**

- Desreferenciar `nullptr` o un puntero sin inicializar: el programa se cae (`Segmentation fault`).
- Devolver la dirección o una referencia de una variable local: la variable muere al salir de la función.

**Ejercicios**

- 5.1 Declara un `int`, imprime su valor, su dirección (`&x`) y el valor a través de un puntero.
- 5.2 Arregla el ejercicio 4.3 de dos formas: con una referencia y con un puntero.
- 5.3 Escribe `void swap_values(double& a, double& b)` que intercambie dos valores.
- 5.4 Escribe una función que reciba un puntero a `double` y un tamaño `n`, y ponga a cero los `n` elementos. Pruébala con un array de 5 elementos.
- 5.5 Desreferencia a propósito un `nullptr` y lee el informe del sanitizer: aprende a reconocerlo.

---

## 6. Arrays y memoria

**Idea.** Hay dos zonas de memoria.

| | Stack | Heap |
|-|-------|------|
| Quién la gestiona | El compilador | Tú |
| Vida | Hasta la `}` del bloque | Hasta que la liberas |
| Tamaño | Pequeño (pocos MB) | Grande (la RAM disponible) |
| Sintaxis | `double a[10];` | `double* a = new double[n];` ... `delete[] a;` |

```cpp
int n = 1000;
double* u = new double[n];   // reserva n doubles en el heap
for (int i = 0; i < n; ++i) u[i] = 0.0;
delete[] u;                  // libera; cada new[] necesita su delete[]
```

**Malla 2D en un array 1D.** Una malla de `ny` filas por `nx` columnas se guarda
en un único bloque contiguo de `nx * ny` elementos. El elemento de la fila `i` y
la columna `j` está en:

```cpp
int idx = i * nx + j;
```

Así es exactamente como se guardan las mallas en GPU, por eso conviene que este
índice te salga sin pensar.

**Errores típicos**

- **Fuera de rango:** `u[n]` no existe (el último es `u[n-1]`). C++ no lo comprueba; el sanitizer sí.
- **Fuga de memoria:** un `new[]` sin su `delete[]`.
- **Usar tras liberar** o liberar dos veces.
- **`sizeof` de un puntero** devuelve 8 (el tamaño del puntero), no el tamaño del array: el tamaño hay que guardarlo aparte.

**Ejercicios**

- 6.1 Reserva un array de `n` elementos en el heap, rellénalo con `i * i`, imprime la suma y libéralo. Para `n = 10` la suma es 285.
- 6.2 Provoca a propósito, uno por uno, un acceso fuera de rango, una fuga y un uso tras liberar. Lee cada informe del sanitizer.
- 6.3 Reserva una malla de `ny = 3` por `nx = 4` en un array 1D. Rellena cada casilla con `10 * i + j` e imprímela como tabla. Comprueba que la casilla `(i = 2, j = 1)` está en el índice 9 y vale 21.
- 6.4 Sobre la misma malla, escribe las fórmulas inversas: dado `idx`, recupera `i` y `j`.

---

## 7. `std::vector`

**Idea.** Un array dinámico que conoce su tamaño y libera su memoria solo. En
código de CPU es la opción por defecto.

```cpp
#include <vector>

std::vector<double> u(n, 0.0);   // n elementos inicializados a 0.0
u[3] = 1.5;                      // acceso sin comprobación
u.at(3) = 1.5;                   // acceso con comprobación de rango
u.push_back(2.0);                // añade al final
std::cout << u.size() << '\n';

for (double v : u) { /* recorre copias */ }
for (double& v : u) { v *= 2; }  // recorre y modifica

double* raw = u.data();          // puntero al bloque interno
```

`u.data()` es el puente con CUDA: las funciones de copia a la GPU piden un
puntero crudo y un número de bytes (`u.size() * sizeof(double)`).

**Errores típicos.** Pasar un vector por valor a una función (copia todos los
datos) y guardar un puntero de `data()` y luego hacer `push_back` (el bloque
puede moverse y el puntero queda inválido).

**Ejercicios**

- 7.1 Repite el 6.1 con `std::vector`. Ya no hay `delete[]`.
- 7.2 Escribe `double max_value(const std::vector<double>& v)`.
- 7.3 Escribe `void fill_linear(std::vector<double>& v, double a, double b)` que rellene `v` con valores equiespaciados de `a` a `b` (ambos incluidos). Con 5 elementos entre 0 y 1: `0 0.25 0.5 0.75 1`.
- 7.4 Pasa `v.data()` y `v.size()` a tu función del ejercicio 5.4 y comprueba que el vector queda a cero.

---

## 8. `struct` y clases

**Idea.** Un `struct` agrupa datos relacionados y las funciones que operan sobre
ellos. `class` es lo mismo, pero con los miembros privados por defecto.

```cpp
struct Vec2 {
    double x;
    double y;

    double norm() const {              // const: no modifica el objeto
        return std::sqrt(x * x + y * y);   // necesita #include <cmath>
    }
};

Vec2 v{3.0, 4.0};
std::cout << v.norm() << '\n';         // 5
```

**Constructor y destructor.** El constructor se ejecuta al crear el objeto y el
destructor al destruirlo. Reservar un recurso en el constructor y liberarlo en
el destructor se llama RAII, y es lo que hace `std::vector` por dentro.

```cpp
struct Buffer {
    int n;
    double* data;

    Buffer(int size) : n(size), data(new double[size]) {}   // reserva
    ~Buffer() { delete[] data; }                             // libera
};
```

**Error típico.** Copiar un objeto como `Buffer` (`Buffer b = a;`): las dos
copias comparten el mismo puntero y lo liberan dos veces. Por ahora, pásalo
siempre por referencia.

**Ejercicios**

- 8.1 Escribe el `struct Vec2` y añade una función `Vec2 add(const Vec2& a, const Vec2& b)`.
- 8.2 Escribe un `struct Grid` con `nx`, `ny` y un `std::vector<double>` para los datos. Añade un constructor que reserve `nx * ny` ceros.
- 8.3 Añade a `Grid` un método `double& at(int i, int j)` que devuelva la casilla usando el índice del módulo 6. Repite el ejercicio 6.3 con él.
- 8.4 Escribe el `Buffer` del ejemplo, añade un mensaje en el constructor y otro en el destructor, y crea uno dentro de un bloque `{ }`. Observa cuándo se imprime cada mensaje.

---

## 9. Varios archivos y headers

**Idea.** El header (`.h`) declara qué existe; el `.cpp` define cómo funciona.
Cada `.cpp` se compila por separado y luego se enlazan.

```cpp
// grid.h
#pragma once               // evita incluir el archivo dos veces
#include <vector>

struct Grid {
    int nx, ny;
    std::vector<double> data;
    Grid(int nx, int ny);
    double& at(int i, int j);
};
```

```cpp
// grid.cpp
#include "grid.h"

Grid::Grid(int nx, int ny) : nx(nx), ny(ny), data(nx * ny, 0.0) {}
```

```bash
g++ -std=c++17 -Wall -Wextra main.cpp grid.cpp -o main
```

Cuando hay muchos archivos, escribir este comando a mano no escala: para eso
existe CMake, que genera las órdenes de compilación a partir de un
`CMakeLists.txt`.

**Errores típicos.** `undefined reference` (declaraste algo en el `.h` pero
olvidaste compilar o escribir el `.cpp`) y `multiple definition` (definiste una
función en un header incluido desde varios `.cpp`).

**Ejercicios**

- 9.1 Separa tu `Grid` del módulo 8 en `grid.h`, `grid.cpp` y `main.cpp`. Compila los tres.
- 9.2 Compila solo `main.cpp` y lee el error de enlazado. Identifica qué símbolo falta.
- 9.3 Escribe un `CMakeLists.txt` mínimo para el 9.1 y compila con `cmake -B build && cmake --build build`.

---

## 10. Puente hacia CUDA

Lo que has practicado aparece en CUDA casi sin cambios:

| En C++ | En CUDA |
|--------|---------|
| `new double[n]` / `delete[]` | `cudaMalloc` / `cudaFree` (memoria de la GPU) |
| Puntero crudo + tamaño | Así se pasan los datos a un kernel |
| `n * sizeof(double)` | Las reservas y copias se miden en bytes |
| `idx = i * nx + j` | El índice de la malla dentro de cada hilo |
| Bucle `for` sobre la malla | Desaparece: cada hilo de GPU hace una casilla |
| `v.data()` | Origen o destino de `cudaMemcpy` |

Dos detalles de sintaxis que verás desde el primer día:

- **Puntero a puntero.** `cudaMalloc(void** devPtr, size_t size)` necesita
  modificar tu puntero, así que le pasas su dirección: `cudaMalloc(&d_u, bytes)`.
  Es la misma idea que el ejercicio 5.2, un nivel más arriba.
- **Dos memorias distintas.** Un puntero de GPU no se puede desreferenciar desde
  código de CPU, y al revés. Convención habitual: prefijo `h_` para host (CPU) y
  `d_` para device (GPU).

**Ejercicios (todavía en CPU)**

- 10.1 Escribe `void allocate(double** p, int n)` que reserve `n` doubles y deje el resultado en `*p`. Llámala con `allocate(&u, n)`, usa el array y libéralo.
- 10.2 Escribe `void copy_bytes(double* dst, const double* src, size_t bytes)` con `std::memcpy` (`#include <cstring>`) y úsala para copiar un vector en otro. Fíjate en que el tercer argumento son bytes, no elementos.

---

## 11. Proyecto final: laplaciano en una malla 2D

Reúne todo el curso y es, en pequeño, el núcleo del solver de `flux`: una malla
`(i, j)` guardada en un array 1D, periódica en una dirección (como el ángulo
`theta` del cilindro) y con contorno fijo en la otra (como el radio).

### Parte A: difusión 1D

Malla de `n` puntos, con `u_new[i] = u[i] + r * (u[i-1] - 2*u[i] + u[i+1])` en
los puntos interiores y los dos extremos fijos a 0.

- A.1 Con `n = 11`, `u[5] = 1`, el resto a 0 y `r = 0.25`, tras **un** paso debe quedar `u[4] = 0.25`, `u[5] = 0.5`, `u[6] = 0.25` y la suma total igual a 1.
- A.2 Usa dos arrays (`u` y `u_new`) e intercámbialos en cada paso. ¿Qué pasa si escribes el resultado sobre el mismo array que estás leyendo?
- A.3 Avanza 100 pasos e imprime el máximo cada 10: debe decrecer siempre.
- A.4 Repite con `r = 0.6`. El esquema explícito solo es estable si `r <= 0.5`: observa cómo la solución oscila y crece.

### Parte B: malla 2D periódica

Malla de `ni` filas por `nj` columnas en un array 1D, con `idx = i * nj + j`.
La dirección `j` es periódica; las filas `i = 0` e `i = ni - 1` son contorno fijo.

- B.1 Escribe una función que devuelva el vecino periódico de `j`. Cuidado: en C++ `-1 % nj` vale `-1`, no `nj - 1`; usa `(j - 1 + nj) % nj`.
- B.2 Aplica el esquema de 5 puntos `u_new = u + r * (arriba + abajo + izquierda + derecha - 4*u)` en las filas interiores.
- B.3 Coloca un 1 en una casilla de la columna `j = 0` y comprueba que tras un paso el valor aparece también en la columna `j = nj - 1`.
- B.4 Organízalo en `grid.h`, `grid.cpp` y `main.cpp`, y cambia los `std::vector` por punteros crudos reservados con tu `allocate` del 10.1.

Cuando la parte B funcione sin avisos ni informes del sanitizer, el paso a CUDA
consiste en sustituir los dos bucles sobre `(i, j)` por un kernel.
