# Lecturas para Todos

Sistema web de consulta para la biblioteca "Lecturas para Todos". Sirve para responder rápido dos preguntas del mostrador: **qué libros tiene prestados cada persona** y **qué hay disponible en cada género**.

- **Usuarios**: la lista de personas socias con cuántos préstamos activos tiene cada una. En la ficha de cada persona aparecen sus libros prestados con título, autor e ISBN, la fecha de préstamo y la de devolución, y el historial de lo que ya devolvió.
- **Libros**: el catálogo filtrado por género, con un máximo de 10 títulos por género. Cada libro muestra título, autor, ISBN, las copias prestadas y disponibles y quiénes tienen hoy las copias prestadas. El detalle de cada libro suma el historial de préstamos.

Es una aplicación de **solo lectura**: no hay inicio de sesión ni formularios, y no se crea, edita ni elimina nada. Se entra directo a la página principal.

Sitio publicado: <https://gustavoduocuc.github.io/biblioteca-gustavo-dominguez-pfy2202>

## Capturas

| Pantalla | Escritorio (1280 px) | Móvil (375 px) |
|---|---|---|
| Libros, filtrado por Ficción | ![Libros en escritorio](docs/images/books-desktop.png) | ![Libros en móvil](docs/images/books-mobile.png) |
| Detalle de libro | ![Detalle de libro en escritorio](docs/images/book-detail-desktop.png) | ![Detalle de libro en móvil](docs/images/book-detail-mobile.png) |
| Usuarios | ![Usuarios en escritorio](docs/images/users-desktop.png) | ![Usuarios en móvil](docs/images/users-mobile.png) |
| Ficha de usuario | ![Ficha de usuario en escritorio](docs/images/user-detail-desktop.png) | ![Ficha de usuario en móvil](docs/images/user-detail-mobile.png) |

En escritorio el menú vive en el encabezado y los préstamos activos se ven en tabla; en móvil el menú pasa al pie de la pantalla y los préstamos se ven como tarjetas.

## Cómo ejecutarlo

Necesitas Node.js 22 (está en `.nvmrc`; con nvm basta con `nvm use`) y npm.

```bash
npm install
npm start
```

La app queda en <http://localhost:3000/biblioteca-gustavo-dominguez-pfy2202/>. La ruta base sale del `homepage` de `package.json`, igual que en GitHub Pages. Si prefieres servirla en la raíz, `npm run start:e2e` levanta lo mismo en <http://localhost:3000>.

No hace falta ningún backend: la API está simulada con MSW y se activa sola, también en el sitio publicado. Para apagarla, copia `.env.example` a `.env.local` y descomenta `REACT_APP_USE_MOCKS=false`.

| Comando | Para qué |
|---|---|
| `npm start` | Servidor de desarrollo |
| `npm test` | Jest en modo observación |
| `npm run test:coverage` | Toda la suite de Jest una vez, con cobertura (mínimo 90 % en las cuatro métricas) |
| `npm run lint` | ESLint sobre `src` y `cypress`, sin advertencias permitidas |
| `npm run test:e2e` | Levanta el servidor instrumentado y corre Cypress sin interfaz |
| `npm run coverage:e2e` | Cobertura de código de los recorridos E2E (mínimo 50 % de líneas); se corre después de `test:e2e` |
| `npm run cy:open` | Cypress interactivo (con `npm run start:e2e` corriendo en otra terminal) |
| `npm run build` | Build de producción en `build/` |

## Arquitectura

Las pantallas nunca llaman a la red directamente. Los datos compartidos (géneros, lista de usuarios y filtros) pasan por Redux; las vistas que necesitan datos anidados (libros con sus préstamos, ficha de usuario) los piden por GraphQL con Apollo. Las dos vías terminan en MSW, que responde con los datos de `src/data` y las reglas de `src/domain`.

```mermaid
flowchart LR
  subgraph UI["React + React Router"]
    pages["Páginas y componentes<br/>src/books, src/users, src/home"]
  end
  subgraph Estado["Estado y consultas"]
    redux["Redux Toolkit<br/>slices, thunks y selectores"]
    apollo["Apollo Client<br/>useBooksByGenre, useBookDetail, useUserLoans"]
  end
  subgraph API["Acceso a datos"]
    rest["src/api<br/>getJson, getGenres, getUsers"]
    gql["src/graphql<br/>HttpLink a /graphql"]
  end
  subgraph Mock["MSW"]
    handlers["src/mocks/handlers.js<br/>REST y GraphQL"]
  end
  subgraph Datos["Datos"]
    data["src/data<br/>libros, géneros, usuarios, préstamos"]
    domain["src/domain<br/>copias, préstamos activos, tope de 10"]
  end
  pages -->|dispatch / useAppSelector| redux
  pages -->|hooks de consulta| apollo
  redux -->|createAsyncThunk| rest
  apollo --> gql
  rest -->|GET /api/*| handlers
  gql -->|POST /graphql| handlers
  handlers --> domain
  handlers --> data
```

En el navegador MSW corre como service worker (`src/mocks/browser.js`); en Jest, como servidor de Node (`src/mocks/server.js`) con los mismos handlers. Así las pruebas ejercitan el mismo contrato que usa la app.

## Estado global

El store (`src/store/store.js`) tiene un slice por dominio:

| Slice | Forma | Lo usa |
|---|---|---|
| `filters` | `{ genre, search }` | Filtro de género del catálogo y búsqueda por nombre en Usuarios |
| `catalog` | `{ genres: { status, items, error } }` | Selector de género |
| `users` | `{ status, items, error }` | Lista de usuarios |

La carga remota sigue siempre el mismo ciclo: la página despacha un thunk, el thunk llama a `src/api`, el reducer guarda `loading`, `succeeded` o `failed`, y la página lee el resultado con selectores memoizados. Si la página se desmonta, la petición se cancela y el reducer la ignora.

```mermaid
sequenceDiagram
  participant P as UsersPage
  participant T as fetchUsers (thunk)
  participant A as src/api/users.js
  participant M as MSW GET /api/users
  participant R as usersSlice
  participant S as selectUsersFiltered
  P->>T: dispatch(fetchUsers())
  T->>R: pending, status loading
  T->>A: getUsers({ signal })
  A->>M: fetch
  M-->>A: 200 con id, name y activeLoans
  A-->>T: datos
  T->>R: fulfilled, status succeeded e items
  R-->>S: estado nuevo
  S-->>P: usuarios ordenados y filtrados por filters.search
```

El filtro de género también vive en Redux y se refleja en la URL (`/libros?genero=ciencia`) con `useGenreSearchParam`, así que se conserva al volver atrás, al recargar y al compartir el enlace:

```mermaid
flowchart LR
  select["GenreSelect"] -->|dispatch genreSelected| filters["filters.genre"]
  filters -->|useGenreSearchParam| url["?genero= en la URL"]
  url -->|al cargar o volver| filters
  filters -->|selectGenre| books["BooksPage"]
  books -->|useBooksByGenre genre, limit 10| apollo["Apollo → /graphql"]
```

## Rutas

Definidas en `src/routing/routes.js` con React Router; todas cuelgan de `AppShell`, que pone el encabezado y el menú de secciones.

| Ruta | Pantalla | Datos |
|---|---|---|
| `/` | Inicio con accesos a Libros y Usuarios | — |
| `/libros` | Catálogo; `?genero=<id>` filtra por género | REST `GET /api/genres` + GraphQL `BooksByGenre` |
| `/libros/:isbn` | Detalle de libro: copias, préstamos activos e historial | GraphQL `BookDetail` |
| `/usuarios` | Lista de usuarios con búsqueda por nombre | REST `GET /api/users` |
| `/usuarios/:id` | Ficha de usuario: libros prestados con fechas e historial | GraphQL `UserLoans` |
| `*` | Página no encontrada | — |

En GitHub Pages cada ruta conocida tiene su propio `index.html` (lo genera `scripts/copy-spa-fallback.js` después del build) y `404.html` atiende el resto, de modo que los enlaces directos funcionan.

## API REST y GraphQL

Toda la API está en `src/mocks/handlers.js`. Si se simula una falla (solo fuera de producción, con `localStorage.mockFail`), REST responde 500 con `{ message }` y GraphQL responde `{ errors: [{ message }] }`.

| Tipo | Endpoint u operación | Handler | Cliente en la app | Pantalla | Pruebas |
|---|---|---|---|---|---|
| REST | `GET /api/genres` | `genresHandler` | `getGenres` → thunk `fetchGenres` | Selector de género | `src/mocks/handlers.test.js`, `src/api/libraryApi.test.js`, `src/catalog/catalogSlice.test.js` |
| REST | `GET /api/users` | `usersHandler` | `getUsers` → thunk `fetchUsers` | Usuarios | `src/mocks/handlers.test.js`, `src/api/libraryApi.test.js`, `src/users/usersSlice.test.js` |
| GraphQL | `BooksByGenre(genre, limit)` | `booksByGenreHandler` | `useBooksByGenre` | Libros | `src/mocks/catalogGraphql.test.js`, `src/graphql/booksByGenre.test.js`, `src/books/BooksPage/BooksPage.test.js` |
| GraphQL | `BookDetail(isbn)` | `bookDetailHandler` | `useBookDetail` | Detalle de libro | `src/mocks/catalogGraphql.test.js`, `src/graphql/bookDetail.test.js`, `src/books/BookDetailPage/BookDetailPage.test.js` |
| GraphQL | `UserLoans(id)` | `userLoansHandler` | `useUserLoans` | Ficha de usuario | `src/mocks/userLoansGraphql.test.js`, `src/graphql/userLoans.test.js`, `src/users/UserDetailPage/UserDetailPage.test.js` |

`BooksByGenre` aplica el tope de 10 libros (`src/domain/books.js`) y devuelve `total` con la cantidad real del género, para mostrar "Mostrando 10 de 12".

### Ejemplo REST

```http
GET /api/users
```

```json
[
  { "id": "u1", "name": "Camila Rojas", "activeLoans": 1 },
  { "id": "u2", "name": "Javier Muñoz", "activeLoans": 2 }
]
```

(Respuesta recortada a dos personas; la lista completa trae ocho.)

### Ejemplo GraphQL

```http
POST /graphql
Content-Type: application/json
```

```json
{
  "operationName": "UserLoans",
  "query": "query UserLoans($id: ID!) { user(id: $id) { id name loans { loanDate dueDate returnedAt book { isbn title author } } } }",
  "variables": { "id": "u2" }
}
```

```json
{
  "data": {
    "user": {
      "id": "u2",
      "name": "Javier Muñoz",
      "loans": [
        {
          "loanDate": "2026-01-06",
          "dueDate": "2026-01-27",
          "returnedAt": null,
          "book": { "isbn": "9788412345759", "title": "Tierra de nadie", "author": "Clara Vidal" }
        },
        {
          "loanDate": "2026-01-10",
          "dueDate": "2026-01-31",
          "returnedAt": null,
          "book": { "isbn": "9788412345681", "title": "Noches de papel", "author": "Martín Soto" }
        }
      ]
    }
  }
}
```

Los préstamos con `returnedAt: null` son los activos; el resto forma el historial.

## Pruebas

```mermaid
flowchart TB
  e2e["E2E con Cypress<br/>9 specs · 60 pruebas"]
  ui["Componentes, páginas y rutas con RTL + MSW<br/>29 archivos · 101 pruebas"]
  api["API, Apollo y handlers de MSW<br/>15 archivos · 72 pruebas"]
  state["Slices, store y sincronización con la URL<br/>7 archivos · 26 pruebas"]
  logic["Lógica pura y datos<br/>12 archivos · 42 pruebas"]
  e2e --- ui --- api --- state --- logic
```

La base son funciones puras y slices, muy rápidas; arriba, componentes y páginas renderizados con el store real, Apollo real y la red simulada con MSW; en la punta, recorridos completos en el navegador. No se mockea `fetch`, Apollo, el store ni módulos propios: toda la red pasa por MSW.

```bash
npm run test:coverage                     # Jest con cobertura
npm run test:e2e && npm run coverage:e2e  # Cypress y su cobertura
```

Si el puerto 3000 está ocupado, Cypress puede correr contra otro puerto:

```bash
npx start-server-and-test \
  'cross-env PORT=3001 npm run start:e2e' http://localhost:3001 \
  'cypress run --config baseUrl=http://localhost:3001'
npm run coverage:e2e
```

### Cobertura unitaria (Jest)

Corrida del 2026-12-15: 63 archivos y 241 pruebas en verde. El umbral (`coverageThreshold` en `package.json`) es 90 % en las cuatro métricas y hace fallar la ejecución si no se cumple.

| Métrica | Cobertura | Umbral |
|---|---:|---:|
| Sentencias | 99,26 % | 90 % |
| Ramas | 96,45 % | 90 % |
| Funciones | 100 % | 90 % |
| Líneas | 99,26 % | 90 % |

![Tabla de cobertura de Jest](docs/images/jest-coverage.png)

### Cobertura E2E (Cypress)

Corrida del 2026-12-15: 9 specs y 60 pruebas en verde. El servidor se levanta instrumentado y `coverage:e2e` falla por debajo del 50 % de líneas.

| Métrica | Cobertura | Cubierto / Total |
|---|---:|---:|
| Sentencias | 94,18 % | 389 / 413 |
| Ramas | 81,2 % | 203 / 250 |
| Funciones | 99,3 % | 142 / 143 |
| Líneas | 94,18 % | 389 / 413 |

| Spec | Qué recorre |
|---|---|
| `home.cy.js` | Inicio, menú y aviso de página no encontrada |
| `browse-by-genre.cy.js` | Filtro por género, tope de 10, copias y prestatarios |
| `book-detail.cy.js` | Detalle con préstamos activos e historial, ISBN inexistente |
| `users-and-loans.cy.js` | Lista, búsqueda y ficha con libros, ISBN y fechas |
| `users.cy.js` | Lista, búsqueda, detalle y reintento ante una falla |
| `cross-navigation.cy.js` | Libro ↔ prestatario; género conservado al volver y al recargar |
| `errors-and-empty.cy.js` | Género vacío y fallas del mock con reintento |
| `navigation.cy.js` | 404 bajo una sección, atrás/adelante, URL directa y sección marcada en los detalles |
| `responsive.cy.js` | Sin scroll horizontal en 320, 768 y 1280 px; menú y préstamos adaptados a móvil |

![Resultado de cypress run](docs/images/cypress-run.png)

![Informe de cobertura E2E](docs/images/e2e-coverage-report.png)

La matriz requisito → spec y las verificaciones negativas están en [docs/e2e-coverage.md](docs/e2e-coverage.md). El informe navegable queda en `coverage-e2e/lcov-report/index.html`.

## Calidad de código

- **ESLint sin advertencias**: `npm run lint` usa `--max-warnings=0` sobre la base `react-app` más reglas propias (`eqeqeq`, `no-var`, `prefer-const`, `curly`, `no-console`, `react/jsx-key`, `react/self-closing-comp`, comentarios con mayúscula inicial). CI lo exige.
- **Umbrales que bloquean**: Jest ≥ 90 % en las cuatro métricas y E2E ≥ 50 % de líneas; si bajan, falla CI y no se publica.
- **TDD y commits pequeños**: cada cambio entra con su prueba primero y un commit por cada prueba en verde, con [Conventional Commits](https://www.conventionalcommits.org/).
- **Pruebas centradas en el usuario**: consultas por rol, texto o label (sin `data-testid`) y red simulada solo con MSW.
- **Estilos con Tailwind**: todas las clases son de Tailwind y los colores, radios, sombras y espaciados salen de variables en `src/index.css`. La única excepción es el ancho de la barra de copias (`src/books/CopyStatus/CopyStatus.js`), que depende de un valor calculado en tiempo de ejecución.
- **Accesibilidad**: HTML semántico (`header`, `nav`, `main`, encabezados en orden, listas y tablas), nombres accesibles en enlaces y controles, `aria-current` en la sección activa, mensajes de estado con `role="status"` y `role="alert"` y áreas táctiles de al menos 44 px.
- **Responsivo**: diseño pensado primero para móvil con los puntos de quiebre de Tailwind (`sm`, `md`, `lg`), comprobado por `responsive.cy.js`.

## CI/CD

```mermaid
flowchart LR
  subgraph PR["Pull request → Integración continua (ci.yml)"]
    direction LR
    a1["npm ci"] --> a2["lint"] --> a3["test:coverage"] --> a4["test:e2e"] --> a5["coverage:e2e"] --> a6["build"]
  end
  subgraph Main["Merge a main → Publicar sitio (deploy.yml)"]
    direction LR
    b1["build<br/>lint · test:coverage · build"] --> b3["deploy<br/>rama gh-pages"]
    b2["e2e<br/>test:e2e · coverage:e2e"] --> b3
    b1 --> b2
  end
  PR -->|aprobado y mergeado| Main
  b3 --> pages["GitHub Pages"]
```

- **Integración continua** (`.github/workflows/ci.yml`) corre en cada pull request. Si Cypress falla, sube las capturas como artefacto.
- **Publicar sitio** (`.github/workflows/deploy.yml`) corre en cada push a `main`: construye con `PUBLIC_URL=/biblioteca-gustavo-dominguez-pfy2202`, repite el E2E y, solo si todo pasa, publica `build/` en la rama `gh-pages`, que GitHub Pages sirve.
- Las acciones de terceros están fijadas por SHA.

## Estructura de carpetas

```
src/
  api/          cliente HTTP (getJson, ApiError) y endpoints REST
  books/        catálogo por género, tarjetas de libro y detalle
  brand/        logo
  catalog/      slice de géneros
  data/         datos semilla: libros, géneros, usuarios y préstamos
  domain/       reglas puras: copias, préstamos activos y vencidos, fechas, ISBN
  filters/      slice de filtros y sincronización del género con la URL
  graphql/      cliente de Apollo y consultas
  home/         página de inicio
  mocks/        API simulada con MSW (handlers, escenarios y servidor)
  routing/      rutas, ruta base y página no encontrada
  shell/        estructura de la app y menú de secciones
  store/        store de Redux y hooks
  testing/      renderWithProviders y polyfills de prueba
  ui/           componentes de interfaz reutilizables
  users/        lista de usuarios, ficha y préstamos
cypress/
  e2e/          recorridos E2E
  support/      comandos propios (fallas simuladas del mock)
docs/
  images/       capturas de la app y de las pruebas
  e2e-coverage.md
scripts/        copia de index.html a las rutas para GitHub Pages
```

## Contribuir

Las convenciones de ramas, commits, código y calidad están en [CONTRIBUTING.md](CONTRIBUTING.md).
