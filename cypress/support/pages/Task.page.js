import BasePage from "./BasePage.page";

class Task extends BasePage {
    // Selectors
    get searchInput() {
        return this.getByTestId('search-input').first();
    }

    get taskListTable() {
        return this.getByTestId('task-list-table');
    }

    search(term) {
        this.searchInput
            .should('be.visible')
            .type(`${term}{enter}`)
    }
}

export default new Task();