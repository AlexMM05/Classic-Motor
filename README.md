# Classic Motor — I Rally & Concentración Histórica

Plataforma web oficial del evento ficticio **I Rally & Concentración Histórica Classic Motor**, desarrollada como proyecto académico de **Desarrollo de Interfaces Web (DIW-T1)** del ciclo formativo de **Desarrollo de Aplicaciones Web (DAW)**.

## Tecnologías utilizadas

- **Angular 22** con **Standalone Components** exclusivamente (sin `NgModule`).
- **Angular Router** configurado mediante `provideRouter` y restauración de scroll.
- **Angular Signals** (`signal()` y `computed()`) para estado local reactivo y filtrado en tiempo real.
- **Angular Reactive Forms** para validación declarativa del formulario de inscripción.
- **HTML5 semántico** con `lang="es"` y criterios de accesibilidad (`:focus-visible`, etiquetas asociadas, `aria-live`, cierre modal con `Escape`).
- **SCSS modular** con tokens centralizados, enfoque **Mobile-First**, **CSS Grid / Flexbox** y metodología **BEM** pura (máximo 3 niveles de anidamiento).
- **Datos locales en JSON** (`public/data/vehicles.json`) consumidos mediante `HttpClient`.

## Identidad visual

- **Paleta cromática:** British Racing Green (`#14352B`), Verde Oscuro (`#0D211B`), Burdeos (`#782E36`), Cuero (`#C3A77D`), Crema (`#EAE6DC`), Blanco Cálido (`#F7F5F0`), Gris Carbón (`#242522`) y Gris Metálico (`#B8B8B3`).
- **Tipografías:** *Playfair Display* (títulos editoriales) y *Source Sans 3* (cuerpo, navegación y formularios).

## Estructura del proyecto

```text
src/
├── app/
│   ├── pages/
│   │   ├── home/           # Página de inicio (/)
│   │   ├── vehicles/       # Catálogo y filtros con Signals (/vehiculos)
│   │   ├── itinerary/      # Mapa interactivo y timeline (/itinerario)
│   │   ├── registration/   # Formulario con validaciones (/inscripcion)
│   │   └── style-guide/    # Guía de estilo viva (/guia-estilo)
│   ├── services/
│   │   └── vehicles.service.ts
│   ├── shared/
│   │   ├── components/
│   │   │   ├── button/
│   │   │   ├── footer/
│   │   │   ├── header/
│   │   │   ├── navbar/
│   │   │   └── vehicle-card/
│   │   └── models/
│   │       └── vehicle.model.ts
│   ├── app.config.ts
│   ├── app.routes.ts
│   └── app.ts
├── styles/
│   ├── _variables.scss
│   ├── _mixins.scss
│   └── _utilities.scss
├── styles.scss
└── index.html
public/
├── data/
│   └── vehicles.json
├── images/
└── _redirects
```

## Puesta en marcha en local

```bash
# 1. Instalar dependencias
npm install

# 2. Arrancar servidor de desarrollo
npm start

# 3. Compilar para producción
npm run build

# 4. Ejecutar pruebas unitarias
npm test -- --watch=false
```

## Despliegue

El proyecto está preparado como aplicación SPA estática con soporte de rutas en cliente:

- **Vercel:** incluye [vercel.json](vercel.json) con reescritura `/* -> /index.html`. Comando de build: `npm run build`, directorio de salida: `dist/classic-motor/browser`.
- **Netlify:** incluye [public/_redirects](public/_redirects) (`/* /index.html 200`). Comando de build: `npm run build`, directorio de publicación: `dist/classic-motor/browser`.
- **GitHub Pages:** ejecutar `npx ng build --base-href=/nombre-del-repositorio/` y publicar el contenido de `dist/classic-motor/browser`.

## Flujo recomendado de commits en Git

```bash
git add .
git commit -m "feat: configure angular architecture, design system and layout shell"
```
