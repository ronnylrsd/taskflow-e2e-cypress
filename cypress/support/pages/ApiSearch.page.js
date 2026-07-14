import BasePage from "./BasePage.page";
import { API_ROUTES } from "../constants/endpoints";

class ApiSearchPage extends BasePage {

    searchTasks(token, searchTerm) {
        return this.sendRequest('GET', API_ROUTES.TASKS , null, { search: searchTerm }, token);
    }
}

export default new ApiSearchPage();