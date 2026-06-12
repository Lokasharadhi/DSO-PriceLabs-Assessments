## Framework Architecture

This automation framework follows a modular Cypress architecture designed for scalability, reusability, and maintainability.

### 1. Test Layer (cypress/e2e)

This layer contains all test specifications:

- `dso-apiTests.cy.js` → Covers API functional validation using `cy.request()`
- `FunctionalTests.cy.js` → Contains functional API scenarios

---

### 2. Fixtures Layer (cypress/fixtures)

This layer is used for **test data management**.

- `dso-data.json` → Contains valid request payloads used in functional test cases
- `negative-testData.json` → Contains invalid data used for negative testing scenarios

### 3. Support Layer (cypress/support)

This layer contains reusable utilities and custom commands.

- `commands.js` → Contains custom Cypress commands such as `cy.login()`

---

### 4. Configuration Layer (cypress.config.js)

This file manages framework-level configurations such as:
- Environment variables
- Reporter configuration (Mochawesome integration)

It acts as the central configuration hub for the entire test suite.

---

### 5. Reporting (Mochawesome Reporter)

The framework uses **cypress-mochawesome-reporter** to generate HTML reports.

- Captures test execution results
- Provides pass/fail status
- Generates shareable HTML reports after execution

---

### 6. Test Execution Flow

1. Cypress loads configuration from `cypress.config.js`
2. Support files (`commands.js`) are initialized
3. Test data is loaded from fixtures when required
4. Test cases in `e2e/` are executed
5. API requests are sent using `cy.request()`
6. Responses are validated (status codes & payloads)
7. Mochawesome generates execution reports