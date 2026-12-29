# INTENDENTE — Simulador de carrera política

Proyecto web de simulación hecho con HTML, CSS y JavaScript puro. No necesita frameworks, instalaciones ni una base de datos.

## Cómo abrirlo

1. Descargá y descomprimí `intendente-argentina.zip`.
2. Abrí la carpeta `intendente-argentina` en Visual Studio Code.
3. Abrí `index.html` con Live Server (o publicá la carpeta en un hosting estático).
4. Creá una partida y empezá a tomar decisiones.

También podés abrir `index.html` directamente en el navegador, aunque usar Live Server o un hosting es lo más recomendable para el guardado.

## Qué incluye

- Creación de personaje, espacio político y selección de provincia/localidad.
- Tres espacios de partida y guardado automático con `localStorage`.
- Dashboard adaptable a computadora y celular.
- Economía: presupuesto, ingresos, gastos, deuda, ahorro, crédito y pago de deuda.
- Gestión de obras públicas, salud, educación y seguridad.
- Acontecimientos con alternativas y consecuencias sobre los indicadores.
- Noticias que registran decisiones y resultados.
- Elecciones con incertidumbre, posibilidad de perder el cargo y continuar desde la oposición con actividades políticas.
- Progresión por elecciones ganadas: intendente, gobernador y presidente.

## Importante sobre el alcance

Esta es una versión jugable de un solo jugador y totalmente local. Los montos, estadísticas, acontecimientos y resultados electorales son ficticios y están pensados para el equilibrio del juego; no son datos oficiales ni una predicción política real.

La lista inicial incluye solo algunas localidades de cinco provincias y se puede ampliar. La simulación simplifica las competencias de cada nivel del Estado para que el juego sea manejable.

`localStorage` guarda las partidas en el navegador y dispositivo donde se juegan. Si publicás el juego en internet, otra persona podrá entrar al mismo sitio, pero tendrá sus propias partidas en su propio navegador. Para compartir partidas entre dispositivos o usuarios haría falta agregar un servidor y una base de datos, que no forman parte de esta versión.

## Estructura

```text
intendente-argentina/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── main.js
```
