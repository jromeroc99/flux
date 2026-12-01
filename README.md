# flux

Flujo bidimensional alrededor de un cilindro, formulación función de corriente–vorticidad.
El objetivo de este repositorio es resolver el problema en GPU con CUDA.


## Enunciado

Se considera el flujo bidimensional, incompresible y transitorio de un fluido de
viscosidad cinemática $\nu$ alrededor de un cilindro circular de diámetro $D$
(radio $r_0 = D/2$), sobre el que incide una corriente uniforme de velocidad $U$
en dirección $x$. El dominio es la corona circular $r_0 \le r \le r_f$,
$0 \le \theta \le 2\pi$, en coordenadas cilíndricas $(r,\theta)$ con origen en el
eje del cilindro.

Se pide:

1. **Adimensionalización.** Escribir las ecuaciones de gobierno en coordenadas
   cilíndricas y adimensionalizarlas con $D$, $U$ y un tiempo característico $t_c$,
   de modo que el único parámetro sea el número de Reynolds. Aplicar el cambio de
   variable $r = e^p$ para refinar la malla cerca del cilindro *.
2. **Resolución numérica.** Discretizar con diferencias finitas centradas de segundo
   orden, integrar en el tiempo con un esquema explícito predictor–corrector,
   imponer las condiciones de contorno y representar líneas de corriente e
   isocontornos de vorticidad.
3. **Análisis de errores.** Con tres mallas (basta, media, fina) y factor de
   refinamiento constante, obtener el orden de precisión observado y el índice de
   convergencia de malla (GCI), tomando la vorticidad máxima como magnitud de
   referencia.

Datos usados en el informe *[inferido que procedan del enunciado]*: $Re = 40$,
$r_f/D = 20$, tiempo final adimensional $t = 25$.

## Ecuaciones

### Definiciones

Velocidad, vorticidad y función de corriente:

```math
\vec{v} = u_r\,\vec{e}_r + u_\theta\,\vec{e}_\theta ,
\qquad
\vec{\omega} = \nabla \wedge \vec{v} = \omega\,\vec{e}_z ,
\qquad
\vec{v} = \nabla \wedge (\psi\,\vec{e}_z)
```

```math
u_r = \frac{1}{r}\frac{\partial \psi}{\partial \theta} ,
\qquad
u_\theta = -\frac{\partial \psi}{\partial r}
```

### Ecuaciones de gobierno (dimensionales)

Transporte de vorticidad:

```math
\frac{\partial \omega}{\partial t}
= -\,(\nabla \wedge \vec{\psi}) \cdot \nabla \omega + \nu\,\nabla^2 \omega
```

Poisson para la función de corriente:

```math
\nabla^2 \psi = -\,\omega
```

### Variables adimensionales

```math
r = \frac{\bar r}{D}, \qquad
t = \frac{\bar t}{D/U}, \qquad
\psi = \frac{\bar\psi}{U D}, \qquad
\omega = \frac{\bar\omega}{U/D}, \qquad
Re = \frac{U D}{\nu}
```

(la barra indica magnitud dimensional). El cilindro queda en $r_0 = 1/2$ y la
corriente incidente tiene velocidad $1$.

### Adimensionales en coordenadas cilíndricas

```math
\frac{\partial \omega}{\partial t}
= -\frac{1}{r}\left(
\frac{\partial \psi}{\partial \theta}\frac{\partial \omega}{\partial r}
- \frac{\partial \psi}{\partial r}\frac{\partial \omega}{\partial \theta}
\right)
+ \frac{1}{Re}\left(
\frac{\partial^2 \omega}{\partial r^2}
+ \frac{1}{r}\frac{\partial \omega}{\partial r}
+ \frac{1}{r^2}\frac{\partial^2 \omega}{\partial \theta^2}
\right)
```

```math
\frac{\partial^2 \psi}{\partial r^2}
+ \frac{1}{r}\frac{\partial \psi}{\partial r}
+ \frac{1}{r^2}\frac{\partial^2 \psi}{\partial \theta^2}
= -\,\omega
```

### Cambio de variable radial

Con $r = e^p$ (malla uniforme en $p$, refinada cerca del cilindro en $r$):

```math
\frac{\partial f}{\partial r} = e^{-p}\frac{\partial f}{\partial p} ,
\qquad
\frac{\partial^2 f}{\partial r^2}
= e^{-2p}\left(\frac{\partial^2 f}{\partial p^2} - \frac{\partial f}{\partial p}\right)
```

### Ecuaciones a resolver

En el dominio $p \in [\ln r_0,\ \ln r_f]$, $\theta \in [0, 2\pi]$:

```math
\frac{\partial \omega}{\partial t}
= e^{-2p}\left[
-\left(
\frac{\partial \psi}{\partial \theta}\frac{\partial \omega}{\partial p}
- \frac{\partial \psi}{\partial p}\frac{\partial \omega}{\partial \theta}
\right)
+ \frac{1}{Re}\left(
\frac{\partial^2 \omega}{\partial p^2}
+ \frac{\partial^2 \omega}{\partial \theta^2}
\right)
\right]
```

```math
\frac{\partial^2 \psi}{\partial p^2}
+ \frac{\partial^2 \psi}{\partial \theta^2}
= -\,e^{2p}\,\omega
```

Velocidades, para el posproceso:

```math
u_r = e^{-p}\frac{\partial \psi}{\partial \theta} ,
\qquad
u_\theta = -\,e^{-p}\frac{\partial \psi}{\partial p}
```

Coordenadas cartesianas: $x = e^p\cos\theta$, $y = e^p\sin\theta$.

### Condiciones de contorno e inicial

| Frontera | Función de corriente | Vorticidad |
|---|---|---|
| Cilindro, $p = \ln r_0$ | $\psi = 0$, $\ \partial\psi/\partial p = 0$ | $\omega = -\,e^{-2p}\,\partial^2\psi/\partial p^2$ |
| Entrada, $p = \ln r_f$, $\ \theta \in [\pi/2,\ 3\pi/2]$ | $\psi = e^{p}\sin\theta$ | $\omega = 0$ |
| Salida, $p = \ln r_f$, resto de $\theta$ | $\partial^2\psi/\partial p^2 = 0$ | $\partial^2\omega/\partial p^2 = 0$ |
| $\theta = 0$ y $\theta = 2\pi$ | periódica | periódica |

Condición inicial: $\omega = 0$, $\psi = 0$ en $t = 0$ (arranque impulsivo).

Las condiciones de salida son las que eligió el informe, no necesariamente las del
enunciado. El informe además sustituyó la periodicidad en $\theta$ por una línea de
simetría ($\psi = \omega = 0$ en $\theta = 0$), lo que impide que la estela oscile.

## Material de referencia

El informe original y su código Matlab están en `inform/` (fuera del control de
versiones).
