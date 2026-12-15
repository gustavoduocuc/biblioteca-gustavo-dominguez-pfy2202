describe('The Users and loans journey', () => {
  it('lists every user with the number of active loans', () => {
    cy.visit('/usuarios');

    cy.findByRole('heading', { level: 1, name: 'Usuarios' }).should('be.visible');
    cy.findAllByRole('link').filter('[href^="/usuarios/"]').should('have.length', 8);
    cy.findByRole('link', { name: /Javier Muñoz/i }).should('contain', '2 préstamos activos');
    cy.findByRole('link', { name: /Camila Rojas/i }).should('contain', '1 préstamo activo');
    cy.findByRole('link', { name: /Ignacio Fuentes/i }).should('contain', '0 préstamos activos');
  });

  it('finds users by name ignoring case', () => {
    cy.visit('/usuarios');

    cy.findByLabelText('Buscar por nombre').type('MATÍAS');

    cy.findByText('Matías Contreras').should('be.visible');
    cy.findByText('Camila Rojas').should('not.exist');
  });

  it('tells when no user matches the search', () => {
    cy.visit('/usuarios');

    cy.findByLabelText('Buscar por nombre').type('zzz');

    cy.findByText('No hay usuarios para mostrar.').should('be.visible');
    cy.findAllByRole('link').filter('[href^="/usuarios/"]').should('have.length', 0);
  });

  it('shows each borrowed book with title, author, ISBN and dates', () => {
    cy.visit('/usuarios/u2');

    cy.findByRole('heading', { level: 1, name: 'Javier Muñoz' }).should('be.visible');
    cy.findByRole('table').within(() => {
      cy.findByRole('link', { name: 'Noches de papel' }).should('be.visible');
      cy.findByRole('link', { name: 'Tierra de nadie' }).should('be.visible');
      cy.findByText('Martín Soto').should('be.visible');
      cy.findByText('Clara Vidal').should('be.visible');
      cy.findByText('ISBN 9788412345681').should('be.visible');
      cy.findByText('ISBN 9788412345759').should('be.visible');
      cy.findByRole('columnheader', { name: 'Préstamo' }).should('be.visible');
      cy.findByRole('columnheader', { name: 'Devolución' }).should('be.visible');
      cy.get('time').should('have.length.at.least', 4);
    });
  });

  it('lists returned books in the history', () => {
    cy.visit('/usuarios/u6');

    cy.findByRole('heading', { level: 1, name: 'Matías Contreras' }).should('be.visible');
    cy.findByText('No tiene préstamos activos.').should('be.visible');
    cy.findByRole('heading', { name: 'Historial' }).should('be.visible');
    cy.findByRole('link', { name: 'Átomos en movimiento' }).should('be.visible');
    cy.findByText(/Prestado el/).should('be.visible');
    cy.findByText(/Devuelto el/).should('be.visible');
  });

  it('shows both empty states for a user without loans', () => {
    cy.visit('/usuarios/u8');

    cy.findByRole('heading', { level: 1, name: 'Ignacio Fuentes' }).should('be.visible');
    cy.findByText('No tiene préstamos activos.').should('be.visible');
    cy.findByText('Aún no hay préstamos devueltos.').should('be.visible');
    cy.findAllByRole('button').should('have.length', 0);
  });
});
