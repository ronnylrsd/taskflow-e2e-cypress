import { Given } from "cypress-cucumber-preprocessor/steps";
import task from "../pages/Task.page";

Given('the user navigates to the Task page', () => {
    task.open('/tasks');
})

When('the user input a search text with special character {string}', (character) => {
    const apiUrl = Cypress.env('apiUrl');
    
    cy.intercept('GET', `**/tasks*`).as('searchRequest');
    
    task.search(character);
    
    cy.wait('@searchRequest');
})

Then('the system should get a valid, rendered result — whether that result is a list of matching tasks or a clean “no results” state', () => {
    task.taskListTable.should('be.visible')
        .children()
        .should('have.length.at.least', 1)
})