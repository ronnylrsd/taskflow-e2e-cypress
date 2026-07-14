import { API_ROUTES } from "../constants/endpoints";
import Ajv from "ajv";

const ajv = new Ajv({ allErrors: true });

class BasePage {
    /**
     * Visits URL
     * @param {string} url
     */
    open(url) {
        cy.visit(url)
    }

    /**
     * Get element by test id
     * @param {string} testId
     */
    getByTestId(testId) {
        return cy.get(`[data-testid="${testId}"]`);
    }

    /**
     * Sends request via api
     * @param {string} method
     * @param {string} endpoint
     * @param {object} [body=null] - body
     * @param {object} [qs=null] - query strings
     * @param {string} [token=null] - auth token
     * @returns {Cypress.Chainable}
     */
    sendRequest(method, endpoint, body = null, qs = null, token = null) {
        const apiUrl = Cypress.env('apiUrl');
        const options = {
            method: method,
            url: `${apiUrl}${endpoint}`,
            failOnStatusCode: false
        };

        if (body) options.body = body;
        if (qs) options.qs = qs;
        if (token) options.headers = { Authorization: `Bearer ${token}` };

        return cy.request(options);
    }

    /**
     * Validates JSON payload
     * @param {object} schema
     * @param {object} responseBody
     */
    validateSchema(schema, responseBody) {
        const validate = ajv.compile(schema);
        const isValid = validate(responseBody);

        if (!isValid) {
            const errors = ajv.errorsText(validate.errors);
            throw new Error(`Contract API Validation Error (Schema): ${errors}`);
        }
    }
}

export default BasePage;