// El fallo simulado (localStorage.mockFail) solo existe fuera de producción.
// Cypress lo fija con cy.simulateBackendFailure(kind) antes de que arranque la app.
export function isMockFailing(kind) {
  return process.env.NODE_ENV !== 'production' && localStorage.getItem('mockFail') === kind;
}
