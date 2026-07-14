import {Given} from "cypress-cucumber-preprocessor/steps"
import authService from "../services/AuthService";

Given('the user logged in to the system via API', () => {
    const email = Cypress.env('USER_EMAIL');
    const password = Cypress.env('USER_PASSWORD');
    
    authService.authenticateUi(email, password);
});

Given('the user authenticates via API to retrieve a token', () => {
    const email = Cypress.env('USER_EMAIL');
    const password = Cypress.env('USER_PASSWORD');
    
    authService.authenticateApi(email, password).then((response) => {
        expect(response.status).to.eq(200);
        cy.wrap(response.body.accessToken).as('apiToken');
    });
});