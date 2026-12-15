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

  it('lists who has each copy and links to their file', () => {
    cy.visit('/libros?genero=ficcion');

    cy.findByRole('heading', { level: 3, name: 'Tierra de nadie' })
      .closest('article')
      .within(() => {
        cy.findByRole('link', { name: 'Camila Rojas' }).should('have.attr', 'href', '/usuarios/u1');
        cy.findByRole('link', { name: 'Javier Muñoz' }).should('have.attr', 'href', '/usuarios/u2');
        cy.findByRole('link', { name: 'Valentina Díaz' }).should('have.attr', 'href', '/usuarios/u3');
        cy.findByRole('link', { name: 'Sebastián Pérez' }).should('have.attr', 'href', '/usuarios/u4');
        cy.findByRole('link', { name: 'Florencia Silva' }).should('have.attr', 'href', '/usuarios/u5');
      });
  });

  it('goes back to all genres and clears the genre from the address', () => {
    cy.visit('/libros');

    cy.findByLabelText('Género').select('Ciencia');
    cy.findByText('Mostrando 3 de 3').should('be.visible');

    cy.findByLabelText('Género').select('Todos los géneros');

    cy.findAllByRole('heading', { level: 3 }).should('have.length.greaterThan', 3);
    cy.location('search').should('eq', '');
  });
});
