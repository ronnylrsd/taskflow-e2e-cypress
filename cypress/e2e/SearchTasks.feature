#utf-8
#language: en

Feature: Search task input

    Background: Background name
    Given the user logged in to the system via API

    Scenario: Check if the search input handle special characters
    Given the user navigates to the Task page
    When the user input a search text with special character '+'
    Then the system should get a valid, rendered result — whether that result is a list of matching tasks or a clean “no results” state