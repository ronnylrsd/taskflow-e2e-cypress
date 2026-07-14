import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps';
import apiSearchPage from '../pages/ApiSearch.page.js';

When('the user sends a GET request to the task search endpoint with the query {string}', (searchTerm) => {
    cy.get('@apiToken').then((token) => {
        apiSearchPage.searchTasks(token, searchTerm).as('apiResponse');
    });
});

Then('the response status should be {int}', (expectedStatus) => {
    cy.get('@apiResponse').then((response) => {
        expect(response.status).to.eq(expectedStatus);
    });
});

Then('the response payload should be a well-formed array', () => {
    cy.get('@apiResponse').then((response) => {
        cy.fixture('schemas/taskSchema.json').then((schema) => {
            apiSearchPage.validateSchema(schema, response.body);
        });
    });
});

Then('the response payload should contain at least one task matching {string}', (expectedText) => {
    cy.get('@apiResponse').then((response) => {
        expect(response.body.tasks).to.be.an('array').that.is.not.empty;

        const hasMatch = response.body.tasks.some(task => 
            task.title.includes(expectedText)
        );
        expect(hasMatch).to.be.true;
    });
});