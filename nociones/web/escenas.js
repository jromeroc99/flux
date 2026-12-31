/* Una escena por lección. Azul = CPU (host), verde = GPU (device), amarillo = lo que ocurre ahora, rojo = error. */
window.ESCENAS = (() => {
  const E = (alto) => new Escena(alto);
  const rango = (n, f) => Object.assign({}, ...Array.from({ length: n }, (_, i) => f(i)));

  return {
    compilacion: () => E(230)
      .texto('f1', 78, 30, 'Preprocesado', { ancla: 'middle' }).texto('f2', 240, 30, 'Compilación', { ancla: 'middle' }).texto('f3', 402, 30, 'Enlazado', { ancla: 'middle' })
      .caja('lib', 337, 135, 130, 36, 'libstdc++', { op: 0 })
      .caja('inc', 13, 135, 130, 36, '<iostream>', { op: 0 })
      .caja('m', 13, 60, 130, 50, 'main.cpp', { color: 'host' })
      .texto('falta', 240, 160, 'falta std::cout', { ancla: 'middle', color: 'mal', op: 0 })
      .texto('sal', 402, 160, 'Hola', { ancla: 'middle', color: 'host', op: 0, tam: 20 })
      .paso('Empiezas con main.cpp, que solo es texto. El procesador no sabe ejecutarlo.')
      .paso('El #include nombra otro archivo: la cabecera <iostream>.', { inc: { op: 1, color: 'activo' } })
      .paso('El preprocesador pega el texto de la cabecera dentro del tuyo.', { inc: { dy: -65, op: 0 }, m: { txt: 'main + inc', color: 'activo' } })
      .paso('El compilador traduce ese texto a código máquina: el archivo objeto main.o.', { m: { dx: 162, txt: 'main.o', color: 'host' } })
      .paso('main.o usa std::cout, pero no lo contiene. Solo anota que falta.', { falta: { op: 1 } })
      .paso('El enlazador busca lo que falta en las bibliotecas y lo une todo.', { m: { dx: 324, d: 0.6 }, falta: { op: 0 }, lib: { op: 1, color: 'activo' } })
      .paso('Ya tienes un ejecutable. Si el enlazador no encuentra algo, verás «undefined reference».', { lib: { dy: -65, op: 0 }, m: { txt: 'main', color: 'activo' }, sal: { op: 1, d: 0.8 } }),

    tipos: () => E(250)
      .texto('ti', 20, 30, 'int').fila('i', 20, 40, 4, 38, 34, () => '', { color: 'host' })
      .texto('td', 20, 104, 'double').fila('d', 20, 114, 8, 38, 34, () => '', { color: 'host' })
      .texto('bi', 190, 63, '4 bytes').texto('bd', 340, 137, '8 bytes')
      .caja('a', 20, 185, 60, 42, '7').texto('op', 95, 212, '/').caja('b', 120, 185, 60, 42, '2')
      .texto('eq', 195, 212, '=').caja('r', 220, 185, 90, 42, '?')
      .paso('El tipo decide cuántos bytes ocupa la variable. Un int ocupa 4 y un double, 8.')
      .paso('El tipo también decide la operación. Aquí 7 y 2 son int.', { a: { color: 'activo' }, b: { color: 'activo' } })
      .paso('Con dos enteros la división es entera: calcula 3.5 y descarta los decimales.', { r: { txt: '3', color: 'mal' } })
      .paso('Escribe 2.0 y ese operando pasa a ser double.', { b: { txt: '2.0', color: 'host' }, a: { color: 'neutro' }, r: { txt: '?', color: 'neutro' } })
      .paso('El 7 se convierte a double antes de operar. Ahora el resultado conserva los decimales.', { a: { txt: '7.0', color: 'host' }, r: { txt: '3.5', color: 'host', d: 0.7 } }),

    bucle: () => {
      const e = E(230).texto('c0', 20, 28, 'for (int i = 0; i < 10; ++i)').texto('c1', 20, 52, 'i == 2: continue    i == 5: break')
        .fila('n', 11, 85, 10, 46, 40, (i) => i).caja('i', 11, 132, 43, 30, 'i', { color: 'activo' }).texto('sal', 20, 205, 'Salida:');
      ['0', '1', '3', '4'].forEach((v, k) => e.texto('s' + k, 110 + k * 30, 205, v, { op: 0, color: 'host' }));
      return e.paso('El bucle empieza con i = 0. Antes de cada vuelta comprueba que i < 10.')
        .paso('Vuelta 0: ninguna condición salta, así que imprime 0.', { n0: { color: 'host' }, s0: { op: 1, d: 0.4 } })
        .paso('Al acabar la vuelta, ++i avanza y se repite el cuerpo.', { i: { dx: 46 }, n1: { color: 'host', d: 0.6 }, s1: { op: 1, d: 0.8 } })
        .paso('Con i = 2 actúa continue: salta a la vuelta siguiente sin imprimir.', { i: { dx: 92 }, n2: { color: 'mal', d: 0.6 } })
        .paso('El bucle sigue: imprime 3.', { i: { dx: 138 }, n3: { color: 'host', d: 0.6 }, s2: { op: 1, d: 0.8 } })
        .paso('Y también 4.', { i: { dx: 184 }, n4: { color: 'host', d: 0.6 }, s3: { op: 1, d: 0.8 } })
        .paso('Con i = 5 actúa break: sale del bucle y los demás valores no se visitan.', { i: { dx: 230, color: 'mal' }, n5: { color: 'mal', d: 0.6 }, ...rango(4, (k) => ({ ['n' + (k + 6)]: { op: 0.25, d: 0.9 } })) });
    },

    funciones: () => E(240)
      .caja('main', 15, 20, 205, 200, 'main', { titulo: 1 }).caja('fn', 260, 20, 205, 200, 'add_one(int x)', { titulo: 1, op: 0 })
      .texto('ln', 40, 105, 'n').caja('n', 65, 78, 110, 44, '5', { color: 'host' })
      .texto('lx', 285, 105, 'x', { op: 0 }).caja('x', 65, 78, 110, 44, '5', { color: 'host', op: 0 })
      .texto('op', 310, 165, '++x;', { op: 0 })
      .paso('En main vive la variable n, que vale 5.')
      .paso('Al llamar a add_one(n) se crea un espacio nuevo para la función.', { fn: { op: 1 } })
      .paso('El argumento viaja por valor: x recibe una copia del 5.', { x: { op: 1, dx: 245 }, lx: { op: 1, d: 0.6 } })
      .paso('La función suma 1, pero a su copia.', { op: { op: 1 }, x: { txt: '6', color: 'activo', d: 0.4 } })
      .paso('Al terminar, su espacio desaparece y la copia muere con él.', { fn: { op: 0 }, x: { op: 0 }, lx: { op: 0 }, op: { op: 0 } })
      .paso('En main, n sigue valiendo 5. Para cambiarla hará falta una referencia o un puntero.', { n: { color: 'activo' } }),

    punteros: () => E(240)
      .fila('m', 25, 90, 6, 72, 50, () => '').fila('dir', 25, 145, 6, 72, 26, (i) => ['0x10', '0x18', '0x20', '0x28', '0x30', '0x38'][i], { borde: 0 })
      .texto('lx', 60, 75, 'x', { op: 0, ancla: 'middle' }).texto('lp', 348, 75, 'p', { op: 0, ancla: 'middle' })
      .flecha('f1', 348, 178, 348, 210, {}).flecha('f2', 348, 210, 60, 210, {}).flecha('f3', 60, 210, 60, 176, {})
      .texto('cod', 25, 32, 'double x = 2.0;', { op: 0, tam: 18 })
      .paso('La memoria es una fila de casillas. Cada una tiene una dirección, que es solo un número.')
      .paso('x ocupa una casilla y guarda un 2.0.', { cod: { op: 1 }, lx: { op: 1 }, m0: { txt: '2.0', color: 'host' } })
      .paso('p es otra variable con su propia casilla. Lo que guarda es la dirección de x.', { cod: { txt: 'double* p = &x;' }, lp: { op: 1 }, m4: { txt: '0x10', color: 'activo' }, dir0: { color: 'activo' } })
      .paso('Por eso decimos que p apunta a x.', { f1: { p: 1 }, f2: { p: 1, d: 0.6 }, f3: { p: 1, d: 1.2 } })
      .paso('*p significa «ve a esa dirección». Escribir ahí cambia x sin nombrarla.', { cod: { txt: '*p = 5.0;' }, m0: { txt: '5.0', color: 'activo', d: 0.6 }, m4: { color: 'host' } }),

    indice: () => {
      const e = E(270).texto('t', 20, 24, 'Malla: ny = 3 filas, nx = 4 columnas');
      const pos = (k) => [164 + (k % 4) * 38, 45 + Math.floor(k / 4) * 38];
      for (let k = 0; k < 12; k++) { const [x, y] = pos(k); e.caja('c' + k, x, y, 35, 35, `${Math.floor(k / 4)},${k % 4}`, { color: ['host', 'neutro', 'gpu'][Math.floor(k / 4)] }); }
      for (let k = 0; k < 12; k++) e.texto('n' + k, 29.5 + k * 38, 232, String(k), { ancla: 'middle', op: 0 });
      e.texto('f', 240, 262, '', { ancla: 'middle', op: 0, tam: 18 });
      const baja = (f) => rango(4, (j) => { const k = f * 4 + j, [x, y] = pos(k); return { ['c' + k]: { dx: 12 + k * 38 - x, dy: 175 - y, d: j * 0.12 }, ['n' + k]: { op: 1, d: 0.8 } }; });
      return e.paso('Tú piensas en una malla con filas y columnas. Cada casilla es (i, j).')
        .paso('La memoria solo tiene una dimensión. La fila 0 se coloca primero.', baja(0))
        .paso('La fila 1 va justo detrás: empieza en el índice 4, que es nx.', baja(1))
        .paso('Y la fila 2 empieza en el 8, que es 2 · nx.', baja(2))
        .paso('Para llegar a (2, 1) saltas dos filas enteras y avanzas una columna.', { c9: { color: 'activo' }, f: { op: 1, txt: 'idx = i * nx + j = 2 * 4 + 1 = 9' } });
    },

    vector: () => E(250)
      .caja('v', 20, 25, 150, 40, 'size 3 / cap 3').texto('lv', 180, 51, 'std::vector v')
      .fila('a', 20, 105, 3, 45, 38, (i) => i + 1, { color: 'host' }).flecha('fa', 60, 68, 60, 100, { p: 1 })
      .fila('b', 210, 105, 6, 43, 38, () => '', { op: 0, guion: 1 }).flecha('fb', 140, 68, 215, 100, {})
      .texto('raw', 20, 220, 'raw = v.data()', { op: 0 }).flecha('fr', 60, 200, 60, 148, {})
      .fila('k', 20, 105, 3, 45, 38, (i) => i + 1, { color: 'host', op: 0 })
      .texto('mal', 180, 220, 'apunta a memoria liberada', { op: 0, color: 'mal' })
      .paso('El vector guarda un puntero a un bloque del heap, su tamaño y su capacidad.')
      .paso('v.data() te da ese mismo puntero crudo, el que pedirá CUDA.', { raw: { op: 1 }, fr: { p: 1, d: 0.3 } })
      .paso('Haces push_back(4), pero el bloque está lleno. El vector reserva otro mayor.', rango(6, (i) => ({ ['b' + i]: { op: 1 } })))
      .paso('Copia los elementos y añade el nuevo.', { ...rango(3, (i) => ({ ['k' + i]: { op: 1, dx: 190 - i * 2, d: i * 0.15 } })), b3: { txt: '4', color: 'activo', d: 1 } })
      .paso('Libera el bloque antiguo y apunta al nuevo.', { ...rango(3, (i) => ({ ['a' + i]: { op: 0.25, color: 'mal', txt: '' } })), fa: { op: 0 }, fb: { p: 1 }, v: { txt: 'size 4 / cap 6' } })
      .paso('Tu puntero raw no se ha enterado. Pide data() otra vez después de cambiar el tamaño.', { fr: { color: 'mal' }, mal: { op: 1 } }),

    raii: () => E(250)
      .texto('ab', 20, 32, '{').texto('ci', 20, 235, '}')
      .texto('st', 40, 32, 'Stack').texto('hp', 270, 32, 'Heap')
      .caja('a', 40, 50, 150, 55, 'Buffer a', { op: 0, color: 'host' }).caja('b', 40, 145, 150, 55, 'Buffer b', { op: 0, color: 'host' })
      .fila('h', 270, 58, 4, 46, 40, () => '', { op: 0, color: 'activo' })
      .flecha('fa', 192, 77, 265, 77, {}).flecha('fb', 192, 165, 265, 102, {})
      .texto('m', 215, 235, '', { op: 0, color: 'mal' })
      .paso('Dentro del bloque { } vas a crear un Buffer de 4 elementos.')
      .paso('El constructor se ejecuta solo y reserva la memoria con new[].', { a: { op: 1 }, ...rango(4, (i) => ({ ['h' + i]: { op: 1, d: 0.6 } })), fa: { p: 1, d: 0.6 } })
      .paso('Al llegar a la llave de cierre se ejecuta el destructor, que llama a delete[].', { ci: { color: 'activo' }, ...rango(4, (i) => ({ ['h' + i]: { op: 0, d: 0.5 } })), fa: { op: 0, d: 0.5 }, a: { op: 0, d: 1 } })
      .paso('Repite, pero ahora copia: Buffer b = a. Solo se copia el puntero, no los datos.', { ci: { color: 'neutro' }, a: { op: 1 }, fa: { op: 1 }, ...rango(4, (i) => ({ ['h' + i]: { op: 1 } })), b: { op: 1, d: 0.6 }, fb: { p: 1, d: 0.9 } })
      .paso('Al salir se destruye b y libera el bloque. a todavía apunta ahí.', { b: { op: 0 }, fb: { op: 0 }, ...rango(4, (i) => ({ ['h' + i]: { op: 0.35, color: 'mal', d: 0.4 } })), fa: { color: 'mal', d: 0.6 } })
      .paso('Después se destruye a y libera el mismo bloque otra vez: error.', { a: { color: 'mal' }, m: { op: 1, txt: 'doble delete[]' } }),

    archivos: () => E(260)
      .caja('h', 175, 15, 130, 40, 'grid.h', { color: 'activo' })
      .flecha('h1', 200, 58, 110, 88).flecha('h2', 280, 58, 370, 88)
      .caja('m', 30, 92, 140, 42, 'main.cpp', { color: 'host' }).caja('g', 310, 92, 140, 42, 'grid.cpp', { color: 'host' })
      .caja('x', 170, 205, 140, 42, 'main', { op: 0, color: 'host' })
      .texto('er', 240, 190, 'undefined reference: Grid::at', { op: 0, color: 'mal', ancla: 'middle' })
      .paso('grid.h declara qué existe. grid.cpp define cómo funciona.')
      .paso('Los dos .cpp incluyen el header, así que ambos conocen las declaraciones.', { h1: { p: 1 }, h2: { p: 1 } })
      .paso('Cada .cpp se compila por su cuenta. main.cpp llama a Grid::at fiándose de la declaración.', { h: { op: 0.35, color: 'neutro' }, h1: { op: 0 }, h2: { op: 0 }, m: { txt: 'main.o', color: 'activo' }, g: { txt: 'grid.o', color: 'activo', d: 0.5 } })
      .paso('Si olvidas grid.o, el enlazador no encuentra la definición.', { g: { op: 0.2 }, er: { op: 1, d: 0.4 } })
      .paso('Con los dos objetos, el enlazador une cada llamada con su definición.', { er: { op: 0 }, g: { op: 0, dx: -140, dy: 113, d: 0.6 }, m: { op: 0, dx: 140, dy: 113, d: 0.6 }, x: { op: 1, d: 1 } }),

    puente: () => E(250)
      .caja('H', 10, 15, 220, 220, 'CPU (host)', { titulo: 1, color: 'host' }).caja('G', 250, 15, 220, 220, 'GPU (device)', { titulo: 1, color: 'gpu' })
      .texto('lh', 25, 78, 'h_u').fila('h', 25, 88, 4, 49, 38, (i) => i + 1)
      .texto('ld', 265, 78, 'd_u', { op: 0 }).fila('d', 265, 88, 4, 49, 38, () => '', { op: 0 })
      .fila('c', 25, 88, 4, 49, 38, (i) => i + 1, { op: 0, color: 'activo' })
      .texto('cod', 25, 185, '', { op: 0 }).texto('mal', 25, 215, '', { op: 0, color: 'mal' })
      .paso('Hay dos memorias separadas: la de la CPU y la de la tarjeta gráfica.')
      .paso('cudaMalloc reserva en la GPU. Es el equivalente a new[].', { ld: { op: 1 }, ...rango(4, (i) => ({ ['d' + i]: { op: 1 } })) })
      .paso('cudaMemcpy copia los bytes de un lado al otro. Nada cruza por sí solo.', { ...rango(4, (i) => ({ ['c' + i]: { op: 1, dx: 240, d: i * 0.15 } })) })
      .paso('Si la CPU intenta usar d_u[0], usa una dirección que no es suya y el programa se cae.', { cod: { op: 1, txt: 'd_u[0] = 1;' }, mal: { op: 1, txt: 'Segmentation fault', d: 0.7 }, c0: { color: 'mal', d: 0.5 } })
      .paso('Usa los prefijos h_ y d_ para saber siempre de qué memoria es cada puntero.', { cod: { op: 0 }, mal: { op: 0 }, lh: { color: 'host' }, ld: { color: 'gpu' }, ...rango(4, (i) => ({ ['c' + i]: { color: 'gpu' } })) }),

    stencil: () => {
      const e = E(290).texto('t', 20, 25, 'u').texto('t2', 262, 25, 'u_new');
      for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) {
        const borde = i === 0 || i === 4;
        e.caja(`a${i}${j}`, 15 + j * 53, 38 + i * 42, 50, 39, i === 2 && j === 0 ? '1' : '0', { color: i === 2 && j === 0 ? 'host' : 'neutro', guion: borde });
        e.caja(`b${i}${j}`, 257 + j * 53, 38 + i * 42, 50, 39, borde ? '0' : '', { guion: borde });
      }
      e.texto('f', 240, 275, '', { ancla: 'middle', op: 0 });
      return e.paso('Malla de 5 × 4 con un 1 en (2, 0). Las filas de borde, a trazos, son contorno fijo.')
        .paso('Para calcular una casilla necesitas su valor y el de sus cuatro vecinas.', { a11: { color: 'activo' }, a01: { color: 'activo' }, a21: { color: 'activo' }, a10: { color: 'activo' }, a12: { color: 'activo' }, b11: { color: 'activo', txt: '0', d: 0.7 } })
        .paso('En (1, 0) la vecina de abajo vale 1. Con r = 0.25 recibe un cuarto.', { a11: { color: 'neutro' }, a01: { color: 'neutro' }, a12: { color: 'neutro' }, a21: { color: 'neutro' }, b11: { color: 'neutro' }, a20: { color: 'activo' }, b10: { txt: '.25', color: 'activo', d: 0.7 }, f: { op: 1, txt: '0 + 0.25 * (0 + 1 + 0 + 0 - 0)' } })
        .paso('En (2, 3) la vecina derecha se sale. Como j es periódica, da la vuelta a j = 0.', { a10: { color: 'neutro' }, b10: { color: 'host' }, a23: { color: 'activo' }, b23: { txt: '.25', color: 'activo', d: 0.7 }, f: { txt: 'j + 1 = 4  ->  4 % 4 = 0' } })
        .paso('Al completar el paso, el 1 se ha repartido entre sus cuatro vecinas.', { a23: { color: 'neutro' }, a20: { color: 'host' }, b23: { color: 'host' }, b21: { txt: '.25', color: 'host' }, b30: { txt: '.25', color: 'host' }, b20: { txt: '0' }, b22: { txt: '0' }, b12: { txt: '0' }, b13: { txt: '0' }, b31: { txt: '0' }, b32: { txt: '0' }, b33: { txt: '0' }, f: { txt: '4 * 0.25 = 1: la suma se conserva' } });
    },

    instalacion: () => E(290)
      .caja('w', 10, 10, 460, 270, 'Windows', { titulo: 1 })
      .caja('gpu', 30, 225, 420, 40, 'Tarjeta NVIDIA', { color: 'gpu' })
      .caja('drv', 30, 175, 420, 40, 'Driver NVIDIA para Windows', { op: 0, color: 'activo' })
      .caja('l', 30, 40, 420, 125, 'WSL 2 (Ubuntu)', { titulo: 1, op: 0, color: 'host' })
      .caja('cu', 45, 118, 190, 36, 'libcuda.so', { op: 0, color: 'activo' })
      .caja('no', 250, 118, 185, 36, 'driver de Linux', { op: 0, color: 'mal' })
      .caja('tk', 45, 72, 190, 36, 'CUDA Toolkit', { op: 0, color: 'activo' })
      .caja('nv', 250, 72, 185, 36, 'nvcc en el PATH', { op: 0, color: 'activo' })
      .paso('Partes de Windows con una tarjeta NVIDIA.')
      .paso('Primero, el driver de NVIDIA. Se instala en Windows y es el único que necesitas.', { drv: { op: 1 } })
      .paso('Segundo, WSL 2: un Linux dentro de Windows.', { drv: { color: 'gpu' }, l: { op: 1 } })
      .paso('El driver de Windows aparece dentro de WSL como libcuda.so, sin que hagas nada.', { cu: { op: 1 } })
      .paso('No instales un driver de Linux dentro de WSL: sustituiría a libcuda.so y perderías la GPU.', { cu: { color: 'gpu' }, no: { op: 1 } })
      .paso('Tercero, el CUDA Toolkit dentro de WSL. Trae el compilador nvcc y las bibliotecas.', { no: { op: 0 }, tk: { op: 1, d: 0.4 } })
      .paso('Por último, añade nvcc al PATH para que la terminal y CMake lo encuentren.', { tk: { color: 'gpu' }, nv: { op: 1, d: 0.3 } }),

    kernel: () => {
      const e = E(270).caja('cpu', 15, 15, 200, 42, 'hello<<<2, 4>>>()', { color: 'host' }).texto('est', 230, 42, '');
      for (let b = 0; b < 2; b++) {
        e.caja('B' + b, 15 + b * 230, 85, 220, 95, `bloque ${b}`, { titulo: 1, op: 0 });
        for (let h = 0; h < 4; h++) e.caja(`h${b}${h}`, 25 + b * 230 + h * 51, 118, 47, 46, String(h), { op: 0, color: 'gpu' });
      }
      e.texto('s0', 15, 215, '', { op: 0 }).texto('s1', 15, 243, '', { op: 0 });
      const hilos = (b, c) => rango(4, (h) => ({ [`h${b}${h}`]: c(h) }));
      return e.paso('La CPU lanza el kernel. Los triples ángulos piden 2 bloques de 4 hilos.', { cpu: { color: 'activo' } })
        .paso('La GPU crea los dos bloques.', { cpu: { color: 'host' }, B0: { op: 1 }, B1: { op: 1 } })
        .paso('Cada bloque tiene sus hilos numerados desde 0. Son 8 hilos en total.', { ...hilos(0, () => ({ op: 1 })), ...hilos(1, () => ({ op: 1 })) })
        .paso('Todos ejecutan la misma función. Solo cambian blockIdx y threadIdx.', { ...hilos(0, () => ({ color: 'activo' })), ...hilos(1, () => ({ color: 'activo' })) })
        .paso('Los bloques no tienen orden garantizado: el 1 puede escribir antes que el 0.', { ...hilos(0, () => ({ color: 'gpu' })), s0: { op: 1, txt: 'bloque 1, hilo 0 ... 3' }, s1: { op: 1, txt: 'bloque 0, hilo 0 ... 3', d: 1.2 } })
        .paso('Mientras tanto la CPU no espera. Se detiene solo si llamas a cudaDeviceSynchronize().', { ...hilos(1, () => ({ color: 'gpu' })), cpu: { color: 'activo' }, est: { txt: 'espera a la GPU' } });
    },

    memoria: () => E(270)
      .caja('H', 10, 10, 220, 185, 'CPU', { titulo: 1, color: 'host' }).caja('G', 250, 10, 220, 185, 'GPU', { titulo: 1, color: 'gpu' })
      .texto('lh', 25, 62, 'h_u').fila('h', 25, 75, 4, 49, 40, () => '1')
      .texto('ld', 265, 62, 'd_u', { op: 0 }).fila('d', 265, 75, 4, 49, 40, () => '?', { op: 0, guion: 1 })
      .fila('c', 25, 75, 4, 49, 40, () => '1', { op: 0, color: 'host' })
      .texto('k', 265, 160, '', { op: 0 }).texto('cod', 240, 235, 'std::vector<double> h_u(n, 1.0);', { ancla: 'middle' })
      .paso('Los datos nacen en la CPU: aquí, cuatro unos.')
      .paso('Reservas en la GPU n * sizeof(double) bytes. La memoria llega sin inicializar.', { cod: { txt: 'cudaMalloc(&d_u, bytes)' }, ld: { op: 1 }, ...rango(4, (i) => ({ ['d' + i]: { op: 1 } })) })
      .paso('Copias de CPU a GPU. El primer argumento es siempre el destino.', { cod: { txt: 'cudaMemcpy(d_u, h_u, ...)' }, ...rango(4, (i) => ({ ['c' + i]: { op: 1, dx: 240, d: 0.1 * i } })) })
      .paso('El kernel trabaja sobre d_u. La copia de la CPU no cambia.', { cod: { txt: 'scale<<<blocks, threads>>>(...)' }, k: { op: 1, txt: 'd_u[idx] *= 3' }, ...rango(4, (i) => ({ ['c' + i]: { txt: '3', color: 'activo', d: 0.5 } })) })
      .paso('Para ver el resultado, lo copias de vuelta.', { cod: { txt: 'cudaMemcpy(h_u, d_u, ...)' }, k: { op: 0 }, ...rango(4, (i) => ({ ['c' + i]: { dx: 0, d: 0.1 * i } })), ...rango(4, (i) => ({ ['d' + i]: { txt: '3' } })) })
      .paso('Y liberas. Cada cudaMalloc necesita su cudaFree.', { cod: { txt: 'cudaFree(d_u)' }, ld: { op: 0 }, ...rango(4, (i) => ({ ['d' + i]: { op: 0 } })) }),

    hilos: () => {
      const e = E(270), px = (k) => 17 + Math.floor(k / 4) * 152 + (k % 4) * 36;
      for (let b = 0; b < 3; b++) e.caja('B' + b, 11 + b * 152, 15, 149, 78, `bloque ${b}`, { titulo: 1 });
      for (let k = 0; k < 12; k++) e.caja('h' + k, px(k), 45, 33, 36, String(k % 4), { color: 'gpu' });
      for (let k = 0; k < 12; k++) e.caja('u' + k, 12 + k * 38, 150, 35, 40, String(k));
      e.texto('l', 13, 140, 'd_u, con n = 10').texto('f', 240, 235, '', { ancla: 'middle', op: 0 }).texto('g', 240, 260, '', { ancla: 'middle', op: 0 });
      return e.paso('Quieres tratar 10 casillas con bloques de 4 hilos. Necesitas 3 bloques: 12 hilos.', { u10: { op: 0 }, u11: { op: 0 } })
        .paso('Cada hilo solo sabe su número dentro del bloque. Hay tres hilos con threadIdx = 1.', { h1: { color: 'activo' }, h5: { color: 'activo' }, h9: { color: 'activo' } })
        .paso('Para distinguirlos, cuenta los hilos de los bloques anteriores.', { h1: { color: 'gpu' }, h9: { color: 'gpu' }, f: { op: 1, txt: 'blockIdx.x * blockDim.x + threadIdx.x' }, g: { op: 1, txt: '1 * 4 + 1 = 5', d: 0.6 }, u5: { color: 'activo', d: 0.8 } })
        .paso('Así cada hilo obtiene una casilla distinta, y todas se calculan a la vez.', { h5: { color: 'gpu' }, u5: { color: 'gpu' }, ...rango(10, (i) => i === 5 ? {} : { ['u' + i]: { color: 'gpu' } }) })
        .paso('Pero sobran dos hilos: los índices 10 y 11 caen fuera del array.', { h10: { color: 'mal' }, h11: { color: 'mal' }, u10: { op: 1, color: 'mal' }, u11: { op: 1, color: 'mal' }, f: { op: 0 }, g: { op: 0 } })
        .paso('La guarda if (idx < n) hace que esos hilos terminen sin tocar nada.', { h10: { op: 0.3 }, h11: { op: 0.3 }, u10: { op: 0 }, u11: { op: 0 }, f: { op: 1, txt: 'if (idx < n)' } });
    },

    'laplace-gpu': () => {
      const e = E(280).texto('tc', 15, 25, 'CPU: dos bucles').texto('tg', 255, 25, 'GPU: un kernel');
      for (let k = 0; k < 16; k++) {
        const i = Math.floor(k / 4), j = k % 4;
        e.caja('c' + k, 15 + j * 50, 40 + i * 38, 47, 35, '').caja('g' + k, 255 + j * 50, 40 + i * 38, 47, 35, '');
      }
      e.caja('pu', 255, 215, 95, 34, 'd_u', { op: 0 }).caja('pn', 361, 215, 95, 34, 'd_u_new', { op: 0 }).texto('n', 15, 238, '', { op: 0 });
      return e.paso('La misma malla y el mismo paso de tiempo, calculados de dos formas.')
        .paso('La CPU visita las casillas una a una.', rango(6, (k) => ({ ['c' + k]: { color: 'host', d: k * 0.35 } })))
        .paso('La GPU asigna un hilo a cada casilla y las calcula a la vez.', rango(16, (k) => ({ ['g' + k]: { color: 'gpu' } })))
        .paso('Funciona porque todos leen de d_u y escriben en d_u_new: nadie pisa lo que otro lee.', { pu: { op: 1, color: 'activo' }, pn: { op: 1, color: 'gpu' } })
        .paso('Para el paso siguiente no copies la malla: intercambia los dos punteros.', { pu: { dx: 106, color: 'gpu' }, pn: { dx: -106, color: 'activo' }, n: { op: 1, txt: 'std::swap' } });
    },

    reduccion: () => {
      const v = [3, 1, 7, 0, 4, 1, 6, 3], m1 = [3, 7, 4, 6], m2 = [7, 6], e = E(280);
      const x = (n, k) => 12 + (456 / n) * (k + 0.5);
      for (let k = 0; k < 4; k++) for (const l of [0, 1]) e.flecha(`f1${k}${l}`, x(8, 2 * k + l), 62, x(4, k) + (l ? 9 : -9), 88);
      for (let k = 0; k < 2; k++) for (const l of [0, 1]) e.flecha(`f2${k}${l}`, x(4, 2 * k + l), 128, x(2, k) + (l ? 15 : -15), 154);
      for (const l of [0, 1]) e.flecha(`f3${l}`, x(2, l), 194, x(1, 0) + (l ? 20 : -20), 220);
      v.forEach((n, k) => e.caja('a' + k, x(8, k) - 23, 22, 46, 38, String(n), { color: 'gpu' }));
      m1.forEach((n, k) => e.caja('b' + k, x(4, k) - 23, 90, 46, 36, String(n), { op: 0, color: 'activo' }));
      m2.forEach((n, k) => e.caja('d' + k, x(2, k) - 23, 156, 46, 36, String(n), { op: 0, color: 'activo' }));
      e.caja('z', x(1, 0) - 23, 222, 46, 40, '7', { op: 0, color: 'activo' }).texto('t', 285, 248, '3 rondas, no 7', { op: 0 });
      const lin = (p, n) => rango(n, (k) => ({ [`${p}${k}0`]: { p: 1 }, [`${p}${k}1`]: { p: 1 } }));
      return e.paso('Buscas el máximo de 8 valores que están en la GPU.')
        .paso('Si todos los hilos escriben en la misma variable, se pisan. Compara por parejas.', { ...lin('f1', 4), ...rango(4, (k) => ({ ['b' + k]: { op: 1, d: 0.6 } })) })
        .paso('Las cuatro comparaciones son independientes, así que van a la vez. Repite con los ganadores.', { ...rango(4, (k) => ({ ['b' + k]: { color: 'gpu' } })), ...lin('f2', 2), d0: { op: 1, d: 0.6 }, d1: { op: 1, d: 0.6 } })
        .paso('Queda un solo valor: el máximo.', { d0: { color: 'gpu' }, d1: { color: 'gpu' }, f30: { p: 1 }, f31: { p: 1 }, z: { op: 1, d: 0.6 } })
        .paso('Con n valores bastan unas log2(n) rondas. Para un millón, 20.', { t: { op: 1 } });
    },

    poisson: () => {
      const e = E(290)
        .caja('w', 15, 20, 185, 52, 'vorticidad ω', { color: 'gpu' }).caja('p', 280, 20, 185, 52, 'Poisson: ψ')
        .caja('c', 280, 215, 185, 52, 'contorno ω').caja('t', 15, 215, 185, 52, 'transporte de ω')
        .flecha('f1', 204, 46, 275, 46).flecha('f2', 372, 76, 372, 210).flecha('f3', 275, 241, 204, 241).flecha('f4', 107, 210, 107, 76)
        .texto('it', 240, 112, '', { op: 0, ancla: 'middle' }).texto('rs', 240, 137, 'residuo', { op: 0, ancla: 'middle' });
      for (let k = 0; k < 6; k++) e.caja('r' + k, 165 + k * 26, 150 + k * 5.5, 22, 38 - k * 5.5, '', { op: 0, color: 'activo' });
      return e.paso('Un paso de tiempo de flux empieza con la vorticidad ω que ya conoces.')
        .paso('Con ω resuelves la ecuación de Poisson para obtener la función de corriente ψ.', { f1: { p: 1 }, w: { color: 'neutro' }, p: { color: 'activo' } })
        .paso('Poisson no se resuelve de una vez: repites barridos de Jacobi y el residuo va bajando.', { f1: { op: 0.3 }, it: { op: 1, txt: 'iterar' }, rs: { op: 1 }, ...rango(6, (k) => ({ ['r' + k]: { op: 1, d: 0.35 * k } })) })
        .paso('Cuando el residuo baja de la tolerancia, ψ está lista.', { it: { txt: 'converge' }, p: { color: 'gpu' }, ...rango(6, (k) => ({ ['r' + k]: { color: 'gpu' } })) })
        .paso('Con ψ calculas la vorticidad en la pared del cilindro.', { it: { op: 0 }, rs: { op: 0 }, ...rango(6, (k) => ({ ['r' + k]: { op: 0 } })), f2: { p: 1 }, c: { color: 'activo', d: 0.5 } })
        .paso('Y avanzas ω en el tiempo con la ecuación de transporte.', { f3: { p: 1 }, c: { color: 'gpu' }, t: { color: 'activo', d: 0.5 } })
        .paso('Vuelta a empezar. Todos los bucles sobre la malla son kernels.', { f4: { p: 1 }, t: { color: 'gpu' }, w: { color: 'activo', d: 0.6 }, f1: { op: 1 } });
    },
  };
})();
