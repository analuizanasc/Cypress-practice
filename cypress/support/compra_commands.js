/// <reference types="Cypress"/>

Cypress.Commands.add('verificaProdutos', ()=>{
    cy.get('.cart_item').should('contain', 'Sauce Labs Onesie')
    cy.get('.cart_item').should('contain', 'Sauce Labs Bike Light')
    cy.get('.cart_item').should('contain', 'Sauce Labs Bolt T-Shirt')
})