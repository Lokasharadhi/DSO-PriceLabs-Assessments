// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

import { loginLocators } from "../pages/login";

Cypress.Commands.add('login', () => {
    cy.session('user-session creation', () => {
        cy.visit(Cypress.env('loginUrl'));

        cy.get(loginLocators.username).type(Cypress.env('username'));
        cy.get(loginLocators.password).type(Cypress.env('password'));
        cy.get(loginLocators.signInBtn).click();

        cy.origin(Cypress.env('multicalendarPageUrl'), {
            args: {
                loginLocators
            }
        }, ({ loginLocators }) => {
            cy.visit(Cypress.env('loginUrl'));
            cy.get(loginLocators.body).then(($body) => {
                const closeButton = $body.find(loginLocators.recommendationClosedBtn);

                if (closeButton.length) {
                    cy.wrap(closeButton).click();
                }
            });

            cy.url().should('include', 'multicalendar');

            cy.get(loginLocators.languageBtn).then(($btn) => {
                if ($btn.text().trim() !== 'EN') {
                    cy.wrap($btn).click();
                    cy.contains('English').click();

                    cy.get(loginLocators.languageBtn).should('have.text', 'EN');
                }
            });
        })
    },
        {
            validate: () => {
                cy.visit(Cypress.env('multicalendarPageUrl'));
            }
        })
})