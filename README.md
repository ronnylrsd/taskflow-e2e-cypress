<h1 align="center">E2E Test Automation Project - TaskFlow</h1>

<h3 align="center">Scalable Architecture for API and Front-End Testing with Cypress and Cucumber</h3>

![Tested Application Part 1](![alt text](image.png))
<br>

## 💻 Project Overview

This project was created to structure a high-level E2E automation framework, covering both **Front-End (UI)** and **Back-End (API)** flows for the TaskFlow application. Built with **Cypress** and **Cucumber (Gherkin)**, the architecture was designed with a strong focus on scalability, maintainability, and security, applying advanced quality engineering patterns such as Contract Testing and Separation of Concerns.

## ✨ Technologies & Tools

This project was developed using the following technologies and libraries:

- **Node.js:** JavaScript runtime environment.
- **Cypress:** Core framework for E2E test automation.
- **Cucumber:** Tool for Behavior-Driven Development (BDD).
- **Gherkin:** Language for writing test specifications (`.feature` files).
- **AJV (Another JSON Schema Validator):** Library for strict API contract validation.
- **cypress-cucumber-preprocessor:** Plugin to integrate Cucumber with Cypress.
- **Faker.js:** Library for generating dynamic and deterministic test data.

## 💡 Engineering Patterns & Testing Practices

The project's architecture goes beyond traditional test scripting, implementing patterns geared towards enterprise projects and Continuous Integration (CI/CD):

- **Advanced Page Object Model (POM):** Instead of classes that mix UI actions and HTTP requests, the project uses a `BasePage` as a central engine (handling generic requests) alongside incredibly clean, domain-specific Page Objects (`Task.page.js`, `ApiSearch.page.js`).
- **Service Layer:** Business logic, such as authentication, was extracted into dedicated services (`AuthService`). This ensures that the `BasePage` strictly adheres to the Single Responsibility Principle (SRP).
- **Contract Testing:** API responses are not validated property by property in a fragile manner. The entire payload is validated against a JSON mapping (`taskSchema.json`) using the AJV library, immediately detecting any backend contract breaches.
- **Secure Credentials Management:** No sensitive strings, environment URLs, or access credentials are exposed in the source code. The architecture uses `cypress.config.js` for base routes and `cypress.env.json` (protected by `.gitignore`) for sensitive data.
- **Centralized Constants:** API endpoints are mapped in a single constants file (`endpoints.js`). If the API version changes (e.g., from `/v1/tasks` to `/v2/tasks`), maintenance is done in just one line of the framework.

## 🧠 Technical Challenges & Implemented Solutions

During the development of this automation suite, several architectural challenges were addressed and resolved:

* **Hybrid Authentication (UI vs. API):**
    * **Challenge:** Testing the UI without navigating through the login screen (which slows down test execution), while pure backend tests only require an authorization token.
    * **Solution:** The `AuthService` was designed with two distinct methods. `authenticateApi` handles the native HTTP request and extracts the Bearer Token. `authenticateUi` consumes the same request but injects the authentication state and token directly into the browser's `localStorage` using `cy.session()`, effectively creating a fast and complete bypass of the login screen.

* **Fragile Structural API Validation:**
    * **Challenge:** The task search API includes pagination (with fields like `total`, `page`, and internal arrays). Validating this using multiple `if/else` and `expect` blocks resulted in massive, hard-to-maintain step definitions.
    * **Solution:** Implemented a JSON Schema validator (`ajv`). A universal command was added to the `BasePage` that reads a static `.json` file (the contract) and cross-references it with the API response. If validation fails, the error is cleanly formatted, pointing exactly to the property (e.g., expected *number*, received *string*) that violated the contract.

* **Guaranteeing Determinism (Test Data):**
    * **Challenge:** Tests searching for hardcoded strings in the API (e.g., "E2E") would fail if the database was wiped during a new deployment.
    * **Solution:** Integrated the Faker.js library alongside Cucumber's `Background` block. The framework now dynamically generates and injects unique data before executing the search, ensuring the tests are 100% flake-proof and deterministic.

## ⚙️ Environment Setup
Follow the steps below to set up the environment and run the tests locally:

1.  **Prerequisites:**
    - [Node.js](https://nodejs.org/en/) (version 18 or higher)
    - [Visual Studio Code](https://code.visualstudio.com/) (or your preferred IDE)

2.  **Installation:**
    - Clone the repository: `git clone https://github.com/ronnylrsd/taskflow-e2e-cypress`
    - Navigate to the project folder: `cd taskflow-e2e-cypress`
    - Install dependencies: `npm install`
    - Create a `cypress.env.json` file in the root directory with valid test environment credentials.

## 🚀 How to Run

- Run the command `npx cypress open` to launch the Cypress GUI and monitor visual logs in real-time.
- Run `npx cypress run` (or use specific scripts in `package.json` utilizing Cucumber tags) for *headless* execution, which is ideal for CI/CD pipelines.

## 👷 CONTRIBUTOR

#### Name: Ronny Lima Ribeiro da Silva
- LinkedIn: [ronnylrsd](https://www.linkedin.com/in/ronnylrsd/)
- GitHub: [ronnylrsd](https://github.com/ronnylrsd)