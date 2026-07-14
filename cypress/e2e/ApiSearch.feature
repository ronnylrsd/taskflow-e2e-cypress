#utf-8
#language: en

Feature: API Validation - Task Search Endpoint

Background:
    Given the user authenticates via API to retrieve a token

Scenario: The search endpoint handles special characters
    When the user sends a GET request to the task search endpoint with the query "+"
    Then the response status should be 200
    And the response payload should be a well-formed array

Scenario: Alphanumeric search returns expected matching records
    When the user sends a GET request to the task search endpoint with the query "E2E"
    Then the response status should be 200
    And the response payload should contain at least one task matching "E2E"