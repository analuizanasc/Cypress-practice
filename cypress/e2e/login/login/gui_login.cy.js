/// <reference types="Cypress"/>

describe('Teste funcional de Login', () => {
    it('Deve realizar login com sucesso', () => {
        cy.login_teste('standard_user','secret_sauce')
        cy.get('[data-test="title"]').should('contain', 'Products')
    });

    it('Validar erro de Login Incorreto', () => {
        cy.login_teste('usuarioIncorreto','secret_sauce')
        cy.get('[data-test="error"]').should('contain','Epic sadface: Username and password do not match any user in this service')
    });

    
    it('Validar erro de senha incorreta', () => {
        cy.login_teste('standard_user','senhaIncorreta')
        cy.get('[data-test="error"]').should('contain','Epic sadface: Username and password do not match any user in this service')
    });
});