/// <reference types="Cypress"/>

describe.only('Teste E2E - Realizando a compra de produts com sucesso', () => {
    it('Fluxo de compra de produtos', () => {

        cy.login_teste('standard_user','secret_sauce')
        cy.get('[data-test="title"]').should('contain', 'Products')

        // Ordenação de produtos de menor para maior valor:
        cy.get('[data-test="product-sort-container"]').select('Price (low to high)')

        // Validação da ordenação desses produtos:
        cy.get(':nth-child(1) > [data-test="inventory-item-description"]').should('contain', 'Sauce Labs Onesie')
        cy.get(':nth-child(2) > [data-test="inventory-item-description"]').should('contain', 'Sauce Labs Bike Light')
        cy.get(':nth-child(3) > [data-test="inventory-item-description"]').should('contain', 'Sauce Labs Bolt T-Shirt')

        // Adicionando produtos ao carrinho
        cy.contains('Sauce Labs Onesie').click()
        cy.get('.btn_primary').click()
        cy.get('[data-test="back-to-products"]').click()

        cy.contains('Sauce Labs Bike Light').click()
        cy.get('.btn_primary').click()
        cy.get('[data-test="back-to-products"]').click()

        cy.contains('Sauce Labs Bolt T-Shirt').click()
        cy.get('.btn_primary').click()
        cy.get('[data-test="back-to-products"]').click()

        // Checagem da quantidade de produtos adicionado no carrinho
        cy.get('.shopping_cart_link').should('have.text','3')

        // Validando itens no carrinho
        cy.get('.shopping_cart_link').click()
        cy.verificaProdutos()

        //checkout
        cy.get('[data-test="checkout"]').click()
        cy.get('[data-test="firstName"]').type('Ana')
        cy.get('[data-test="lastName"]').type('Nascimento')
        cy.get('[data-test="postalCode"]').type('58411005')
        cy.get('[data-test="continue"]').click()

        //Verificando produtos de checkout
        cy.verificaProdutos()

        // Checagem do valor total
        cy.get('.summary_total_label').should('have.text','Total: $36.69')

        cy.get('[data-test="finish"]').click()

        cy.get('.complete-header').should('have.text','Thank you for your order!')
    });
});