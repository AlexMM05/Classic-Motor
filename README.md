# Classic Motor — I Rally & Concentración Histórica

Aplicación web del evento ficticio **I Rally & Concentración Histórica Classic Motor**: un rally de coches históricos (fabricados hasta 1985) que recorre la Costa Brava entre Tossa de Mar y Sant Feliu de Guíxols.

Es un proyecto académico de **Desarrollo de Interfaces Web (DAW)** que he hecho con Angular.

## Tecnologías

- **Angular 22** con componentes *standalone*.
- **Angular Router**: navegación entre páginas, títulos por ruta y redirección de rutas inexistentes.
- **Signals** (`signal`, `input`, `input.required`) para el estado y la comunicación entre componentes.
- **Control flow moderno**: `@for`, `@empty`, `@if`, `@else`.
- **Reactive Forms** con validaciones en el formulario de inscripción.
- **SCSS** con CSS Grid, Flexbox, pseudo-elementos y *media queries* (diseño responsive).

## Páginas

| Ruta | Página | Contenido |
|---|---|---|
| `/` | Inicio | Hero, presentación, datos clave, vehículos destacados y llamada a la acción |
| `/vehiculos` | Vehículos | Catálogo de 9 vehículos con búsqueda por nombre y filtro por categoría |
| `/itinerario` | Itinerario | Programa de la jornada en una línea temporal |
| `/inscripcion` | Inscripción | Formulario validado con resumen final de la solicitud |

## Estructura

```text
src/app/
├── data/
│   └── vehicles.ts          # Datos e interfaz Vehicle compartidos
├── shared/
│   ├── header/              # Cabecera con menú responsive
│   ├── footer/              # Pie de página
│   └── vehicle-card/        # Tarjeta reutilizable de vehículo
├── pages/
│   ├── home/
│   ├── vehicles/
│   ├── itinerary/
│   └── registration/
├── app.ts / app.html / app.scss
├── app.config.ts
└── app.routes.ts
```

## Identidad visual

| Color | Código | Uso |
|---|---|---|
| Verde oscuro | `#0d211b` | Fondos principales |
| Cuero | `#a47750` | Detalles y botones |
| Blanco cálido | `#f5f1e8` | Fondos claros |
| Beige | `#eae6dc` | Secciones alternativas |
| Cuero claro | `#c9a27c` | Textos secundarios |

Tipografías: **Playfair Display** (titulares) y **Source Sans 3** (texto).

## Ejecución

```bash
npm install
ng serve -o
```

La aplicación se abre en `http://localhost:4200`.

## Nota

El evento es ficticio, y los horarios del itinerario son orientativos: no son un programa oficial.
