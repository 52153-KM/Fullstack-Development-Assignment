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
  });

  const { faker } = require("@faker-js/faker");

  it("creates products",() => {
    cy.request('http://localhost:5173');

    const name = faker.commerce.productName();
    const price = faker.commerce.price({ min: 1, max: 100});
    const count = faker.number.int({ min: 1, max: 100 });

    cy.get("form").should("be.visible");
    cy.get('form input[name="Name"]').should("be.visible").type(name);
    cy.get('form input[name="Price"][type="number"]').should("be.visible").type(price);
    cy.get('form input[name="Count"][type="number"]').should("be.visible").type(count);
    //Note: Kinda got lazy and just made the button display a pop-up confirming the product creation. which coincidentally also helps me circumvent the need to add a URL link. Just hit OK and youre good.
    cy.get('form button[type="submit"]')
      .should("be.visible")
      .and("have.text", "Create Product")
      .click();

    //Assert Name Input Test
    cy.get('ul[name="products_list"] li:last').contains(`${name}`);

    //Assert Count Input Test
    cy.get('ul[name="products_list"] li:last').contains(`${count}`);

    //Assert Price Input Test
    cy.get('ul[name="products_list"] li:last').contains(`${price}`);

    cy.get('ul[name="products_list"] li:last')
      .should('be.visible')
      .and('have.text', `Name: ${name}, Count: ${count}, Price: ${price}`);

    cy.url("eq", "http://localhost:5173");
  });
});



