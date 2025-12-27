import { homePage } from "./pages/home.page"
import loginPage from "./pages/login.page"

Cypress.Commands.add('login', (email, senha) =>{

    homePage.openMenu('Account')
    loginPage.login(email, senha)

})

Cypress.Commands.add('compra', (lista) =>{

    cy.get('[style="padding: 8px;"] > ').eq(lista).click()
    cy.get('[data-testid="addToCart"]').click()
    cy.get('[data-testid="selectAddressOrContinueToPayment"]').click()
    cy.get('[data-testid="completeCheckout"]').click()
    

})