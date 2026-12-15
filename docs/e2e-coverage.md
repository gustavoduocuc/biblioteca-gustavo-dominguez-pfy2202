# Cobertura de los recorridos E2E

Cómo se miden los recorridos de punta a punta y qué requisito de negocio cubre cada spec.

## Cómo reproducir

```bash
npm run test:e2e && npm run coverage:e2e
```

Si el puerto 3000 está ocupado:

```bash
npx start-server-and-test \
  'cross-env PORT=3001 npm run start:e2e' \
  http://localhost:3001 \
  'cypress run --config baseUrl=http://localhost:3001'
npm run coverage:e2e
```

El informe navegable queda en `coverage-e2e/lcov-report/index.html`.

## Corrida de referencia

| Campo | Valor |
|---|---|
| Fecha | 2026-12-15 |
| Rama | `docs/entrega` |
| Node | 24.14.0 |
| Cypress | 16.5.1 (Electron headless) |
| Specs | 9 (60 pruebas) |
| Resultado | Todo en verde |

## Cobertura de código E2E

| Métrica | Cobertura | Cubierto / Total |
|---|---:|---:|
| Sentencias | 94,18 % | 389 / 413 |
| Ramas | 81,2 % | 203 / 250 |
| Funciones | 99,3 % | 142 / 143 |
| Líneas | 94,18 % | 389 / 413 |

El comando `coverage:e2e` exige al menos **50 % de líneas** y en esta corrida terminó en verde.

![Informe de cobertura E2E](images/e2e-coverage-report.png)

### Lectura del informe

- Solo entran al porcentaje los archivos que el navegador cargó durante la corrida. Una pantalla sin recorrido no aparece.
- Los handlers del mock del navegador viven en el bundle y cuentan en el porcentaje.
- El umbral se evalúa sobre la corrida completa; correr una sola spec baja el número.

## Matriz requisito → spec

Cada requisito funcional tiene al menos un recorrido que lo comprueba.

| Requisito funcional | Spec principal | Apoyo |
|---|---|---|
| Entrada directa a Inicio, sin login | `home.cy.js` | `navigation.cy.js` |
| Producto de solo lectura | `book-detail.cy.js` | `users-and-loans.cy.js` |
| Filtrar libros por género | `browse-by-genre.cy.js` | `cross-navigation.cy.js` |
| Máximo 10 libros por género y contador | `browse-by-genre.cy.js` | — |
| Título, autor e ISBN por libro | `browse-by-genre.cy.js` | `book-detail.cy.js` |
| Copias prestadas y disponibles | `browse-by-genre.cy.js` | `book-detail.cy.js` |
| Quiénes tienen copias prestadas hoy | `browse-by-genre.cy.js` | `book-detail.cy.js` |
| Detalle de libro con activos e historial | `book-detail.cy.js` | `cross-navigation.cy.js` |
| Usuarios con sus libros prestados | `users-and-loans.cy.js` | `users.cy.js` |
| Título, autor e ISBN por préstamo | `users-and-loans.cy.js` | — |
| Fecha de préstamo y de devolución | `users-and-loans.cy.js` | `book-detail.cy.js` |
| Búsqueda de usuarios por nombre | `users-and-loans.cy.js` | `users.cy.js` |
| Navegación libro ↔ usuario | `cross-navigation.cy.js` | `users.cy.js` |
| Género conservado al volver y al recargar | `cross-navigation.cy.js` | — |
| Estados vacíos y de error | `errors-and-empty.cy.js` | `book-detail.cy.js`, `users.cy.js` |
| Página no encontrada, atrás/adelante y URL directa | `navigation.cy.js` | `home.cy.js` |
| Menú Inicio, Libros y Usuarios, con la sección marcada también en los detalles | `navigation.cy.js` | `home.cy.js` |
| Sitio responsivo en 320, 768 y 1280 px | `responsive.cy.js` | — |

## Specs

| Spec | Recorrido |
|---|---|
| `home.cy.js` | Inicio, menú y aviso de página no encontrada |
| `browse-by-genre.cy.js` | Filtro por género, tope de 10, copias y prestatarios |
| `book-detail.cy.js` | Detalle con activos e historial, ISBN inexistente, solo lectura |
| `users-and-loans.cy.js` | Lista, búsqueda, ficha con libros y fechas, usuario sin préstamos |
| `users.cy.js` | Lista, búsqueda, detalle y reintento ante fallo de la lista |
| `cross-navigation.cy.js` | Libro ↔ prestatario; género al volver y al recargar |
| `errors-and-empty.cy.js` | Género vacío y fallas del mock con reintento |
| `navigation.cy.js` | 404 bajo una sección, atrás/adelante, URL directa y sección marcada en los detalles |
| `responsive.cy.js` | Sin scroll horizontal en cinco pantallas y tres anchos; menú al pie y préstamos en tarjetas en móvil |

## Verificación negativa

Antes de confiar en una spec nueva se rompe la app a propósito (cambio temporal, sin commit), se confirma que la spec falla y se restaura. Resultados de referencia (2026-12-15):

| Mutación temporal | Spec | Resultado |
|---|---|---|
| `limit: 10` → `12` en la consulta del catálogo | `browse-by-genre.cy.js` (`shows at most 10…`) | Falló: no encontró "Mostrando 10 de 12". Tras restaurar, verde. |
| Renombrar "Préstamos activos" en el detalle | `book-detail.cy.js` (`lists the active loans…`) | Falló: no encontró el encabezado. Tras restaurar, verde. |
| Quitar la lista de prestatarios de la tarjeta | `browse-by-genre.cy.js` (`lists who has each copy…`) | Falló: no encontró el enlace "Camila Rojas". Tras restaurar, verde. |
| Dejar de escribir `genero` en la URL | `cross-navigation.cy.js` | Falló al conservar el filtro al volver. Tras restaurar, verde. |
| Quitar la ruta comodín de no encontrado | `navigation.cy.js` (`shows the not found page…`) | Falló: no encontró "Página no encontrada". Tras restaurar, verde. |
| `min-w-[400px]` en `PageContainer` y quitar `md:table` de la tabla de préstamos | `responsive.cy.js` | Fallaron las cinco pantallas en 320 px y la prueba de la tabla. Tras restaurar, verde. |

Las mutaciones de la tabla no se versionaron: solo se usaron para comprobar que la spec falla.

Para repetir una verificación: cambia un texto o ruta visible en `src/`, corre solo esa spec, confirma el fallo, restaura con `git checkout -- src` y vuelve a correr.
