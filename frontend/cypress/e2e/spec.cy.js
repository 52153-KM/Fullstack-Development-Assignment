describe('Accounts', () => {
  it('creates accounts', () => {
    cy.visit('http://localhost:5173');

    cy.get("form").should("be.visible");
    cy.get('form input[name="Email"]').should("be.visible").type("test@example.com");
    cy.get('form input[name="Password"]').should("be.visible").type("password123");

    cy.get('form button[type="submit"]')
      .should("be.visible")
      .and("have.text", "Create Account")
      .click();
    
    cy.url("eq", "http://localhost:5173");
  })
})