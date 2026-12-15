# Lecturas para Todos

Sistema web de consulta para una biblioteca. Muestra qué usuarios tienen libros prestados (con título, autor, ISBN y las fechas de préstamo y de devolución) y deja explorar el catálogo por género, con las copias prestadas y disponibles de cada título y quiénes las tienen hoy.

Es una aplicación de **solo lectura**: no hay inicio de sesión ni formularios, y no se crea, edita ni elimina nada. Se entra directo a la página principal.

Sitio publicado: <https://gustavoduocuc.github.io/biblioteca-gustavo-dominguez-pfy2202>

## Estado

El catálogo por género, el detalle de libro, la lista de usuarios con sus préstamos y los recorridos E2E están listos. El sitio se publica en GitHub Pages.

## Stack

- [React](https://react.dev/) 19 con [React Router](https://reactrouter.com/) para la navegación.
- [Redux Toolkit](https://redux-toolkit.js.org/) y React Redux para el estado compartido.
- [Tailwind CSS](https://tailwindcss.com/) para los estilos.
- Backend simulado al 100 % con [MSW](https://mswjs.io/): los datos se consumen por REST y por GraphQL ([Apollo Client](https://www.apollographql.com/docs/react/)). El mock también corre en el sitio publicado.
- Pruebas con [Jest](https://jestjs.io/), [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) y MSW; recorridos de punta a punta con [Cypress](https://www.cypress.io/).
- Create React App (`react-scripts`) como base de compilación y ESLint para la calidad del código.

## Cómo correrla

Necesitas Node.js 22 (está en `.nvmrc`, así que con nvm basta con `nvm use`) y npm.

```bash
npm install
npm start
```

La app queda en <http://localhost:3000/biblioteca-gustavo-dominguez-pfy2202/>. La ruta base sale del `homepage` de `package.json`, igual que en GitHub Pages. Si prefieres servirla en la raíz, `npm run start:e2e` levanta lo mismo en <http://localhost:3000>.

| Comando | Para qué |
|---|---|
| `npm start` | Servidor de desarrollo |
| `npm test` | Jest en modo observación |
| `npm run test:coverage` | Toda la suite de Jest una vez, con cobertura (mínimo 90 %) |
| `npm run lint` | ESLint sobre `src` y `cypress`, sin advertencias permitidas |
| `npm run test:e2e` | Levanta el servidor instrumentado y corre Cypress sin interfaz |
| `npm run coverage:e2e` | Informe de cobertura de código de los recorridos E2E (mínimo 50 % de líneas); se corre después de `test:e2e` |
| `npm run cy:open` | Cypress interactivo (con `npm run start:e2e` corriendo en otra terminal) |
| `npm run build` | Build de producción en `build/` |

Para apagar la API simulada, copia `.env.example` a `.env.local` y descomenta `REACT_APP_USE_MOCKS=false`.

Los recorridos E2E usan el puerto 3000: si algo más lo ocupa, libéralo antes de ejecutarlos.

## Pruebas y cobertura

- **Jest + React Testing Library + MSW**: toda la red se simula con MSW. `npm run test:coverage` exige 90 % o más en sentencias, ramas, funciones y líneas.
- **Cypress**: los recorridos viven en `cypress/e2e/`. Durante `npm run test:e2e` el servidor se levanta con instrumentación de cobertura, y `npm run coverage:e2e` falla si los recorridos cubren menos del 50 % de las líneas de `src/`. El informe navegable queda en `coverage-e2e/lcov-report/index.html`.
- La tabla de cobertura E2E por métrica y la matriz requisito → spec están en [docs/e2e-coverage.md](docs/e2e-coverage.md).

## Estructura

```
src/
  api/        cliente HTTP y hook de datos remotos
  graphql/    cliente de Apollo
  mocks/      API simulada con MSW (handlers, escenarios y servidor)
  routing/    rutas, ruta base y página 404
  shell/      estructura de la app y menú de secciones
  store/      store de Redux y hooks tipados por nombre
  testing/    renderWithProviders y utilidades de prueba
  ui/         componentes de interfaz reutilizables
cypress/      recorridos E2E y comandos de soporte
```

## Despliegue

Al hacer merge a `main`, el flujo de publicación valida el código (lint, pruebas con cobertura, build y E2E con su cobertura) y sube el sitio a la rama `gh-pages`, desde donde lo sirve GitHub Pages.

Para colaborar, revisa [CONTRIBUTING.md](CONTRIBUTING.md).
