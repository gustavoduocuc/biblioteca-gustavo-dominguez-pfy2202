describe('The Book detail journey', () => {
  it('opens a book from the catalog with its details', () => {
    cy.visit('/libros?genero=ciencia');

    cy.findByRole('heading', { level: 3, name: 'Átomos en movimiento' }).click();

    cy.location('pathname').should('eq', '/libros/9788420000015');
    cy.findByRole('heading', { level: 1, name: 'Átomos en movimiento' }).should('be.visible');
    cy.findByText('Carla Fuentes').should('be.visible');
    cy.findByText('ISBN 9788420000015').should('be.visible');
    cy.findByText(/Prestadas/).should('be.visible');
  });

  it('lists the active loans with borrower and dates', () => {
    cy.visit('/libros/9788412345759');

    cy.findByRole('heading', { name: 'Préstamos activos' }).should('be.visible');
    cy.findByRole('link', { name: 'Camila Rojas' }).should('be.visible');
    cy.findByRole('link', { name: 'Javier Muñoz' }).should('be.visible');
    cy.findByRole('link', { name: 'Valentina Díaz' }).should('be.visible');
    cy.findByRole('link', { name: 'Sebastián Pérez' }).should('be.visible');
    cy.findByRole('link', { name: 'Florencia Silva' }).should('be.visible');
    cy.findAllByText(/Prestado el/).should('have.length', 5);
    cy.findAllByText(/Vence el/).should('have.length', 5);
  });

  it('lists returned loans in the history', () => {
    cy.visit('/libros/9788412345674');

    cy.findByRole('heading', { name: 'Historial' }).should('be.visible');
    cy.findByRole('link', { name: 'Camila Rojas' }).should('be.visible');
    cy.findByText(/Prestado el/).should('be.visible');
    cy.findByText(/Devuelto el/).should('be.visible');
  });

  it('explains when nobody has borrowed the book', () => {
    cy.visit('/libros/9788412345698');

    cy.findByRole('heading', { level: 1, name: 'El río secreto' }).should('be.visible');
    cy.findByText('Nadie tiene una copia prestada hoy.').should('be.visible');
    cy.findByText('Aún no hay préstamos devueltos.').should('be.visible');
  });

  it('shows a not found notice for an unknown ISBN', () => {
    cy.visit('/libros/0000000000000');

    cy.findByText('No encontramos ese libro.').should('be.visible');
    cy.findByRole('link', { name: 'Volver a libros' }).click();

    cy.location('pathname').should('eq', '/libros');
  });

  it('offers no way to create, edit or delete', () => {
    cy.visit('/libros/9788412345759');

    cy.findByRole('heading', { level: 1, name: 'Tierra de nadie' }).should('be.visible');
    cy.findAllByRole('button').should('have.length', 0);
  });
});
