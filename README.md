# Classic Motor: I Rally & Concentración Histórica

Aplicación web del evento ficticio **I Rally & Concentración Histórica Classic Motor**: un rally de coches históricos (fabricados hasta 1985) que recorre la Costa Brava entre Tossa de Mar y Sant Feliu de Guíxols.

Es un proyecto académico de **Desarrollo de Interfaces Web (DAW)** que he hecho con Angular.

## Enlaces

- **Repositorio:** https://github.com/AlexMM05/Classic-Motor
- **Aplicación desplegada:** https://classic-motor-tau.vercel.app/

## Tecnologías

- **Angular 22** con componentes *standalone*.
- **Angular Router**: navegación entre páginas, títulos por ruta y redirección de rutas inexistentes.
- **Signals** (`signal`, `computed`, `input`, `input.required`, `toSignal`) para el estado, los filtros del catálogo y la comunicación entre componentes.
- **HttpClient** para cargar los vehículos desde un JSON local (`public/data/vehicles.json`) mediante un servicio.
- **Control flow moderno**: `@for`, `@empty`, `@if`, `@else`.
- **Reactive Forms** con validaciones en el formulario de inscripción.
- **SCSS** con variables de color y de *breakpoints*, CSS Grid, Flexbox, pseudo-elementos y *media queries*. Diseño responsive revisado a 375, 768 y 1440 px.

## Páginas

| Ruta | Página | Contenido |
|---|---|---|
| `/` | Inicio | Hero, presentación, datos clave, vehículos destacados y llamada a la acción |
| `/vehiculos` | Vehículos | Catálogo de 9 vehículos con búsqueda por nombre y filtro por categoría |
| `/itinerario` | Itinerario | Programa de la jornada en una línea temporal |
| `/inscripcion` | Inscripción | Formulario validado (incluida la matrícula en formato español) con resumen final |
| `/guia-estilo` | Guía de estilo | Paleta de colores, tipografías, botones y componentes |

## Estructura

```text
public/
├── data/vehicles.json       # Datos de los vehículos
└── images/                  # Imagen del hero y fotos de los coches

src/
├── styles/
│   ├── _colores.scss        # Paleta de colores
│   └── _breakpoints.scss    # Cortes responsive
├── styles.scss              # Estilos generales y botones
└── app/
    ├── models/vehicle.ts            # Interfaz Vehicle y categorías
    ├── services/vehicles.service.ts # Carga del JSON con HttpClient
    ├── shared/
    │   ├── header/                  # Cabecera con menú responsive
    │   ├── footer/                  # Pie de página
    │   └── vehicle-card/            # Tarjeta reutilizable de vehículo
    ├── pages/
    │   ├── home/
    │   ├── vehicles/
    │   ├── itinerary/
    │   ├── registration/
    │   └── style-guide/
    ├── app.ts / app.html / app.scss
    ├── app.config.ts
    └── app.routes.ts
```

## Identidad visual

| Variable | Código | Uso |
|---|---|---|
| `$verde` | `#0d211b` | Fondos principales |
| `$cuero` | `#a47750` | Detalles y botones |
| `$crema` | `#f5f1e8` | Fondos claros |
| `$beige` | `#eae6dc` | Secciones alternativas |
| `$cuero-claro` | `#c9a27c` | Textos secundarios |

Tipografías: **Playfair Display** (titulares) y **Source Sans 3** (texto).

## Ejecución

```bash
npm install
ng serve -o
```

La aplicación se abre en `http://localhost:4200`.

## Nota

El evento es ficticio, y los horarios del itinerario son orientativos: no son un programa oficial.

## Declaración del uso de herramientas de apoyo e Inteligencia Artificial

**Herramientas consultadas**

- **Claude (Anthropic):** asistente de IA usado durante todo el desarrollo.
- Una primera versión del proyecto generada con IA, que usé solo como referencia visual y de funcionalidades. El código entregado se reconstruyó desde cero a partir de ella.
- Documentación oficial de Angular (angular.dev).

**Áreas del código en las que prestó asistencia**

- Estructura del proyecto, rutas y configuración (`app.routes.ts`, `app.config.ts`).
- Componentes compartidos: cabecera con menú móvil, pie de página y tarjeta de vehículo (`VehicleCard`).
- Páginas de Inicio, Vehículos (búsqueda y filtros con `signal` y `computed`), Itinerario (línea temporal) y Guía de estilo.
- Servicio de vehículos con `HttpClient` y datos en JSON local.
- Formulario de inscripción con Reactive Forms y sus validaciones (teléfono, año, matrícula española, etc.).
- Estilos SCSS: maquetación con Grid y Flexbox, diseño responsive, variables de colores y *breakpoints*.
- Revisión y redacción de los textos de la web y de este README.
- Explicación de los conceptos de Angular, HTML y SCSS utilizados, paso a paso.

**Validaciones realizadas**

- He probado la navegación por todas las páginas, tanto en local (`ng serve`) como en la versión desplegada.
- He probado el formulario de inscripción: envío vacío, datos incorrectos para ver los mensajes de error y envío correcto con el resumen final.
- He revisado la vista móvil con las herramientas de desarrollo del navegador, incluido el menú hamburguesa.
- He leído y repasado el código y los cambios (`git diff`) antes de cada commit.

> «El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que no sepa explicar no se considerará de su autoría».
