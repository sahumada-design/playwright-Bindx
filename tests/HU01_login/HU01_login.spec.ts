import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('HU1 - Login', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto(process.env.BASE_URL!);
    });

    test('DS-HU1-01 Estado inicial de la pantalla de login', async ({ page }) => {
        const login = new LoginPage(page);

        await expect(login.nextButton()).toBeDisabled();
    });

    test('DS-HU1-02 Campo Usuario vacío', async ({ page }) => {
        const login = new LoginPage(page);
        
       
        await login.password().fill(process.env.VALID_PASSWORD!);

        await expect(login.nextButton()).toBeDisabled();
    });

    test('DS-HU1-03 Campo Contraseña vacío', async ({ page }) => {
        const login = new LoginPage(page);

        await login.usuario().fill(process.env.VALID_USER!);

        await expect(login.nextButton()).toBeDisabled();
    });

    test('DS-HU1-04 Campos Usuario y Contraseña vacíos', async ({ page }) => {
        const login = new LoginPage(page);

        await expect(login.nextButton()).toBeDisabled();
    });

    test('DS-HU1-05 Usuario menor a longitud mínima', async ({ page }) => {
        const login = new LoginPage(page);

        await login.usuario().fill('abc');

        await expect(login.nextButton()).toBeDisabled();
    });

    test('DS-HU1-06 Usuario longitud mínima permitida', async ({ page }) => {
        const login = new LoginPage(page);

        await login.usuario().fill('abcdef');

        await expect(login.usuario()).toHaveValue('abcdef');
    });

    test('DS-HU1-07 Usuario longitud máxima permitida', async ({ page }) => {
        const login = new LoginPage(page);

        await login.usuario().fill('abcdefghijklmnopqrst');

        await expect(login.usuario()).toHaveValue('abcdefghijklmnopqrst');
    });

    test('DS-HU1-08 Usuario alfanumérico válido', async ({ page }) => {
        const login = new LoginPage(page);

        await login.usuario().fill('user12345');

        await expect(login.usuario()).toHaveValue('user12345');
    });

    test('DS-HU1-09 Validación sin sensibilidad a mayúsculas y minúsculas', async ({ page }) => {
        const login = new LoginPage(page);

        await login.login(
            process.env.VALID_USER!.toUpperCase(),
            process.env.VALID_PASSWORD!
        );
    });

    test('DS-HU1-10 Contraseña menor a longitud mínima', async ({ page }) => {
        const login = new LoginPage(page);

        await login.password().fill('1234567');

        await expect(login.nextButton()).toBeDisabled();
    });

    test('DS-HU1-11 Contraseña longitud mínima permitida', async ({ page }) => {
        const login = new LoginPage(page);

        await login.password().fill('12345678');

        await expect(login.password()).toHaveValue('12345678');
    });

    test('DS-HU1-12 Contraseña longitud máxima permitida', async ({ page }) => {
        const login = new LoginPage(page);

        await login.password().fill('a'.repeat(255));

        await expect(login.password()).toHaveValue('a'.repeat(255));
    });

    test('DS-HU1-13 Habilitación del botón Siguiente', async ({ page }) => {
        const login = new LoginPage(page);

        await login.usuario().fill(process.env.VALID_USER!);
        await login.password().fill(process.env.VALID_PASSWORD!);

        await expect(login.nextButton()).toBeEnabled();
    });

    test('DS-HU1-14 Visualización enmascarada de contraseña', async ({ page }) => {
        const login = new LoginPage(page);

        await expect(login.password()).toHaveAttribute('type', 'password');
    });

    test('DS-HU1-15 Visualización de contraseña utilizando el icono ojo', async ({ page }) => {
        const login = new LoginPage(page);

        await login.password().fill('MiPassword123');
        await login.showPasswordButton().click();

        await expect(login.password()).toHaveAttribute('type', 'text');
    });

    test('DS-HU1-16 Ocultamiento de contraseña utilizando el icono ojo', async ({ page }) => {
        const login = new LoginPage(page);

        await login.password().fill('MiPassword123');

        await login.showPasswordButton().click();
        await login.showPasswordButton().click();

        await expect(login.password()).toHaveAttribute('type', 'password');
    });

    test('DS-HU1-17 Login exitoso con credenciales provisorias', async ({ page }) => {
        const login = new LoginPage(page);

        await login.login(
            process.env.TEMP_USER!,
            process.env.TEMP_PASSWORD!
        );

        await expect(page).not.toHaveURL(/dashboard/i);
        await expect(page).toHaveURL(/update-password/i);
    });

    test('DS-HU1-18 Login exitoso con credenciales definitivas y MFA pendiente', async ({ page }) => {
        const login = new LoginPage(page);

        await login.login(
            process.env.MFA_PENDING_USER!,
            process.env.MFA_PENDING_PASSWORD!
        );

        await expect(login.mfaContainer()).toBeVisible();
    });

    test('DS-HU1-19 Login exitoso con credenciales definitivas y MFA configurado', async ({ page }) => {
        const login = new LoginPage(page);

        await login.login(
            process.env.MFA_USER!,
            process.env.MFA_PASSWORD!
        );

        await expect(login.dashboardContainer()).toBeVisible();
    });

    /*
    test('DS-HU1-20 Usuario con TyC pendientes', async ({ page }) => {
        const login = new LoginPage(page);

        await login.login(
            process.env.TYC_PENDING_USER!,
            process.env.TYC_PENDING_PASSWORD!
        );

        await expect(login.termsContainer()).toBeVisible();
    });

    */
    test('DS-HU1-22 Usuario habilitado para operar', async ({ page }) => {
        const login = new LoginPage(page);

        await login.login(
            process.env.OPERATOR_USER!,
            process.env.OPERATOR_PASSWORD!
        );

        await expect(login.dashboardContainer()).toBeVisible();
    });

    test('DS-HU1-23 Usuario sin rol asignado', async ({ page }) => {
        const login = new LoginPage(page);

        await login.login(
            process.env.NO_ROLE_USER!,
            process.env.NO_ROLE_PASSWORD!
        );

        await expect(login.unauthorizedMessage()).toBeVisible();
    });

    test('DS-HU1-24 Usuario deshabilitado para operar', async ({ page }) => {
        const login = new LoginPage(page);

        await login.login(
            process.env.DISABLED_USER!,
            process.env.DISABLED_PASSWORD!
        );

        await expect(login.unauthorizedMessage()).toBeVisible();
    });

    test('DS-HU1-25 Usuario inexistente en la base de perfiles', async ({ page }) => {
        const login = new LoginPage(page);

        await login.login(
            process.env.NO_PROFILE_USER!,
            process.env.NO_PROFILE_PASSWORD!
        );

        await expect(login.unauthorizedMessage()).toBeVisible();
    });

    test('DS-HU1-26 Login fallido por credenciales incorrectas', async ({ page }) => {
        const login = new LoginPage(page);

        await login.login(
            process.env.INVALID_USER!,
            process.env.INVALID_PASSWORD!
        );

        await expect(login.genericErrorMessage()).toBeVisible();
    });

    test('DS-HU1-27 Limpieza automática del mensaje de error', async ({ page }) => {
        const login = new LoginPage(page);

        await login.login(
            process.env.INVALID_USER!,
            process.env.INVALID_PASSWORD!
        );

        await expect(login.genericErrorMessage()).toBeVisible();

        await login.usuario().press('Backspace');

        await expect(login.genericErrorMessage()).toBeHidden();
    });

    test('DS-HU1-28 Estado de carga durante la autenticación', async ({ page }) => {
        const login = new LoginPage(page);

        await login.login(
            process.env.VALID_USER!,
            process.env.VALID_PASSWORD!
        );

        await expect(login.loading()).toBeVisible();
    });

    test('DS-HU1-29 Error de comunicación durante la autenticación', async ({ page }) => {
        const login = new LoginPage(page);

        await login.login(
            process.env.VALID_USER!,
            process.env.VALID_PASSWORD!
        );

        await expect(login.genericErrorMessage()).toBeVisible();
    });

});