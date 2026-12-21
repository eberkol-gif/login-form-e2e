describe('Login formu', () => {
  beforeEach(() => cy.visit('/'));

  it('geçerli bilgilerle başarı ekranını açar', () => {
    cy.get('[data-cy=email]').type('ece@example.com');
    cy.get('[data-cy=password]').type('Strong123');
    cy.get('[data-cy=terms]').check();
    cy.get('[data-cy=submit]').should('be.enabled').click();
    cy.get('[data-cy=success]').should('be.visible').contains('Giriş başarılı');
  });

  it('hatalı alanları gösterir ve butonu devre dışı tutar', () => {
    cy.get('[data-cy=email]').type('hatali-email');
    cy.get('[data-cy=error]').should('have.length', 1);
    cy.get('[data-cy=error]').should('contain', 'Geçerli bir email adresi giriniz.');
    cy.get('[data-cy=submit]').should('be.disabled');

    cy.get('[data-cy=password]').type('weak');
    cy.get('[data-cy=error]').should('have.length', 2);
    cy.get('[data-cy=error]').should('contain', 'Şifre 8-12 karakter');
    cy.get('[data-cy=submit]').should('be.disabled');

    cy.get('[data-cy=email]').clear().type('ece@example.com');
    cy.get('[data-cy=password]').clear().type('Strong123');
    cy.get('[data-cy=error]').should('not.exist');
    cy.get('[data-cy=submit]').should('be.disabled');
  });
});
