import BasePage from '../pages/BasePage.page.js';

class AuthService extends BasePage {
    
    /**
     * Focused on Api
     */
    authenticateApi(email, password) {
        return this.sendRequest('POST', '/auth/login', { email, password });
    }

    /**
     * Focused on Ui
     */
    authenticateUi(email, password) {
        cy.session(email, () => {
            this.authenticateApi(email, password).then((response) => {
                expect(response.status).to.eq(200);

                const authState = {
                    state: {
                        token: response.body.accessToken,
                        refreshToken: response.body.refreshToken,
                        userId: response.body.user.id,
                        role: response.body.user.role,
                        workspaceId: response.body.user.workspaceId,
                        userName: response.body.user.name,
                        userEmail: response.body.user.email
                    },
                    version: 0
                };

                window.localStorage.setItem('taskflow-auth', JSON.stringify(authState));
            });
        });
    }
}

export default new AuthService();