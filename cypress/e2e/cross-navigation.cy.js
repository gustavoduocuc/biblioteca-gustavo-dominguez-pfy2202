describe('The Cross navigation journey', () => {
  it('goes from a book to its borrower and back to a book', () => {
    cy.visit('/libros/9788412345681');

    cy.findByRole('link', { name: 'Javier Muñoz' }).click();

    cy.location('pathname').should('eq', '/usuarios/u2');
    cy.findByRole('heading', { level: 1, name: 'Javier Muñoz' }).should('be.visible');

    cy.findByRole('link', { name: 'Tierra de nadie' }).first().click();

    cy.location('pathname').should('eq', '/libros/9788412345759');
    cy.findByRole('heading', { level: 1, name: 'Tierra de nadie' }).should('be.visible');
  });

  it('keeps the genre when going back from a book', () => {
    cy.visit('/libros');

    cy.findByLabelText('Género').select('Ciencia');
    cy.findByRole('heading', { level: 3, name: 'Código de la vida' }).click();

    cy.location('pathname').should('eq', '/libros/9788420000039');
    cy.go('back');

    cy.location('pathname').should('eq', '/libros');
    cy.location('search').should('eq', '?genero=ciencia');
    cy.findByLabelText('Género').should('have.value', 'ciencia');
    cy.findAllByRole('heading', { level: 3 }).should('have.length', 3);
  });

  it('keeps the genre after reloading the page', () => {
    cy.visit('/libros?genero=historia');

    cy.findByLabelText('Género').should('have.value', 'historia');
    cy.findAllByRole('heading', { level: 3 }).should('have.length', 2);

    cy.reload();

    cy.findByLabelText('Género').should('have.value', 'historia');
    cy.findAllByRole('heading', { level: 3 }).should('have.length', 2);
  });

  it('keeps the genre when returning from a borrower file', () => {
    cy.visit('/libros');

    cy.findByLabelText('Género').select('Ficción');
    cy.findByText('Mostrando 10 de 12').should('be.visible');
    cy.findByRole('heading', { level: 3, name: 'Tierra de nadie' }).click();

    cy.findByRole('link', { name: 'Camila Rojas' }).click();
    cy.location('pathname').should('eq', '/usuarios/u1');

    cy.go('back');
    cy.location('pathname').should('eq', '/libros/9788412345759');
    cy.go('back');

    cy.location('pathname').should('eq', '/libros');
    cy.location('search').should('eq', '?genero=ficcion');
    cy.findByText('Mostrando 10 de 12').should('be.visible');
  });
});
