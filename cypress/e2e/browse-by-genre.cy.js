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

});
