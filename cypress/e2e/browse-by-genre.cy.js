describe('The Browse by genre journey', () => {
  it('filters the catalog by the chosen genre', () => {
    cy.visit('/libros');

    cy.findByLabelText('Género').select('Ciencia');

    cy.findByText('Mostrando 3 de 3').should('be.visible');
    cy.findAllByRole('heading', { level: 3 }).should('have.length', 3);
    cy.findByRole('heading', { level: 3, name: 'Átomos en movimiento' }).should('be.visible');
    cy.findByRole('heading', { level: 3, name: 'La casa de los espejos' }).should('not.exist');
    cy.location('search').should('eq', '?genero=ciencia');
  });

  it('shows at most 10 books and the total counter', () => {
    cy.visit('/libros');

    cy.findByLabelText('Género').select('Ficción');

    cy.findByText('Mostrando 10 de 12').should('be.visible');
    cy.findAllByRole('heading', { level: 3 }).should('have.length', 10);
    cy.findByRole('heading', { level: 3, name: 'Voces del sur' }).should('not.exist');
    cy.findByRole('heading', { level: 3, name: 'La ciudad dormida' }).should('not.exist');
  });

  it('shows borrowed and available copies per book', () => {
    cy.visit('/libros?genero=ficcion');

    cy.findByRole('heading', { level: 3, name: 'Tierra de nadie' })
      .closest('article')
      .within(() => {
        cy.findByText('Clara Vidal').should('be.visible');
        cy.findByText('ISBN 9788412345759').should('be.visible');
        cy.findByText('Prestadas 5 · Disponibles 0').should('be.visible');
      });
  });

});
