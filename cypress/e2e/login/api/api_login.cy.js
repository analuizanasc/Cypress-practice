/// <reference types="Cypress"/>

describe('API - Teste funcional de Login', () => {
    it('Deve realizar o login com sucesso', () => {
        cy.request({
            method: 'POST',
            url: 'http://localhost:3000/login',
            body: {
                    "email": "fulano@qa.com",
                    "password": "teste"
            }
        }).then((response)=>{
            expect(response.status).to.equal(200)
            expect(response.body.message).to.be.equal('Login realizado com sucesso')
        })
    });

    it('Deve validar senha incorreta', () => {
        cy.request({
            method: 'POST',
            url: 'http://localhost:3000/login',
            failOnStatusCode: false, //nao acusar erro quando encontrar satus de erro 
            body: {
                    "email": "fulano@qa.com",
                    "password": "senhaIncorreta"
            }
        }).then((response)=>{
            expect(response.status).to.equal(401)
            expect(response.body.message).to.be.equal('Email e/ou senha inválidos')
        })
    });





});