const viewports = [
  { name: 'mobile', width: 320, height: 640 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1280, height: 800 },
];

const pages = [
  { path: '/', heading: 'Lecturas para Todos' },
  { path: '/libros?genero=ficcion', heading: 'Libros' },
  { path: '/libros/9788412345759', heading: 'Tierra de nadie' },
  { path: '/usuarios', heading: 'Usuarios' },
  { path: '/usuarios/u2', heading: 'Javier Muñoz' },
];

function expectNoHorizontalScroll() {
  cy.document().should((doc) => {
    expect(doc.documentElement.scrollWidth).to.be.at.most(doc.documentElement.clientWidth);
  });
}

describe('The Responsive layout', () => {
  viewports.forEach((viewport) => {
    describe(`at ${viewport.width}px`, () => {
      beforeEach(() => {
        cy.viewport(viewport.width, viewport.height);
      });

      pages.forEach((page) => {
        it(`fits ${page.path} without horizontal scroll`, () => {
          cy.visit(page.path);

          cy.findByRole('heading', { level: 1, name: page.heading }).should('be.visible');
          expectNoHorizontalScroll();
        });
      });
    });
  });

  it('pins the section menu to the bottom on mobile', () => {
    cy.viewport(320, 640);
    cy.visit('/');

    cy.findByRole('navigation', { name: 'Secciones' })
      .should('have.css', 'position', 'fixed')
      .within(() => {
        cy.findByRole('link', { name: 'Libros' }).should('be.visible');
        cy.findByRole('link', { name: 'Usuarios' }).should('be.visible');
      });
  });

  it('keeps the section menu in the header from 768px', () => {
    cy.viewport(768, 1024);
    cy.visit('/');

    cy.get('header').within(() => {
      cy.findByRole('navigation', { name: 'Secciones' }).should('have.css', 'position', 'static');
    });
  });

  it('shows active loans as cards on mobile and as a table from 768px', () => {
    cy.viewport(320, 640);
    cy.visit('/usuarios/u2');

    cy.findByRole('heading', { level: 1, name: 'Javier Muñoz' }).should('be.visible');
    cy.findByRole('table', { hidden: true }).should('not.be.visible');
    cy.findAllByRole('link', { name: 'Noches de papel' }).filter(':visible').should('have.length', 1);

    cy.viewport(768, 1024);

    cy.findByRole('table').should('be.visible');
  });
});
