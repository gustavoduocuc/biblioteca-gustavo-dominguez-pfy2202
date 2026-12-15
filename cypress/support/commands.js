// Debe llamarse antes de cy.visit: fija localStorage.mockFail antes de que arranque la app.
// Los handlers de src/mocks leen ese valor para responder con error; cada funcionalidad define sus tipos.
Cypress.Commands.add('simulateBackendFailure', (kind) => {
  if (typeof kind !== 'string' || kind.trim() === '') {
    throw new Error(`simulateBackendFailure: kind must be a non-empty string, received "${kind}"`);
  }
  cy.on('window:before:load', (win) => {
    win.localStorage.setItem('mockFail', kind);
  });
});

// Quita el fallo simulado para que el siguiente Reintentar vuelva a leer el mock sano.
Cypress.Commands.add('recoverBackend', () => {
  cy.window().then((win) => {
    win.localStorage.removeItem('mockFail');
  });
});
