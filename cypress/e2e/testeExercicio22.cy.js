/// <reference types="cypress" />

const { homePage } = require("../support/pages/home.page")
const loginPage = require("../support/pages/login.page")
const { email, senha } = require('../fixtures/data.json')
const { profilePage } = require("../support/pages/profile.page")

describe ('Teste de login com pageObjects',() =>{

    beforeEach(() => {
        cy.setCookie('ebacStoreVersion', 'v2', { domain: 'lojaebac.ebaconline.art.br' })
        cy.visit('/')
    });

    it('Deve logar com sucesso',() =>{

        homePage.openMenu('Account')
        loginPage.login(email, senha)
        homePage.openMenu('Account')
        profilePage.customerName().should('have.text', 'EBAC Cliente')
        

    })

    it.only('Deve fazer uma compra com sucesso',() =>{
        cy.login(email, senha)
        homePage.openMenu('Browse')
        cy.compra(3)
        cy.get('[data-testid="goBackHome"]').should('contain', 'Go Back Home')

    })





})