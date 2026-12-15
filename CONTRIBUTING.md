# Cómo contribuir

Convenciones que seguimos en el equipo para mantener el proyecto ordenado y con calidad pareja.

## Requisitos

- Node.js 22 (la versión está en `.nvmrc`; con nvm, `nvm use`) y npm.
- Para los recorridos E2E, el puerto 3000 libre (o usa otro puerto como se explica en [docs/e2e-coverage.md](docs/e2e-coverage.md)).

```bash
npm install
npm start
```

## Idioma

- El código (variables, funciones, componentes, archivos) va en inglés.
- Los comentarios y la documentación van en español neutro.

## Ramas y pull requests

- Cada tarea se trabaja en una rama creada desde `main`, con el formato `<tipo>/<descripcion-corta>` (por ejemplo `feat/catalogo-por-genero` o `fix/fecha-de-devolucion`).
- Nada se sube directo a `main`: todo entra por pull request.
- Cada PR describe qué cambia y por qué, y pasa por CI antes de mergearse.
- Las ramas se mantienen pequeñas y enfocadas en un solo objetivo.

## Commits

- Seguimos [Conventional Commits](https://www.conventionalcommits.org/): `feat`, `fix`, `refactor`, `test`, `chore`, `docs` o `style`, con una descripción breve (`feat(books): limit the list to 10 per genre`).
- Commits pequeños: uno por cada prueba que pasa a verde y otro por cada refactor.
- Los mensajes de commit y las descripciones de PR no llevan líneas `Co-authored-by` ni otras líneas de atribución. Antes de cada push, `git log --format=%B | grep -i co-authored` no debe devolver nada.

## Convenciones de código

- Componentes de React en funciones, uno por carpeta (`Componente/Componente.js` junto a `Componente.test.js`) y con las propiedades leídas como `props.x`.
- La lógica de negocio va en funciones puras, fuera de los componentes, con sus propias pruebas.
- El estado compartido vive en `src/store/`: un slice por dominio con `createSlice`, la carga de datos en thunks (`createAsyncThunk`) sobre `src/api/` y selectores para leerlo. Los componentes no hacen llamadas de red; usan `useAppDispatch` y `useAppSelector`.
- Estilos con clases de Tailwind y los colores, radios y sombras definidos como variables en `src/index.css`; sin colores sueltos.
- HTML semántico: encabezados en orden, listas para listas, `nav` y `main` donde corresponde, y nombres accesibles en enlaces y controles.
- La aplicación es de solo lectura: no se agregan formularios ni operaciones que creen, editen o eliminen datos.

## Política de calidad

- **TDD**: primero la prueba que falla, luego el código mínimo para que pase y después el refactor. Avanzamos de adentro hacia afuera: lógica pura y slices, thunks y hooks, componentes, páginas y rutas.
- **La red se simula solo con MSW**: handlers por defecto en `src/mocks/handlers.js` y escenarios puntuales de `src/mocks/scenarios.js` con `server.use(...)`. Para renderizar usamos `renderWithProviders` (`src/testing`), que incluye un store de Redux real. No se mockea `fetch`, `ApolloClient`, el store ni módulos propios con `jest.mock`.
- Consultas de React Testing Library por rol, label o texto; evitamos los `data-testid`.
- Si una prueba falla, se corrige el código, no la prueba.
- **Cobertura de Jest ≥ 90 %** en sentencias, ramas, funciones y líneas: `npm run test:coverage`. Si baja del umbral, la ejecución falla.
- **Lint en 0**: `npm run lint` no admite errores ni advertencias. Si alguna vez hace falta un `eslint-disable`, va en una sola línea, nombra la regla y lleva un comentario que explique por qué.
- **E2E con Cypress**: cada recorrido importante tiene su spec en `cypress/e2e/*.cy.js`, contra el mock del navegador. La cobertura de código de esos recorridos debe ser ≥ 50 % de líneas: `npm run coverage:e2e` después de `npm run test:e2e`. La tabla por métrica y la matriz requisito → spec están en [docs/e2e-coverage.md](docs/e2e-coverage.md).

## Antes de abrir un pull request

```bash
npm run lint
npm run test:coverage
npm run test:e2e && npm run coverage:e2e
npm run build
```

Los cuatro pasos tienen que terminar bien antes de pedir revisión.

En cada PR, CI ejecuta el lint, las pruebas con cobertura y Cypress con su cobertura. Al hacer merge a `main`, el flujo de publicación repite las validaciones, construye el sitio y lo publica en GitHub Pages.
