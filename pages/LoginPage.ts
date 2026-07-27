//LOCALIZADORES

import { Page } from '@playwright/test';
export class LoginPage{
constructor(private page:Page){}
usuario=()=>this.page.locator('[data-testid="username"]');
password=()=>this.page.locator('[data-testid="password"]');
nextButton=()=>this.page.locator('[data-testid="next-button"]');
errorPassword=()=>this.page.getByText('La contraseña es incorrecta');
loading=()=>this.page.locator('[data-testid="loading"]');
userCheck=()=>this.page.locator('[data-testid="user-valid"]');
passCheck=()=>this.page.locator('[data-testid="password-valid"]');
createAccount=()=>this.page.getByText('Crear cuenta');
title=()=>this.page.getByText('Inicia sesión en tu cuenta');
userLabel=()=>this.page.getByText('Usuario');
passLabel=()=>this.page.getByText('Contraseña');
userErrorMessage = () => this.page.locator('TODO_USER_ERROR');
passwordErrorMessage = () => this.page.locator('TODO_PASSWORD_ERROR');
genericErrorMessage = () => this.page.locator('TODO_GENERIC_ERROR');
showPasswordButton = () => this.page.locator('TODO_SHOW_PASSWORD');
passwordCheck = () => this.page.locator('TODO_PASSWORD_CHECK');
// MFA
mfaContainer = () => this.page.locator('TODO_MFA_CONTAINER');
mfaTitle = () => this.page.locator('TODO_MFA_TITLE');
// TyC
termsContainer = () => this.page.locator('TODO_TERMS_CONTAINER');
acceptTermsButton = () => this.page.locator('TODO_ACCEPT_TERMS_BUTTON');
// Dashboard
dashboardContainer = () => this.page.locator('TODO_DASHBOARD_CONTAINER');
// Autorización
unauthorizedMessage = () =>
    this.page.locator('TODO_UNAUTHORIZED_MESSAGE');
// Cambio obligatorio de contraseña
updatePasswordContainer = () =>
    this.page.locator('TODO_UPDATE_PASSWORD_CONTAINER');
updatePasswordTitle = () =>
    this.page.locator('TODO_UPDATE_PASSWORD_TITLE');
async login(
    usuario: string,
    password: string
) {
    await this.usuario().fill(usuario);
    await this.password().fill(password);
    await this.nextButton().click();
}
}